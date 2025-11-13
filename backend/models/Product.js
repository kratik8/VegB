import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String },      // url or local path like /images/milk.jpg
  category: { type: String, required: true },
  description: { type: String },// optional
  inStock: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
