import Wishlist from "../models/Wishlist.js";

export const addToWishlist = async (req, res) => {
  try {

    const user = req.user;
    const property = req.body.propertyId;

    // ✅ CHECK IF ALREADY EXISTS
    const existing = await Wishlist.findOne({ user, property });

    if (existing) {
      return res.status(400).json({ message: "Already in wishlist" });
    }

    // ✅ CREATE ONLY IF NOT EXISTS
    const item = await Wishlist.create({
      user,
      property
    });

    res.json(item);

  } catch (err) {
    res.status(500).json(err);
  }
};

export const getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.find({ user: req.user })
      .populate("property"); // 🔥 THIS IS MISSING

    res.json(wishlist);
  } catch (err) {
    res.status(500).json({ message: "Error fetching wishlist" });
  }
};

export const removeWishlist = async (req, res) => {
  try {

    const { id } = req.params;

    await Wishlist.findByIdAndDelete(id);

    res.json({ message: "Removed from wishlist" });

  } catch (err) {
    res.status(500).json({ message: "Error removing item" });
  }
};