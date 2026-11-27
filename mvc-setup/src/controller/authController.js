import User from "../model/userSceham.js";
import { errHandler, successHandler } from "../utils/responseHandler.js";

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

export { signup };
