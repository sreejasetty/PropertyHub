import express from "express";
import {
addToWishlist,
getWishlist,
removeWishlist
} from "../controllers/wishlistController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/",authMiddleware,addToWishlist);

router.get("/",authMiddleware,getWishlist);


router.delete("/:id", authMiddleware, removeWishlist);
export default router;