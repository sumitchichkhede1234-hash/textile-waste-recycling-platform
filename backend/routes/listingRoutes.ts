
import express from "express";
import {
  createListing,
  getAllListings,
  getListingById,
  updateListing,
  deleteListing
} from "../controllers/listingController";

import {
  verifyToken,
  verifyFactory
} from "../middleware/authMiddleware";

const router = express.Router();

// Create: Only logged-in factory user
router.post("/", verifyToken, verifyFactory, createListing);

// Read: Public routes
router.get("/", getAllListings);
router.get("/:id", getListingById);

// Update: Only logged-in factory user
router.put("/:id", verifyToken, verifyFactory, updateListing);

// Delete: Only logged-in factory user
router.delete("/:id", verifyToken, verifyFactory, deleteListing);

export default router;
