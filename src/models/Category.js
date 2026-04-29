import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    makeupType: {
      type: String,
      enum: ["eyes", "face", "lips", "eyebrow", "other"],
      required: true,
    },
    subcategories: [{ type: String }],
    image: { type: String },
  },
  { timestamps: true },
);

const Category =
  mongoose.models.Category || mongoose.model("Category", categorySchema);
export default Category;
