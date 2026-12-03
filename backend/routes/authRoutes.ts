
import express from "express";

import {
  registerUser,
  loginUser
} from "../controllers/authController";

const router = express.Router();
console.log("UPDATED AUTH ROUTES FILE LOADED");

// Registration API
router.post("/register", registerUser);

// Temporary Login Router Test
router.get("/login-test", (req, res) => {
  res.send("Login router is working!");
});

// Login API
router.post("/login", loginUser);

export default router;
