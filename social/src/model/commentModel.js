import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: "products", required: true, index: true },
    text: {
      type: String,
      required: true,
      trim: true,
      maxLength: [500, "comment max 500 characters ka ho sakta hai"],
    },
    isEdited: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.model("comments", commentSchema);
