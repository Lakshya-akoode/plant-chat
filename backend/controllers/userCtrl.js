const asyncHandler = require("express-async-handler");
const User = require("../models/user");
const generateToken = require("../config/jwtToken");
const { verify } = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const LocationHousing = require("../models/locationHousing");

// Register
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) {
    return res.status(400).json({
      status: "error",
      message: "User already exists",
      code: 400,
      errors: { email: "Email already registered" },
      timestamp: new Date().toISOString(),
    });
  }

  const otp = Math.floor(1000 + Math.random() * 9000).toString();

  const user = await User.create({
    name,
    email,
    password,
    role: role || "user",
    isEmailVerified: false,
    isPhoneVerified: false,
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

  if (!user) {
    return res.status(401).json({
      status: "error",
      message: "Invalid email or password",
      code: 401,
      timestamp: new Date().toISOString(),
    });
  }

  if (!user.status) {
    return res.status(403).json({
      status: "error",
      message: "Your account has been deactivated.",
      code: 403,
      timestamp: new Date().toISOString(),
    });
  }

  if (await user.matchPassword(password)) {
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
        registrationCompleted: user.registrationCompleted,
        badge:
          user.isEmailVerified && user.isPhoneVerified ? "Verified" : "Basic",
        token: generateToken(user._id),
      },
      timestamp: new Date().toISOString(),
    });
  } else {
    res.status(401).json({
      status: "error",
      message: "Invalid email or password",
      code: 401,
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
      status: "success",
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
    });
  }
});

// verify phn number
const verifyPhone = asyncHandler(async (req, res) => {
  const { phone } = req.body;

  const user = await User.findById(req.user.id);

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

  if (user.role !== "user") {
    res.status(403).json({
      status: "error",
      message: "Admins cannot add phone numbers",
      code: 403,
      timestamp: new Date().toISOString(),
    });
  }

  user.phone = phone;
  user.isPhoneVerified = false;

  const otp = "123456";
  user.otp = otp;

  await user.save();

  res.json({
    status: "success",
    message: "OTP sent to phone (mocked as 123456)",
    timestamp: new Date().toISOString(),
  });
});

// verify phone by email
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

// verify otp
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

// verify email otp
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

// get all users
const getAllUsers = asyncHandler(async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const page = parseInt(req.query.page) || 1;
    const { name, email, country, state, city } = req.query;

    const filter = { role: "user" };

    if (name) filter.name = { $regex: name, $options: "i" };
    if (email) filter.email = { $regex: email, $options: "i" };

    const locationFilter = {};
    if (country) locationFilter.country = country;
    if (state) locationFilter.stateOrProvince = state;
    if (city) locationFilter.city = city;

    if (Object.keys(locationFilter).length > 0) {
      const locationUsers = await LocationHousing.find(locationFilter).distinct(
        "userId"
      );
      filter._id = { $in: locationUsers };
    }

    const [users, totalCount] = await Promise.all([
      User.find(filter)
        .select("-password -otp -emailOtp -phoneOtp")
        .sort({ _id: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      User.countDocuments(filter),
    ]);

    res.status(200).json({
      items: users,
      totalCount,
      currentPage: page,
      totalPages: Math.ceil(totalCount / limit),
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch users",
      error: error.message,
    });
  }
});

// get user by id
const getUserById = asyncHandler(async (req, res) => {
  const userId = req.params.id;

  const user = await User.findById(userId).select("-password -otp");
  if (!user) {
    return res.status(404).json({
      status: "error",
      message: "User not found",
      code: 404,
      timestamp: new Date().toISOString(),
    });
  }

  res.json({
    status: "success",
    message: "User fetched successfully",
    data: user,
    timestamp: new Date().toISOString(),
  });
});

//update user
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!user) {
    return res.status(404).json({
      status: "error",
      message: "User not found",
      code: 404,
      timestamp: new Date().toISOString(),
    });
  }
  res.status(200).json({
    status: "success",
    message: "User updated successfully",
    data: user,
    timestamp: new Date().toISOString(),
  });
});

//delete user
const deleteUser = asyncHandler(async (req, res) => {
  const userId = req.params.id;

  const user = await User.findById(userId);
  if (!user) {
    return res.status(404).json({
      status: "error",
      message: "User not found",
      code: 404,
      timestamp: new Date().toISOString(),
    });
  }

  await user.deleteOne();

  res.json({
    status: "success",
    message: "User deleted successfully",
    timestamp: new Date().toISOString(),
  });
});

// verify user
const verifyUserByAdmin = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const user = await User.findById(id);

  if (!user) {
    res.status(404).json({
      status: "error",
      message: "User not found",
      code: 404,
      timestamp: new Date().toISOString(),
    });
  }

  user.isPhoneVerified = true;
  await user.save();

  res.json({
    status: "success",
    message: "User verified by admin",
    data: user,
    timestamp: new Date().toISOString(),
  });
});

// logout
const logout = asyncHandler(async (req, res) => {
  const cookie = req.cookies;
  if (!cookie?.refreshToken) throw new Error("No Refresh Token in Cookies");
  const refreshToken = cookie.refreshToken;
  const user = await User.findOne({ refreshToken });
  if (!user) {
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: true,
    });
    return res.sendStatus(204);
  }
  await User.findOneAndUpdate(refreshToken, {
    refreshToken: "",
  });
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: true,
  });
  res.sendStatus(204);
});

module.exports = {
  registerUser,
  login,
  adminLogin,
  verifyPhone,
  confirmOtp,
  getAllUsers,
  verifyUserByAdmin,
  verifyPhoneByEmail,
  verifyEmailOtp,
  getUserById,
  updateUser,
  deleteUser,
  logout,
};
