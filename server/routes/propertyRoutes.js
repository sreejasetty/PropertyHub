import express from "express";
import upload from "../middleware/upload.js";
import {
  createProperty,
  getProperties,
  getProperty,
  deleteProperty,
  getMyProperties,
  updateProperty
} from "../controllers/propertyController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getProperties);
router.get("/my-properties", authMiddleware, getMyProperties);
router.get("/:id", getProperty);
router.put("/:id", authMiddleware, updateProperty);
router.post("/", authMiddleware, upload.single("image"), createProperty);



router.delete("/:id", authMiddleware, deleteProperty);

export default router;