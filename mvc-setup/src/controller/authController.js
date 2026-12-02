import User from "../model/userSceham.js";
import { errHandler, successHandler } from "../utils/responseHandler.js";
import jwt from "jsonwebtoken";

const signup = async (req, res) => {
  try {
    const body = req.body;
    successHandler(200, true, "added user successfully", res);
    const user = new User(body);
    if (user) {
      await user.save();
    }
  } catch (error) {
    errHandler(400, false, "bad request", res);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return errHandler(400, false, "all field are required", res);
    }
    const user = await User.findOne({ email });
    if (user.email !== email) {
      return errHandler(400, false, "invalid email");
    }
    if (user.password !== password) {
      return errHandler(400, false, "invalid password");
    }
    const token = jwt.sign(
      {
        id: user._id,
        email:user.email
      },
      process.env.SECRET_TOKEN_KEY,
      { expiresIn: 60 * 60 },
    );
    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    errHandler(400, false, error.message, res);
  }
};
export { signup, login };
