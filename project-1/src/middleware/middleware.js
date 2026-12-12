import jwt from "jsonwebtoken";
import user from "../model/userModel.js";
const errorMiddleware = (err, req, res, next) => {
  console.log("ACTUAL ERROR:", err);
  console.log("ERROR MESSAGE:", err.message);
  console.log("ERROR STACK:", err.stack);

  return res.status(err.statusCode || 500).json({
    status: false,
    message: err.message || String(err),
  });
};

const validateUser = (req, res, next) => {
  try {
    const token =
      req.headers.authorization && req.headers.authorization.split(" ")[1];

    if (!token) {
      throw new Error("no token provided");
    }

    var decodedUser = jwt.verify(token, process.env.SECRET_TOKEN);

    if (decodedUser) {
      req.user = decodedUser;
      next();
    }
  } catch (error) {
    next(error.message);
  }
};

const adminAuthrity = async (req, res, next) => {
  try {
    const currentUser = req.user;
    const admin = await user.findOne({ email: currentUser.email });
    if (admin) {
      if (admin.role !== "admin") {
        throw new Error("Don't have provide authority");
      } else {
        next();
      }
    }
  } catch (error) {
    next(error.message)
  }
};
export { errorMiddleware, validateUser,adminAuthrity };
