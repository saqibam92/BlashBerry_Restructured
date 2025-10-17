// FILE: /server/src/models/User.js

import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    name: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
    },
    comment: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const productSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User", // Admin who created the product
    },
    name: {
      type: String,
      required: [true, "A product must have a name."],
      trim: true,
      unique: true,
    },
    image: {
      type: String,
      required: [true, "A product must have an image."],
    },
    brand: {
      type: String,
      required: [true, "A product must have a brand."],
    },
    category: {
      type: String,
      required: [true, "A product must have a category."],
    },
    description: {
      type: String,
      required: [true, "A product must have a description."],
    },
    reviews: [reviewSchema],
    rating: {
      type: Number,
      required: true,
      default: 0,
    },
    numReviews: {
      type: Number,
      required: true,
      default: 0,
    },
    price: {
      type: Number,
      required: [true, "A product must have a price."],
      default: 0,
    },
    countInStock: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Create index for better query performance
productSchema.index({ price: 1, rating: -1 });

const Product = mongoose.model("Product", productSchema);
export default Product;
