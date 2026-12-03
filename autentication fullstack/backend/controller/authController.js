// import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import User from "../model/userSchema.js";
import jwt from "jsonwebtoken";

export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check empty fields
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = new User({
      name,
      email,
      password: hashedPassword,
    });

    if (user) {
      await user.save();
      return res.status(200).json({
        status: "true",
        message: "signup user successfully",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({
        status: "false",
        message: "all field are require",
      });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        status: "false",
        message: "user not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        status: false,
        message: "Invalid password",
      });
    }
    
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
      },
      process.env.SECRET_JSON_KEY,
      { expiresIn: "1h" },
    );
    if (!token) {
      return res.status(400).json({
        status: "false",
        message: "invalid token",
      });
    }

    res.status(200).json({
      status: "true",
      message: "logged in user successfully",
      user: user,
      token: token,
    });
  } catch (error) {
    res.status(400).json({
      status: "false",
      message: error.message,
    });
  }
};

export { login };
