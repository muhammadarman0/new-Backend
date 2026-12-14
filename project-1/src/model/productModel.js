import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    // Product Images
    images: [
      {
        url: {
          type: String,
          required: true,
        },
        public_id: {
          type: String,
        },
      },
    ],

    // Product Videos
    videos: [
      {
        url: {
          type: String,
        },
        public_id: {
          type: String,
        },
      },
    ],

    // Product Category
    category: {
      type: String,
      required: true,
    },

    // Brand Name
    brand: {
      type: String,
      default: "",
    },

    // Stock Quantity
    stock: {
      type: Number,
      default: 0,
    },

    // Product Discount
    discount: {
      type: Number,
      default: 0,
    },

    // Product Rating
    rating: {
      type: Number,
      default: 0,
    },

    // Number of Reviews
    numReviews: {
      type: Number,
      default: 0,
    },

    // Product Availability
    isAvailable: {
      type: Boolean,
      default: true,
    },

    // Post kis admin ne banayi
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },

    // Product Tags
    tags: [
      {
        type: String,
      },
    ],
  },
  { timestamps: true },
);

const Product = mongoose.model("products", productSchema);

export default Product;
