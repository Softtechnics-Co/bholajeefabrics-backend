import mongoose, { Schema, Document } from "mongoose";

export interface IHomeSection extends Document {
  newArrivals: { isActive: boolean; title: string; subtitle: string; count: number };
  shopLook:    { isActive: boolean; title: string };
}

const HomeSectionSchema = new Schema<IHomeSection>(
  {
    newArrivals: {
      isActive: { type: Boolean, default: true },
      title:    { type: String,  default: "New Arrivals" },
      subtitle: { type: String,  default: "Bhola Jee Fabrics" },
      count:    { type: Number,  default: 8 },
    },
    shopLook: {
      isActive: { type: Boolean, default: true },
      title:    { type: String,  default: "Shop The Look" },
    },
  },
  { timestamps: true }
);

export default mongoose.models.HomeSection ||
  mongoose.model<IHomeSection>("HomeSection", HomeSectionSchema);
