import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  getMessages,
  sendMessage,
  getMyChats
} from "../controllers/messageController.js";

const router = express.Router();

router.get("/", authMiddleware, getMessages);
router.post("/", authMiddleware, sendMessage); // ✅ IMPORTANT
router.get("/my-chats", authMiddleware, getMyChats);

export default router;