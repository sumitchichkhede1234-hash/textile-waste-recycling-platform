import express from "express";
import authRoutes from "./routes/authRoutes";
import listingRoutes from "./routes/listingRoutes";
import matchingRoutes from "./routes/matchingRoutes";
import aiRoutes from "./routes/aiRoutes";
const app = express();
const PORT = 5000;

app.use(express.json());
app.use((req, res, next) => {
  console.log("REQUEST RECEIVED:", req.method, req.url);
  next();
});

app.use("/api/auth", authRoutes);
app.use("/api/listings", listingRoutes);
app.use("/api/matches", matchingRoutes);

app.use("/api/ai", aiRoutes);

app.get("/test", (req, res) => {
  res.send("Main server route is working!");
});

app.get("/", (req, res) => {
  res.send("Textile Waste Recycling Platform Backend is Running!");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
