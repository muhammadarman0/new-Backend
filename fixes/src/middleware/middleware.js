import jwt from "jsonwebtoken";
import user from "../model/userModel.js";

const httpError = (message, statusCode) =>
  Object.assign(new Error(message), { statusCode });

const errorMiddleware = (err, req, res, next) => {
  console.log("ERROR:", err?.message || err);
  return res.status(err?.statusCode || 500).json({
    status: false,
    message: err?.message || String(err),
  });
};

const validateUser = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) throw httpError("no token provided", 401);

    req.user = jwt.verify(token, process.env.SECRET_TOKEN);
    next();
  } catch (error) {
    error.statusCode = error.statusCode || 401;
    next(error);
  }
};

// DB se role check hota hai (token ka role par bharosa nahi)
const adminAuthrity = async (req, res, next) => {
  try {
    const admin = await user.findById(req.user.id);
    if (!admin) throw httpError("user not found", 401);
    if (String(admin.role).trim().toLowerCase() !== "admin") {
      throw httpError("Only admin can do this", 403);
    }
    next();
  } catch (error) {
    next(error);
  }
};

export { errorMiddleware, validateUser, adminAuthrity };
