import Message from "../models/Message.js";
import mongoose from "mongoose";

// ✅ GET MESSAGES
export const getMessages = async (req, res) => {
  try {
    const { propertyId } = req.query;

    const userId = new mongoose.Types.ObjectId(req.user);

    const messages = await Message.find({
      property: new mongoose.Types.ObjectId(propertyId),
      $or: [
        { sender: userId },
        { receiver: userId }
      ]
    })
      .populate("sender", "name")
      .populate("receiver", "name")
      .sort({ createdAt: 1 });

    console.log("USER:", userId);
    console.log("MESSAGES:", messages);

    res.json(messages);

  } catch (error) {
    console.log("ERROR:", error);
    res.status(500).json({ message: "Error fetching messages" });
  }
};


// ✅ SEND MESSAGE
export const sendMessage = async (req, res) => {
  try {
    const { text, property } = req.body;

    const sender = new mongoose.Types.ObjectId(req.user);

    if (!text || !property) {
      return res.status(400).json({ message: "Missing fields" });
    }

    // 🔥 find other user correctly
    const lastMessage = await Message.findOne({
      property: new mongoose.Types.ObjectId(property)
    }).sort({ createdAt: -1 });

    let finalReceiver;

    if (lastMessage) {
      finalReceiver =
        lastMessage.sender.toString() === sender.toString()
          ? lastMessage.receiver
          : lastMessage.sender;
    } else {
      // first message → receiver must come from frontend
      finalReceiver = new mongoose.Types.ObjectId(req.body.receiver);
    }

    const message = await Message.create({
      text,
      sender,
      receiver: finalReceiver,
      property: new mongoose.Types.ObjectId(property)
    });

    const populated = await Message.findById(message._id)
      .populate("sender", "name")
      .populate("receiver", "name");

    res.json(populated);

  } catch (error) {
    console.log("SEND ERROR:", error);
    res.status(500).json({ message: "Error sending message" });
  }
};


// ✅ CHAT LIST
export const getMyChats = async (req, res) => {
  try {
    const userId = req.user;

    const chats = await Message.aggregate([
      {
        $match: {
          $or: [
            { sender: userId },
            { receiver: userId }
          ]
        }
      },
      {
        $group: {
          _id: {
            property: "$property",
            otherUser: {
              $cond: [
                { $eq: ["$sender", userId] },
                "$receiver",
                "$sender"
              ]
            }
          }
        }
      },
      {
        $lookup: {
          from: "properties",
          localField: "_id.property",
          foreignField: "_id",
          as: "property"
        }
      },
      { $unwind: "$property" },
      {
        $lookup: {
          from: "users",
          localField: "_id.otherUser",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },
      {
        $project: {
          propertyId: "$_id.property",
          propertyTitle: "$property.title",
          otherUser: "$_id.otherUser",
          userName: "$user.name"
        }
      }
    ]);

    res.json(chats);

  } catch (error) {
    res.status(500).json({ message: "Error fetching chats" });
  }
};