import mongoose from "mongoose";

const likeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: "products", required: true },
  },
  { timestamps: true },
);

// ek user ek product ko sirf ek dafa like kar sakta hai
likeSchema.index({ user: 1, product: 1 }, { unique: true });

export default mongoose.model("likes", likeSchema);
