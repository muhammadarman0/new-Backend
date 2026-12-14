import mongoose from "mongoose";
import Like from "../model/likeModel.js";
import Product from "../model/productModel.js";
import { succesRes } from "../utils/success.js";
import { checkId, httpError } from "../utils/httpError.js";

// POST /api/likes/:productId  -> like ho to unlike, nahi to like
const toggleLike = async (req, res, next) => {
  try {
    const { productId } = req.params;
    checkId(productId, "product id");
    if (!(await Product.exists({ _id: productId })))
      throw httpError("Product not found", 404);

    const filter = { user: req.user.id, product: productId };
    let liked = false;
    const removed = await Like.findOneAndDelete(filter);
    if (!removed) {
      try {
        await Like.create(filter);
      } catch (e) {
        if (e.code !== 11000) throw e; // double click par duplicate ko ignore karo
      }
      liked = true;
    }
    const likesCount = await Like.countDocuments({ product: productId });
    return succesRes(
      200,
      true,
      liked ? "Product liked" : "Product unliked",
      { liked, likesCount },
      null,
      res,
    );
  } catch (error) {
    next(error);
  }
};

// GET /api/likes/:productId  -> count + kya maine like kiya + recent 50 users
const getLikes = async (req, res, next) => {
  try {
    const { productId } = req.params;
    checkId(productId, "product id");
    const [likesCount, mine, recent] = await Promise.all([
      Like.countDocuments({ product: productId }),
      Like.exists({ user: req.user.id, product: productId }),
      Like.find({ product: productId })
        .sort({ createdAt: -1 })
        .limit(50)
        .populate("user", "username"),
    ]);
    const users = recent
      .filter((l) => l.user)
      .map((l) => ({ _id: l.user._id, username: l.user.username }));
    return succesRes(
      200,
      true,
      "Likes fetched",
      { likesCount, liked: !!mine, users },
      null,
      res,
    );
  } catch (error) {
    next(error);
  }
};

// GET /api/likes/my  -> mere liked products
const myLikedProducts = async (req, res, next) => {
  try {
    const likes = await Like.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .populate("product");
    const products = likes.map((l) => l.product).filter(Boolean);
    return succesRes(200, true, "Liked products fetched", products, null, res);
  } catch (error) {
    next(error);
  }
};

// GET /api/likes/summary  -> { productId: { likesCount, liked } } (product list ke liye)
const likesSummary = async (req, res, next) => {
  try {
    const me = new mongoose.Types.ObjectId(req.user.id);
    const rows = await Like.aggregate([
      {
        $group: {
          _id: "$product",
          likesCount: { $sum: 1 },
          liked: { $max: { $cond: [{ $eq: ["$user", me] }, 1, 0] } },
        },
      },
    ]);
    const data = {};
    rows.forEach(
      (r) =>
        (data[String(r._id)] = { likesCount: r.likesCount, liked: !!r.liked }),
    );
    return succesRes(200, true, "Likes summary fetched", data, null, res);
  } catch (error) {
    next(error);
  }
};

export { toggleLike, getLikes, myLikedProducts, likesSummary };
