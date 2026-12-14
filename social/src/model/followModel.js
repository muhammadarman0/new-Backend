import mongoose from "mongoose";

const followSchema = new mongoose.Schema(
  {
    follower: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true }, // jo follow kare
    following: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true }, // jis ko follow kiya
  },
  { timestamps: true },
);

followSchema.index({ follower: 1, following: 1 }, { unique: true });
followSchema.index({ following: 1 });

export default mongoose.model("follows", followSchema);
