import user from "../model/userModel.js";
import { v4 as uuidv4 } from "uuid";
import { sendEmailOTP } from "../service/sendOTP.js";
import { succesRes } from "../utils/success.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      throw new Error("All field are require");
    }
    const loginUser = await user.findOne({ email });
    const valid =
      loginUser && (await bcrypt.compare(password, loginUser.password));
    if (!valid) {
      throw Object.assign(new Error("Invalid email or password"), {
        statusCode: 401,
      });
    }

    const token = jwt.sign(
      { id: loginUser._id, email: loginUser.email, role: loginUser.role },
      process.env.SECRET_TOKEN,
    );
    ``;
    return succesRes(
      200,
      true,
      `User logged in successfully`,
      undefined,
      token,
      res,
    );
  } catch (error) {
    next(error);
  }
};
const resendOTP = async (req, res, next) => {
  try {
    const body = req.body;

    const dbUser = await user.findOne({ email: body.email });

    if (!body.email) {
      throw new Error("email is require");
    }

    if (!dbUser) {
      throw new Error("user not found");
    }

    dbUser.otp = null;
    dbUser.otpExpiry = null;

    const otp = uuidv4().slice(0, 4);
    const otpExpiry = Date.now() + 30000;

    dbUser.otp = otp;
    dbUser.otpExpiry = otpExpiry;

    const returnOTPEmail = await sendEmailOTP(body.email, otp);

    await dbUser.save();

    return succesRes(
      200,
      true,
      `Re send ${returnOTPEmail} successfully`,
      undefined,
      null,
      res,
    );
  } catch (error) {
    next(error.message);
  }
};

const verifyOTP = async (req, res, next) => {
  try {
    const body = req.body;

    if (!body.email || !body.otp) {
      throw new Error("email and otp are require");
    }

    const dbUser = await user.findOne({ email: body.email });
    console.log(dbUser);

    if (!dbUser) {
      throw new Error("user not found");
    }

    // if (dbUser.otpExpiry < Date.now()) {
    //   throw new Error("OTP has Expired!");
    // }

    console.log(dbUser.otp);
    console.log(body.otp);

    if (String(dbUser.otp) != String(body.otp)) {
      throw new Error("Invalid OTP");
    }

    if (dbUser.otp === body.otp) {
      dbUser.otp = null;
      dbUser.otpExpiry = null;
      dbUser.isEmailVerified = true;
    }
    await dbUser.save();

    return succesRes(
      200,
      true,
      `user verified ${dbUser.email} successfully`,
      undefined,
      null,
      res,
    );
  } catch (error) {
    next(error);
  }
};

const forgotPasswordOTP = async (req, res, next) => {
  try {
    const forgotPasswordOTP = uuidv4().slice(0, 6);
    const { email } = req.body;
    let users;
    if (email) {
      users = await user.findOne({ email: email });
    }
    if (!email) {
      throw new Error("Email are require");
    }

    users.forgotPassword = forgotPasswordOTP;

    const returnPasswordOTP = await sendEmailOTP(email, forgotPasswordOTP);
    console.log(returnPasswordOTP);

    await users.save();
    return succesRes(
      200,
      true,
      `user forgotPasswordOTP send ${email} successfully`,
      undefined,
      null,
      res,
    );
  } catch (error) {
    next(error);
  }
};

const updatePassword = async (req, res, next) => {
  try {
    const { password, newPassword, confirmPassword, email } = req.body;

    if (!password || !newPassword || !confirmPassword || !email) {
      throw new Error("All filed are required");
    }

    let users;
    if (email) {
      users = await user.findOne({ email });
    }

    if (String(password) != String(users.forgotPassword)) {
      throw new Error("incorrect Password");
    }

    if (newPassword != confirmPassword) {
      throw new Error("newPassword and ConfirmPassword are not matched");
    } else {
      const hashPassword = await bcrypt.hash(confirmPassword, 12);
      users.password = hashPassword;
      users.forgotPassword = null;
      await users.save();
    }

    return succesRes(
      200,
      true,
      `user updatePassword successfully ${email} `,
      undefined,
      null,
      res,
    );
  } catch (error) {
    next(error);
  }
};

export { resendOTP, verifyOTP, forgotPasswordOTP, updatePassword, login };
