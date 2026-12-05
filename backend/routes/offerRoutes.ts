
import express from "express";
import {
  createOffer,
  updateOfferStatus,
  getReceivedOffers,
  getFactoryDashboard
} from "../controllers/offerController";
import { verifyToken, verifyFactory } from "../middleware/authMiddleware";

const router = express.Router();

// Buyer submits an offer
router.post("/", verifyToken, createOffer);
router.get("/received", verifyToken, verifyFactory, getReceivedOffers);
router.get("/dashboard", verifyToken, verifyFactory, getFactoryDashboard);

// Factory accepts or rejects an offer
router.put("/:id/status", verifyToken, verifyFactory, updateOfferStatus);

export default router;
