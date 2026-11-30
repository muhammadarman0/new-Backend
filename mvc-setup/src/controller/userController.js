import User from "../model/userSceham.js";
import { errHandler, successHandler } from "../utils/responseHandler.js";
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
    const body = req.body;
    const { id } = req.params;

    const updateUserDetail = await User.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });
    if (!updateUserDetail) {
      errHandler(400, false, "user not found", res);
    }
    successHandler(
      200,
      true,
      "Update user Successfully",
      res,
      updateUserDetail,
    );
  } catch (error) {
    console.log(error.message);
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
