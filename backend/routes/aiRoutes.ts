
import express from "express";
import { analyzeTextileWaste } from "../controllers/aiController";
import { upload } from "../middleware/uploadMiddleware";

const router = express.Router();

router.post("/analyze", upload.single("image"), analyzeTextileWaste);

export default router;
