const User = require("../../models/user");
const asyncHandler = require("express-async-handler");
const generateToken = require("../../config/jwtToken");
const nodemailer = require("nodemailer");
const crypto = require("crypto");

const registerUser = asyncHandler(async (req, res) => {
  console.log("=== Registration started ===");
  console.log("Request body:", req.body);
  
  const { name, email, password, role } = req.body;

  console.log("Checking if user exists...");
  const userExists = await User.findOne({ email });
  console.log("User exists check completed:", !!userExists);
  if (userExists) {
    return res.status(400).json({
      status: "error",
      message: "User already exists",
      code: 400,
      errors: { email: "Email already registered" },
      timestamp: new Date().toISOString(),
    });
  }

  console.log("Generating OTP...");
  const emailOtp = Math.floor(1000 + Math.random() * 9000).toString();
  const emailOtpExpires = new Date(Date.now() + 2 * 60 * 1000);
  console.log("OTP generated:", emailOtp);

  console.log("Creating user in database...");
  const user = await User.create({
    name,
    email,
    password,
    role: role || "user",
    isEmailVerified: false,
    isPhoneVerified: false,
    registrationCompleted: true,
    emailOtp,
    emailOtpExpires,
    status: true,
  });
  console.log("User created successfully:", user._id);

  if (user) {
    console.log("Preparing to send email...");
    // Send email asynchronously (non-blocking) - don't await
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Fire and forget - email sends in background
    transporter.sendMail({
      from: `"PlantChat" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Verify your email",
      text: `Your OTP is: ${emailOtp}`,
    }).catch(emailError => {
      console.error("Email sending failed:", emailError);
    });

    // Respond immediately without waiting for email
    console.log("Sending success response to client...");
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
        emailOtp,
        expiresIn: "2 minutes",
      },
      timestamp: new Date().toISOString(),
    });
    console.log("=== Registration completed successfully ===");
  } else {
    console.log("=== Registration failed - User creation failed ===");
    return res.status(500).json({
      status: "error",
      message: "Invalid user data",
      code: 500,
      errors: error.errors,
      timestamp: new Date().toISOString(),
    });
  }
});

//verify email otp
const verifyEmailOtp = asyncHandler(async (req, res) => {
  const { email, emailOtp } = req.body;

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

  if (
    !user.emailOtp ||
    !user.emailOtpExpires ||
    user.emailOtpExpires < new Date()
  ) {
    return res.status(400).json({
      status: "error",
      message: "OTP has expired. Please request a new one.",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  if (user.emailOtp !== emailOtp) {
    return res.status(400).json({
      status: "error",
      message: "Invalid OTP",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  user.isEmailVerified = true;
  user.emailOtp = undefined;
  user.emailOtpExpires = undefined;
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

//resend email otp
const resendEmailOtp = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      status: "error",
      message: "Email is required",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  const user = await User.findOne({ email });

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
      message: "Your account has been deactivated. Cannot resend OTP.",
      code: 403,
      timestamp: new Date().toISOString(),
    });
  }

  if (user.isEmailVerified) {
    return res.status(400).json({
      status: "error",
      message: "Email is already verified. No need to resend OTP.",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  const emailOtp = Math.floor(1000 + Math.random() * 9000).toString();
  const emailOtpExpires = new Date(Date.now() + 2 * 60 * 1000);

  user.emailOtp = emailOtp;
  user.emailOtpExpires = emailOtpExpires;
  await user.save();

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
    subject: "Resend Email Verification OTP",
    text: `Your new email OTP is: ${emailOtp}. It will expire in 2 minutes.`,
  });

  res.json({
    status: "success",
    message: "A new OTP has been sent to your email.",
    data: {
      email: user.email,
      expiresIn: "2 minutes",
    },
    timestamp: new Date().toISOString(),
  });
});

//user login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json({
      status: "error",
      message: "Invalid email or password",
      code: 400,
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
        masterProfileQuestionnaireCompleted:user.masterProfileQuestionnaireCompleted,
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
      timestamp: new Date().toISOString(),
    });
  }
});

//logout
const logout = asyncHandler(async (req, res) => {
  const cookie = req.cookies;
  if (!cookie?.refreshToken) {
    // No refresh token in cookies, just clear cookie and return success
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: true,
      sameSite: 'strict'
    });
    return res.status(200).json({
      status: "success",
      message: "Logged out successfully",
      timestamp: new Date().toISOString(),
    });
  }
  
  const refreshToken = cookie.refreshToken;
  const user = await User.findOne({ refreshToken });
  
  if (!user) {
    // User not found, clear cookie anyway
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: true,
      sameSite: 'strict'
    });
    return res.status(200).json({
      status: "success",
      message: "Logged out successfully",
      timestamp: new Date().toISOString(),
    });
  }
  
  // Clear refresh token from database - fixed: use query object { refreshToken } instead of just refreshToken
  await User.findOneAndUpdate({ refreshToken }, {
    refreshToken: "",
  });
  
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: true,
    sameSite: 'strict'
  });
  
  res.status(200).json({
    status: "success",
    message: "Logged out successfully",
    timestamp: new Date().toISOString(),
  });
});

//change password
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const userId = req.user._id; // Get user ID from auth middleware

  if (!currentPassword || !newPassword) {
    return res.status(400).json({
      status: "error",
      message: "Current password and new password are required",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({
      status: "error",
      message: "New password must be at least 6 characters long",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  try {
    // Find user by ID
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        status: "error",
        message: "User not found",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }

    // Verify current password
    const isPasswordCorrect = await user.matchPassword(currentPassword);

    if (!isPasswordCorrect) {
      return res.status(400).json({
        status: "error",
        message: "Current password is incorrect",
        code: 400,
        timestamp: new Date().toISOString(),
      });
    }

    // Update password
    user.password = newPassword;
    await user.save(); // Password will be hashed by pre-save hook

    res.status(200).json({
      status: "success",
      message: "Password changed successfully",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error changing password:", error);
    res.status(500).json({
      status: "error",
      message: "Server error",
      code: 500,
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

  const phoneOtp = Math.floor(1000 + Math.random() * 9000).toString();
  const phoneOtpExpires = new Date(Date.now() + 2 * 60 * 1000);

  user.phoneOtp = phoneOtp;
  user.phoneOtpExpires = phoneOtpExpires;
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
      phoneOtp,
      expiresIn: "2 minutes",
    },
    timestamp: new Date().toISOString(),
  });
});

//confirm phone otp
const confirmOtp = asyncHandler(async (req, res) => {
  const { phone, phoneOtp } = req.body;

  if (!phone || !phoneOtp) {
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

  if (
    !user.phoneOtp ||
    !user.phoneOtpExpires ||
    user.phoneOtpExpires < new Date()
  ) {
    return res.status(400).json({
      status: "error",
      message: "OTP has expired. Please request a new one.",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  if (user.phoneOtp !== phoneOtp) {
    return res.status(400).json({
      status: "error",
      message: "Invalid OTP",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  user.isPhoneVerified = true;
  user.phoneOtp = undefined;
  user.phoneOtpExpires = undefined;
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

//resend phone otp
const resendPhoneOtp = asyncHandler(async (req, res) => {
  const { phone } = req.body;

  if (!phone) {
    return res.status(400).json({
      status: "error",
      message: "Phone is required",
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
      message: "Your account has been deactivated. Cannot resend OTP.",
      code: 403,
      timestamp: new Date().toISOString(),
    });
  }

  if (user.isPhoneVerified) {
    return res.status(400).json({
      status: "error",
      message: "Phone is already verified. No need to resend OTP.",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  const phoneOtp = Math.floor(1000 + Math.random() * 9000).toString();
  const phoneOtpExpires = new Date(Date.now() + 2 * 60 * 1000);

  user.phoneOtp = phoneOtp;
  user.phoneOtpExpires = phoneOtpExpires;
  await user.save();

  res.json({
    status: "success",
    message: "A new OTP has been sent.",
    data: {
      phone: user.phone,
      phoneOtp: user.phoneOtp,
      expiresIn: "2 minutes",
    },
    timestamp: new Date().toISOString(),
  });
});


const masterProfileQuestionnaire = asyncHandler(async (req, res) => {
  const { id } = req.body;
  
  if (!id) {
    return res.status(400).json({
      status: "error",
      message: "User ID is required",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  console.log("Master Profile Questionnaire - User ID:", id);
  
  const userdata = {
    masterProfileQuestionnaireCompleted: true
  };
  
  try {
    // findByIdAndUpdate expects the ID as first parameter (not an object)
    const user = await User.findByIdAndUpdate(
      id,
      userdata,
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        status: "error",
        message: "User not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    }
    
    console.log("Master Profile Questionnaire completed for user:", user._id);
    
    res.status(200).json({
      status: "success",
      message: "Master Profile Questionnaire Completed Successfully",
      data: user,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Error in masterProfileQuestionnaire:", err);
    res.status(500).json({
      status: "error",
      message: "Server error",
      code: 500,
      errors: err.message || "Internal server error",
      timestamp: new Date().toISOString(),
    });
  }
});

// Forgot password
const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      status: "error",
      message: "Email is required",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  const user = await User.findOne({ email });
  console.log("user")
  console.log(user)

  if (!user) {
    // Don't reveal that the user doesn't exist for security
    return res.status(200).json({
      status: "success",
      message: "If an account exists with that email, a password reset link has been sent.",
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

  // Generate reset token
  const resetToken = crypto.randomBytes(32).toString("hex");
  user.resetPasswordToken = resetToken;
  user.resetPasswordExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
  await user.save();

  // Send email with reset link (fire and forget - send in background)
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;

  transporter.sendMail({
    from: `"PlantChat" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Password Reset Request",
    html: `
      <p>Hello ${user.name},</p>
      <p>You requested a password reset. Click the link below to reset your password:</p>
      <p><a href="${resetUrl}">${resetUrl}</a></p>
      <p>This link will expire in 10 minutes.</p>
      <p>If you didn't request this, please ignore this email.</p>
    `,
  }).catch(emailError => {
    console.error("Email sending failed:", emailError);
  });

  res.status(200).json({
    status: "success",
    message: "Password reset email sent successfully",
    timestamp: new Date().toISOString(),
  });
});

// Reset password
const resetPassword = asyncHandler(async (req, res) => {
  const { token, password } = req.body;

  if (!token || !password) {
    return res.status(400).json({
      status: "error",
      message: "Token and password are required",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  const user = await User.findOne({
    resetPasswordToken: token,
    resetPasswordExpires: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({
      status: "error",
      message: "Invalid or expired reset token",
      code: 400,
      timestamp: new Date().toISOString(),
    });
  }

  // Update password and clear reset token
  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  res.status(200).json({
    status: "success",
    message: "Password reset successfully",
    timestamp: new Date().toISOString(),
  });
});

module.exports = {
  registerUser,
  verifyEmailOtp,
  resendEmailOtp,
  login,
  logout,
  changePassword,
  verifyPhoneByEmail,
  confirmOtp,
  resendPhoneOtp,
  masterProfileQuestionnaire,
  forgotPassword,
  resetPassword
};