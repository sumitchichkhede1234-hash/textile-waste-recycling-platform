import "dotenv/config";
import geminiChatRoutes from "./routes/geminiChatRoutes";
import geminiTextileRoutes from "./routes/geminiTextileRoutes";
import express from "express";
import authRoutes from "./routes/authRoutes";
import listingRoutes from "./routes/listingRoutes";
import matchingRoutes from "./routes/matchingRoutes";
import offerRoutes from "./routes/offerRoutes";
import aiRoutes from "./routes/aiRoutes";
import cors from "cors";
const app = express();
const PORT = 5000;
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://textile-waste-recycling-platform.vercel.app",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());
app.use((req, res, next) => {
  console.log("REQUEST RECEIVED:", req.method, req.url);
  next();
});

app.use("/api/auth", authRoutes);
app.use("/api/listings", listingRoutes);
app.use("/api/matches", matchingRoutes);
app.use("/api/offers", offerRoutes);
app.use("/api/ai", aiRoutes);
app.use(express.json({ limit: "15mb" }));
app.use("/api/ai-gemini", geminiTextileRoutes);
app.use("/api/ai-chat", geminiChatRoutes);

app.get("/test", (req, res) => {
  res.send("Main server route is working!");
});

app.get("/", (req, res) => {
  res.send("Textile Waste Recycling Platform Backend is Running!");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
