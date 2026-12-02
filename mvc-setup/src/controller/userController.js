import User from "../model/userSceham.js";
import { errHandler, successHandler } from "../utils/responseHandler.js";
import jwt from "jsonwebtoken";

// Read user

const user = async (req, res) => {
  try {
    const limit = req.query.limit * 1;
    const page = req.query.limit * 1;

    const skip = (page - 1) * limit;

    console.log("limit -->", limit);
    console.log("page -->", page);
    console.log("skip -->", skip);

    const allUsers = await User.find().limit(limit).skip(skip);
    successHandler(200, true, "read users", res, allUsers);
  } catch (error) {
    errHandler(400, false, "baad users", res);
  }
};

const updateUser = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Token not provided",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deleteUser = await User.findByIdAndDelete(id);
    if (!deleteUser) {
      errHandler(400, false, "not found user", res);
    }
    successHandler(200, true, "User delete successFully", res, deleteUser);
  } catch {
    console.log(error.message);
  }
};

export { user, updateUser, deleteUser };
