import express from "express";
import {
createRequest,
getMyRequests,
getSellerRequests,
updateRequestStatus
} from "../controllers/purchaseController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/",authMiddleware,createRequest);

router.get("/",authMiddleware,getMyRequests);
router.get("/seller",authMiddleware,getSellerRequests);

router.put("/:id",authMiddleware,updateRequestStatus);

export default router;