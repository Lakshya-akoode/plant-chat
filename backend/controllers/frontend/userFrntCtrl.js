const User = require("../../models/user");
const asyncHandler = require("express-async-handler");
const generateToken = require("../../config/jwtToken");
const nodemailer = require("nodemailer");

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
    registrationCompleted: true,
    otp,
    status: true,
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
        status: user.status,
        registrationCompleted: user.registrationCompleted,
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

//verify email otp
const verifyEmailOtp = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    res.status(404).json({
      status: "error",
      message: "User not found",
      code: 404,
      timestamp: new Date().toISOString(),
    });
  }

  if (!user.registrationCompleted) {
    return res.status(400).json({
      status: "error",
      message: "Registration not completed yet. Cannot verify email.",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  if (!user.status) {
    return res.status(403).json({
      status: "error",
      message: "Your account has been deactivated. Cannot verify email.",
      code: 403,
      timestamp: new Date().toISOString(),
    });
  }

  if (user.isEmailVerified) {
    return res.status(400).json({
      status: "error",
      message: "Email already verified",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  if (user.otp !== otp) {
    res.status(400).json({
      status: "error",
      message: "Invalid OTP",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  user.isEmailVerified = true;
  user.otp = undefined;
  await user.save();

  res.json({
    status: "success",
    message: "Email verified successfully",
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      isEmailVerified: user.isEmailVerified,
      isPhoneVerified: user.isPhoneVerified,
      badge:
        user.isEmailVerified && user.isPhoneVerified ? "Verified" : "Basic",
      token: generateToken(user._id),
    },
    timestamp: new Date().toISOString(),
  });
});

//user login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user.status) {
    return res.status(403).json({
      status: "error",
      message: "Your account has been deactivated.",
      code: 403,
      timestamp: new Date().toISOString(),
    });
  }

  if (user && (await user.matchPassword(password))) {
    res.json({
      status: "success",
      message: "Login successful",
      data: {
        _id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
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

//verify phone 
const verifyPhoneByEmail = asyncHandler(async (req, res) => {
  const { email, phone } = req.body;

  if (!email || !phone) {
    res.status(400).json({
      status: "error",
      message: "Email and phone are required",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  const user = await User.findOne({ email });

  if (!user) {
    res.status(404).json({
      status: "error",
      message: "User not found",
      code: 404,
      timestamp: new Date().toISOString(),
    });
  }

  if (!user.status) {
    return res.status(403).json({
      status: "error",
      message: "Your account has been deactivated. Cannot verify phone.",
      code: 403,
      timestamp: new Date().toISOString(),
    });
  }

  user.phone = phone;
  user.isPhoneVerified = false;

  const otp = Math.floor(1000 + Math.random() * 9000).toString();
  user.otp = otp;
  await user.save();

  res.json({
    status: "success",
    message: "OTP sent to phone",
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      isEmailVerified: user.isEmailVerified,
      isPhoneVerified: user.isPhoneVerified,
      role: user.role,
      status: user.status,
      badge:
        user.isEmailVerified && user.isPhoneVerified ? "Verified" : "Basic",
    },
  });
});

//confirm phone otp
const confirmOtp = asyncHandler(async (req, res) => {
  const { phone, otp } = req.body;

  if (!phone || !otp) {
    return res.status(400).json({
      status: "error",
      message: "Phone and OTP are required",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  const user = await User.findOne({ phone });

  if (!user) {
    return res.status(404).json({
      status: "error",
      message: "User not found",
      code: 404,
      timestamp: new Date().toISOString(),
    });
  }

  if (!user.status) {
    return res.status(403).json({
      status: "error",
      message: "Your account has been deactivated. Cannot confirm OTP.",
      code: 403,
      timestamp: new Date().toISOString(),
    });
  }

  if (user.role !== "user") {
    return res.status(403).json({
      status: "error",
      message: "Admins cannot confirm OTP",
      code: 403,
      timestamp: new Date().toISOString(),
    });
  }

  if (user.otp !== otp) {
    return res.status(400).json({
      status: "error",
      message: "Invalid OTP",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  user.phone = phone;
  user.isPhoneVerified = true;
  user.otp = undefined;
  await user.save();

  res.json({
    status: "success",
    message: "Phone added and verified successfully",
    badge: user.isEmailVerified && user.isPhoneVerified ? "Verified" : "Basic",
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      isEmailVerified: user.isEmailVerified,
      isPhoneVerified: user.isPhoneVerified,
      role: user.role,
      status: user.status,
    },
    timestamp: new Date().toISOString(),
  });
});

module.exports = {
  registerUser,
  verifyEmailOtp,
  login,
  verifyPhoneByEmail,
  confirmOtp,
};
