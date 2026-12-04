
import express from "express";
import { getRecyclerMatches } from "../controllers/matchingController";


const router = express.Router();

router.get("/:listingId", getRecyclerMatches);

export default router;
