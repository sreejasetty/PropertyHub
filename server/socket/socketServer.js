import { Server } from "socket.io";
import Message from "../models/Message.js";

export const initSocket = (server) => {

  const io = new Server(server, {
    cors: {
      origin: "http://localhost:5173",
      methods: ["GET", "POST"]
    }
  });

  io.on("connection", (socket) => {

    console.log("✅ User connected:", socket.id);

    // ✅ JOIN ROOM
    socket.on("joinRoom", (userId) => {

      if (!userId) return;

      socket.join(userId);
      socket.userId = userId;

      console.log(`👤 User ${userId} joined room`);
    });

    // ✅ SEND MESSAGE
    socket.on("sendMessage", async (data) => {

      try {
        // 🔥 FIX: correct field names
        const { text, sender, receiver, property } = data;

        console.log("📥 Incoming data:", data); // debug

        // 🔥 FIX: validation
        if (!text || !sender || !receiver || !property) {
          console.log("❌ Missing fields", data);
          return;
        }

        // ✅ Save message in DB
        const newMessage = await Message.create({
          text,
          sender,
          receiver,
          property
        });

        // ✅ Populate sender + property
        const populatedMessage = await newMessage
          .populate("sender", "name")
          .populate("property", "_id");

        console.log("📩 Message saved:", populatedMessage._id);

        // 🔥 FIX: correct emit variables
        io.to(receiver.toString()).emit("receiveMessage", populatedMessage);
        io.to(sender.toString()).emit("receiveMessage", populatedMessage);

      } catch (err) {
        console.log("❌ Socket Error:", err.message);
      }

    });

    // ✅ DISCONNECT
    socket.on("disconnect", () => {
      console.log(`❌ User disconnected: ${socket.userId || socket.id}`);
    });

  });
};