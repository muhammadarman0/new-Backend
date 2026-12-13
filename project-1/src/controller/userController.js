import user from "../model/userModel.js";
import { v4 as uuidv4 } from "uuid";
import { sendEmailOTP } from "../service/sendOTP.js";
import { succesRes } from "../utils/success.js";
import bcrypt from "bcryptjs";

const signup = async (req, res, next) => {
  try {
    // role / otp wagera user se nahi lete (koi khud ko admin na bana sake)
    const {
      role,
      isEmailVerified,
      otp: _o,
      otpExpiry: _e,
      forgotPassword: _f,
      ...body
    } = req.body;
    const query = {
      $or: [{ email: body.email }, { username: body.username }],
    };
    if (!body.email || !body.password || !body.username) {
      throw new Error("email,username and password are required");
    }
    const isExistEmailOrUsername = await user.findOne(query);

    if (isExistEmailOrUsername) {
      throw new Error("user already exist please try another eamil | username");
    }

    const userData = new user(body);
    const hashPassword = await bcrypt.hash(body.password, 12);

    const otp = uuidv4().slice(0, 4);
    const otpExpiry = Date.now() + 60000;

    userData.password = hashPassword;

    userData.otp = otp;

    userData.otpExpiry = otpExpiry;
    console.log("before save");

    await userData.save();
    console.log("after  save");

    console.log("1. User saved successfully");

    const returnEmailOPT = await sendEmailOTP(body.email, otp);
    console.log("2. Email sent successfully");
    console.log(returnEmailOPT);

    return succesRes(
      200,
      true,
      `user signup successfully and send `,
      undefined,
      null,
      res,
    );
  } catch (error) {
    next(error.message);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const {
      role,
      password,
      email,
      isEmailVerified,
      otp,
      otpExpiry,
      forgotPassword,
      ...updateDetail
    } = req.body;
    const updateUser = await user.findByIdAndUpdate(req.user.id, updateDetail);

    return succesRes(
      200,
      true,
      `user updated successfully `,
      undefined,
      null,
      res,
    );
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const currentUser = req.user;

    const deleteUser = await user.findByIdAndDelete(currentUser.id);

    return succesRes(
      200,
      true,
      `user deleted successfully `,
      undefined,
      null,
      res,
    );
  } catch (error) {
    next(error);
  }
};

const getMe = async (req, res, next) => {
  try {
    const me = await user
      .findById(req.user.id)
      .select("-password -otp -otpExpiry -forgotPassword");

    if (!me) {
      throw new Error("User not found");
    }

    return succesRes(200, true, `user get successfully `, me, null, res);
  } catch (error) {
    next(error);
  }
};

export { signup, updateUser, deleteUser, getMe };
