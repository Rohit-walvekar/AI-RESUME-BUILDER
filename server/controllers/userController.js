import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Resume from "../models/Resume.js";
import imageKit from "../configs/imageKit.js";
import fs from "fs";

const generateToken = (userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
  return token;
};

//Controller for user registration
//POST : /api/users/register
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    //check if required fields are present
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    //check if user already exists
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    //create new user
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    //return success message
    const token = generateToken(newUser._id);
    newUser.password = undefined;

    return res
      .status(201)
      .json({ message: "user created successfully", token, user: newUser });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

//Controller for user login
//POST : /api/users/login
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    //check if user already exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    //check if password is correct
    if (!user.comparePassword(password)) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    //return success message
    const token = generateToken(user._id);
    user.password = undefined;

    return res.status(200).json({ message: "Login successful", token, user });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

//controller for getting user by id
//GET: /api/users/data
export const getUserById = async (req, res) => {
  try {
    const userId = req.userId;

    //check if user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    //return user
    user.password = undefined;
    return res.status(200).json({ user });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

//Controller for getting user resumes
//GET: /api/users/resumes

export const getUserResumes = async (req, res) => {
  try {
    const userId = req.userId;

    //Return user resumes
    const resumes = await Resume.find({ userId });
    return res.status(200).json({ resumes });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

//Controller for verifying email for forgot password
//POST : /api/users/forgot-password
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ message: "Email verified. You can now reset your password." });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

//Controller for resetting password
//POST : /api/users/reset-password
export const resetPassword = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;
    await user.save();

    return res.status(200).json({ message: "Password reset successful" });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// Controller for updating user profile
// PUT : /api/users/update
export const updateUser = async (req, res) => {
  try {
    const userId = req.userId;
    const { name, email, removeImage } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (name) user.name = name;
    if (email) user.email = email;

    // Handle profile image removal
    if (removeImage === "true") {
      user.image = "";
    }

    // Handle profile image upload
    if (req.file) {
      try {
        const imageBufferData = fs.createReadStream(req.file.path);
        const uploadResponse = await imageKit.files.upload({
          file: imageBufferData,
          fileName: req.file.originalname,
          transformation: {
            pre: "w-200,h-200,fo-face",
          },
        });
        user.image = uploadResponse.url;
      } catch (uploadError) {
        console.error("ImageKit Upload Error:", uploadError.message);
      } finally {
        // Delete temp file
        if (fs.existsSync(req.file.path)) {
          fs.unlinkSync(req.file.path);
        }
      }
    }

    await user.save();
    user.password = undefined;

    return res.status(200).json({ message: "Profile updated successfully", user });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// Controller for changing password
// PUT : /api/users/change-password
export const changePassword = async (req, res) => {
  try {
    const userId = req.userId;
    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if old password is correct
    if (!user.comparePassword(oldPassword)) {
      return res.status(400).json({ message: "Invalid old password" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    return res.status(200).json({ message: "Password changed successfully" });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
