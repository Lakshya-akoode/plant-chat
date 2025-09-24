const asyncHandler = require("express-async-handler");
const User = require("../models/user");
const generateToken = require("../config/jwtToken");
const { verify } = require("jsonwebtoken");
const nodemailer = require("nodemailer");

// Register
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400).json({
      status: "error",
      message: "User already exists",
      code: 400,
      errors: { email: "Email already registered" },
      timestamp: new Date().toISOString(),
    });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  const user = await User.create({
    name,
    email,
    password,
    role: role || "user",
    isEmailVerified: false,
    isPhoneVerified: false,
    otp,
  });

  if (user) {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"PlantChat" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Verify your email",
      text: `Your OTP is: ${otp}`,
    });
    res.status(201).json({
      status: "success",
      message: "User registered. Please verify your email using OTP sent.",
      data: {
        _id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        isPhoneVerified: user.isPhoneVerified,
        badge:
          user.isEmailVerified && user.isPhoneVerified ? "Verified" : "Basic",
        token: generateToken(user._id),
      },
      timestamp: new Date().toISOString(),
    });
  } else {
    res.status(500).json({
      status: "error",
      message: "Invalid user data",
      code: 400,
      errors: error.errors,
      timestamp: new Date().toISOString(),
    });
  }
});

// Login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      status: "success",
      message: "Login successful",
      data: {
        _id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        isPhoneVerified: user.isPhoneVerified,
        badge:
          user.isEmailVerified && user.isPhoneVerified ? "Verified" : "Basic",
        token: generateToken(user._id),
      },
      timestamp: new Date().toISOString(),
    });
  } else {
    res.status(500).json({
      status: "error",
      message: "Invalid email or password",
      code: 400,
      errors: error.errors,
      timestamp: new Date().toISOString(),
    });
  }
});

// admin login
const adminLogin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    res.status(404).json({
      status: "error",
      message: "Admin Not Found",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  if (user.role !== "admin") {
    res.status(403).json({
      status: "error",
      message: "Access denied, not an admin",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  if (user && (await user.matchPassword(password))) {
    res.json({
      status: "Success",
      message: "Admin login successful",
      data: {
        _id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      },
      timestamp: new Date().toISOString(),
    });
  } else {
    res.status(500).json({
      status: "error",
      message: "Invalid email or password",
      code: 500,
      errors: error.errors,
      timestamp: new Date().toISOString(),
    })
  }
});

// verify phn number
const verifyPhone = asyncHandler(async (req, res) => {
  const { phone } = req.body;

  const user = await User.findById(req.user.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  if (user.role !== "user") {
    res.status(403);
    throw new Error("Admins cannot add phone numbers");
  }

  user.phone = phone;
  user.isPhoneVerified = false;

  const otp = "123456";
  user.otp = otp;

  await user.save();

  res.json({ message: "OTP sent to phone (mocked as 123456)" });
});

// verify phone by email
const verifyPhoneByEmail = asyncHandler(async (req, res) => {
  const { email, phone } = req.body;

  if (!email || !phone) {
    res.status(400);
    throw new Error("Email and phone are required");
  }

  const user = await User.findOne({ email });

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  user.phone = phone;
  user.isPhoneVerified = false;

  const otp = Math.floor(1000 + Math.random() * 9000).toString();
  user.otp = otp;
  await user.save();

  res.json({
    message: "OTP sent to phone",
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      isEmailVerified: user.isEmailVerified,
      isPhoneVerified: user.isPhoneVerified,
      role: user.role,
      badge:
        user.isEmailVerified && user.isPhoneVerified ? "Verified" : "Basic",
    },
  });
});

// verify otp
const confirmOtp = asyncHandler(async (req, res) => {
  const { phone, otp } = req.body;

  if (!phone || !otp) {
    return res.status(400).json({ message: "Phone and OTP are required" });
  }

  const user = await User.findOne({ phone });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (user.role !== "user") {
    return res.status(403).json({ message: "Admins cannot confirm OTP" });
  }

  if (user.otp !== otp) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  user.phone = phone;
  user.isPhoneVerified = true;
  user.otp = undefined;
  await user.save();

  res.json({
    message: "Phone added and verified successfully",
    badge: user.isEmailVerified && user.isPhoneVerified ? "Verified" : "Basic",
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      isEmailVerified: user.isEmailVerified,
      isPhoneVerified: user.isPhoneVerified,
      role: user.role,
    },
  });
});

// verify email otp
const verifyEmailOtp = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  if (user.otp !== otp) {
    res.status(400);
    throw new Error("Invalid OTP");
  }

  user.isEmailVerified = true;
  user.otp = undefined;
  await user.save();

  res.json({
    message: "Email verified successfully",
    badge: user.isEmailVerified && user.isPhoneVerified ? "Verified" : "Basic",
  });
});

// get all users
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find({ role: "user" }).select("-password -otp");
  const usersWithBadge = users.map((user) => ({
    _id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    isEmailVerified: user.isEmailVerified,
    isPhoneVerified: user.isPhoneVerified,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    badge: user.isEmailVerified && user.isPhoneVerified ? "Verified" : "Basic",
  }));
  res.json(usersWithBadge);
});

// verify user
const verifyUserByAdmin = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const user = await User.findById(id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  user.isPhoneVerified = true;
  await user.save();

  res.json({ message: "User verified by admin", user });
});

module.exports = {
  registerUser,
  login,
  adminLogin,
  verifyPhone,
  confirmOtp,
  getUsers,
  verifyUserByAdmin,
  verifyPhoneByEmail,
  verifyEmailOtp,
};
