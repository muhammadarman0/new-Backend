import mongoose from "mongoose";
import Product from "../model/productModel.js";
import User from "../model/userModel.js";
import Like from "../model/likeModel.js";
import Comment from "../model/commentModel.js";
import Follow from "../model/followModel.js";
import { succesRes } from "../utils/success.js";
import { checkId, httpError } from "../utils/httpError.js";

const ADMIN = { role: { $regex: /^admin$/i } };
const isAdminRole = (r) => /^admin$/i.test(String(r).trim());

// purane products (jin mein createdBy nahi hai) sab se purane admin ke maane jate hain
const defaultAdminId = async () =>
  (await User.findOne(ADMIN).sort({ createdAt: 1 }).select("_id"))?._id;

// products ke saath likes, comments aur author ki info jodta hai
const enrich = async (products, me) => {
  const ids = products.map((p) => p._id);
  const meId = new mongoose.Types.ObjectId(me);
  const fallback = await defaultAdminId();
  const owner = (p) => p.createdBy || fallback;
  const authorIds = [
    ...new Set(products.map(owner).filter(Boolean).map(String)),
  ];

  const [likes, comments, authors] = await Promise.all([
    Like.aggregate([
      { $match: { product: { $in: ids } } },
      {
        $group: {
          _id: "$product",
          n: { $sum: 1 },
          mine: { $max: { $cond: [{ $eq: ["$user", meId] }, 1, 0] } },
        },
      },
    ]),
    Comment.aggregate([
      { $match: { product: { $in: ids } } },
      { $group: { _id: "$product", n: { $sum: 1 } } },
    ]),
    User.find({ _id: { $in: authorIds } }).select("username"),
  ]);
  const L = new Map(likes.map((r) => [String(r._id), r]));
  const C = new Map(comments.map((r) => [String(r._id), r.n]));
  const A = new Map(
    authors.map((u) => [String(u._id), { _id: u._id, username: u.username }]),
  );

  return products.map((p) => {
    const l = L.get(String(p._id));
    const o = owner(p);
    return {
      ...p.toObject(),
      likesCount: l?.n || 0,
      liked: !!l?.mine,
      commentsCount: C.get(String(p._id)) || 0,
      author: o ? A.get(String(o)) || null : null,
    };
  });
};

// GET /api/profile/feed  -> saari posts (products) likes/comments/author ke saath
const getFeed = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    return succesRes(
      200,
      true,
      "Feed fetched",
      await enrich(products, req.user.id),
      null,
      res,
    );
  } catch (error) {
    next(error);
  }
};

// GET /api/profile/:userId  -> profile + followers/following + (admin ho to) total likes aur posts
const getProfile = async (req, res, next) => {
  try {
    const { userId } = req.params;
    checkId(userId, "user id");
    const u = await User.findById(userId).select("username role createdAt");
    if (!u) throw httpError("User not found", 404);
    const isAdmin = isAdminRole(u.role);

    let posts = [];
    if (isAdmin) {
      const fb = await defaultAdminId();
      const q =
        String(fb) === String(u._id)
          ? { $or: [{ createdBy: u._id }, { createdBy: null }] }
          : { createdBy: u._id };
      posts = await enrich(
        await Product.find(q).sort({ createdAt: -1 }),
        req.user.id,
      );
    }

    const [followersCount, followingCount, isFollowing] = await Promise.all([
      Follow.countDocuments({ following: userId }),
      Follow.countDocuments({ follower: userId }),
      Follow.exists({ follower: req.user.id, following: userId }),
    ]);

    return succesRes(
      200,
      true,
      "Profile fetched",
      {
        user: {
          _id: u._id,
          username: u.username,
          role: u.role,
          createdAt: u.createdAt,
          isAdmin,
        },
        followersCount,
        followingCount,
        isFollowing: !!isFollowing,
        isMe: String(u._id) === String(req.user.id),
        totalLikes: posts.reduce((a, p) => a + p.likesCount, 0),
        postsCount: posts.length,
        posts,
      },
      null,
      res,
    );
  } catch (error) {
    next(error);
  }
};

export { getFeed, getProfile };
