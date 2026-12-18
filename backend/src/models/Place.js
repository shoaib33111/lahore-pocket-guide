import mongoose from "mongoose";

const placeSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Place name is required"], trim: true },
    category: { type: String, required: [true, "Category is required"], trim: true },
    area: { type: String, required: [true, "Area is required"], trim: true },
    address: { type: String, required: [true, "Address is required"] },
    description: { type: String, required: [true, "Description is required"] },
    imageUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Place", placeSchema);
