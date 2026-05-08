import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },

    images: [
      {
        url: { type: String, required: true },
        alt: { type: String, default: "" },
      },
    ],

    category: { type: String, default: "general" },
    rating: { type: Number, default: 0 },
    stock: { type: Number, default: 0 },

    isNew: { type: Boolean, default: false },
    isPopular: { type: Boolean, default: false },

    createdAt: {
      type: Date,
      default: Date.now,
    },
  }
);

// IMPORTANT: no fixed collection
export default mongoose.models.Product ||
  mongoose.model("Product", ProductSchema);