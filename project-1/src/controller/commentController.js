import Comment from "../model/commentModel.js";
import Product from "../model/productModel.js";
import User from "../model/userModel.js";
import { succesRes } from "../utils/success.js";
import { checkId, httpError } from "../utils/httpError.js";

const cleanText = (t) => {
  const text = typeof t === "string" ? t.trim() : "";
  if (!text) throw httpError("Comment likhna zaroori hai", 400);
  return text;
};

const shape = (c, me) => ({
  _id: c._id,
  text: c.text,
  isEdited: c.isEdited,
  createdAt: c.createdAt,
  user: c.user
    ? { _id: c.user._id, username: c.user.username }
    : { username: "deleted user" },
  isMine: !!c.user && String(c.user._id) === String(me),
});

// POST /api/comments/product/:productId   body: { text }
const addComment = async (req, res, next) => {
  try {
    const { productId } = req.params;
    checkId(productId, "product id");
    const text = cleanText(req.body.text);
    if (!(await Product.exists({ _id: productId })))
      throw httpError("Product not found", 404);

    const created = await Comment.create({
      user: req.user.id,
      product: productId,
      text,
    });
    const comment = await created.populate("user", "username");
    return succesRes(
      201,
      true,
      "Comment added",
      shape(comment, req.user.id),
      null,
      res,
    );
  } catch (error) {
    next(error);
  }
};

// GET /api/comments/product/:productId?page=1&limit=20
const getComments = async (req, res, next) => {
  try {
    const { productId } = req.params;
    checkId(productId, "product id");
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 20, 1), 50);

    const [total, rows] = await Promise.all([
      Comment.countDocuments({ product: productId }),
      Comment.find({ product: productId })
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .populate("user", "username"),
    ]);
    const comments = rows.map((c) => shape(c, req.user.id));
    return succesRes(
      200,
      true,
      "Comments fetched",
      { comments, total, page, pages: Math.ceil(total / limit) },
      null,
      res,
    );
  } catch (error) {
    next(error);
  }
};

// PUT /api/comments/:id   body: { text }  (sirf apna comment)
const updateComment = async (req, res, next) => {
  try {
    const { id } = req.params;
    checkId(id, "comment id");
    const text = cleanText(req.body.text);
    const comment = await Comment.findById(id);
    if (!comment) throw httpError("Comment not found", 404);
    if (String(comment.user) !== String(req.user.id))
      throw httpError("Sirf apna comment edit kar sakte hain", 403);

    comment.text = text;
    comment.isEdited = true;
    await comment.save();
    await comment.populate("user", "username");
    return succesRes(
      200,
      true,
      "Comment updated",
      shape(comment, req.user.id),
      null,
      res,
    );
  } catch (error) {
    next(error);
  }
};

// DELETE /api/comments/:id  (apna comment ya admin)
const deleteComment = async (req, res, next) => {
  try {
    const { id } = req.params;
    checkId(id, "comment id");
    const comment = await Comment.findById(id);
    if (!comment) throw httpError("Comment not found", 404);

    if (String(comment.user) !== String(req.user.id)) {
      const me = await User.findById(req.user.id).select("role");
      if (String(me?.role).trim().toLowerCase() !== "admin")
        throw httpError("Ye comment delete karne ki ijazat nahi", 403);
    }
    await comment.deleteOne();
    return succesRes(200, true, "Comment deleted", undefined, null, res);
  } catch (error) {
    next(error);
  }
};

// GET /api/comments/summary  -> { productId: commentsCount }
const commentsSummary = async (req, res, next) => {
  try {
    const rows = await Comment.aggregate([
      { $group: { _id: "$product", count: { $sum: 1 } } },
    ]);
    const data = {};
    rows.forEach((r) => (data[String(r._id)] = r.count));
    return succesRes(200, true, "Comments summary fetched", data, null, res);
  } catch (error) {
    next(error);
  }
};

export {
  addComment,
  getComments,
  updateComment,
  deleteComment,
  commentsSummary,
};
