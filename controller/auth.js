import User from "../models/user.js";
import { sendEmail, sendOTP } from "../utils/nodemailer.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

import express from "express";
const router = express.Router();

/**
 * Create a new user.
 * @route POST /api/auth/signUp
 * @param {string} email - The email of the user.
 * @param {string} password - The password of the user.
 * @returns {object} A success message if the user is created successfully.
 * @throws {Error} If the email already exists or an error occurs while saving the user.
 */
router.post("/signUp", async (req, res) => {
  const { email, password } = req.body;
  try {
    const isUserExists = await User.findOne({ email });

    if (isUserExists) {
      return res
        .status(409)
        .json({ error: "The entered Email already exists!" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    const user = new User({ 
      email, 
      password,
      favouriteMovies: [],
      watchlist: [],
      firstName: "",
      lastName: "",
      otp,
      otpExpires,
      isVerified: false
    });
    
    if (email === "admin@gmail.com") {
      user.role = "admin";
    }
    
    await user.save();
    await sendOTP(email, otp);

    res.status(201).json({
      message: "Registration successful! Please check your email for OTP verification.",
      userId: user._id
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Authenticate a user.
 * @route POST /api/auth/signIn
 * @param {string} email - The email of the user.
 * @param {string} password - The password of the user.
 * @returns {object} An access token and user information if authentication is successful.
 * @throws {Error} If the email or password is incorrect, or an error occurs during authentication.
 */
router.post("/verifyOTP", async (req, res) => {
  const { userId, otp } = req.body;
  try {
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    
    if (user.otp !== otp || user.otpExpires < new Date()) {
      return res.status(400).json({ error: "Invalid or expired OTP" });
    }
    
    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();
    
    sendEmail(user.email, "Welcome to iCinema", "Welcome to iCinema");
    
    res.status(200).json({ message: "Email verified successfully! You can now login." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/signIn", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res
        .status(401)
        .json({ message: "Username or Password Incorrect" });
    }
    
    if (!user.isVerified) {
      return res
        .status(401)
        .json({ message: "Please verify your email first" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res
        .status(401)
        .json({ message: "Username or Password Incorrect" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(202).json({
      accessToken: token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
});

export default router;
