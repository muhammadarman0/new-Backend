import Follow from "../model/followModel.js";
import User from "../model/userModel.js";
import { succesRes } from "../utils/success.js";
import { checkId, httpError } from "../utils/httpError.js";

const ensureUser = async (id) => {
  checkId(id, "user id");
  const u = await User.findById(id).select("username");
  if (!u) throw httpError("User not found", 404);
  return u;
};

// list ke har user ke saath: kya main usay follow karta hoon (iFollow)
const shape = async (users, me) => {
  const list = users.filter(Boolean);
  const mine = await Follow.find({
    follower: me,
    following: { $in: list.map((u) => u._id) },
  }).select("following");
  const set = new Set(mine.map((m) => String(m.following)));
  return list.map((u) => ({
    _id: u._id,
    username: u.username,
    iFollow: set.has(String(u._id)),
    isMe: String(u._id) === String(me),
  }));
};

// POST /api/follow/:userId  -> follow ho to unfollow, nahi to follow
const toggleFollow = async (req, res, next) => {
  try {
    const { userId } = req.params;
    await ensureUser(userId);
    if (String(userId) === String(req.user.id))
      throw httpError("Apne aap ko follow nahi kar sakte", 400);

    const filter = { follower: req.user.id, following: userId };
    let following = false;
    const removed = await Follow.findOneAndDelete(filter);
    if (!removed) {
      try {
        await Follow.create(filter);
      } catch (e) {
        if (e.code !== 11000) throw e;
      }
      following = true;
    }
    const followersCount = await Follow.countDocuments({ following: userId });
    return succesRes(
      200,
      true,
      following ? "Followed" : "Unfollowed",
      { following, followersCount },
      null,
      res,
    );
  } catch (error) {
    next(error);
  }
};

// GET /api/follow/:userId/followers
const getFollowers = async (req, res, next) => {
  try {
    const { userId } = req.params;
    await ensureUser(userId);
    const rows = await Follow.find({ following: userId })
      .sort({ createdAt: -1 })
      .populate("follower", "username");
    const data = await shape(
      rows.map((r) => r.follower),
      req.user.id,
    );
    return succesRes(200, true, "Followers fetched", data, null, res);
  } catch (error) {
    next(error);
  }
};

// GET /api/follow/:userId/following
const getFollowing = async (req, res, next) => {
  try {
    const { userId } = req.params;
    await ensureUser(userId);
    const rows = await Follow.find({ follower: userId })
      .sort({ createdAt: -1 })
      .populate("following", "username");
    const data = await shape(
      rows.map((r) => r.following),
      req.user.id,
    );
    return succesRes(200, true, "Following fetched", data, null, res);
  } catch (error) {
    next(error);
  }
};

// GET /api/follow/:userId/stats
const getStats = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const u = await ensureUser(userId);
    const [followersCount, followingCount, isFollowing] = await Promise.all([
      Follow.countDocuments({ following: userId }),
      Follow.countDocuments({ follower: userId }),
      Follow.exists({ follower: req.user.id, following: userId }),
    ]);
    return succesRes(
      200,
      true,
      "Stats fetched",
      {
        _id: u._id,
        username: u.username,
        followersCount,
        followingCount,
        isFollowing: !!isFollowing,
      },
      null,
      res,
    );
  } catch (error) {
    next(error);
  }
};

export { toggleFollow, getFollowers, getFollowing, getStats };
