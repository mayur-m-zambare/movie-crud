import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 120,
    },
    normalizedTitle: {
      type: String,
      trim: true,
      lowercase: true,
      select: false,
    },
    genre: {
      type: String,
      required: [true, "Genre is required"],
      trim: true,
      maxlength: 50,
    },
    rating: {
      type: Number,
      required: [true, "Rating is required"],
      min: [1, "Rating must be at least 1"],
      max: [5, "Rating cannot exceed 5"],
    },
    poster: { type: String, default: "" },
    favorite: { type: Boolean, default: false },
  },
  { timestamps: true },
);

movieSchema.index({ title: "text", genre: 1 });
movieSchema.index({ normalizedTitle: 1 }, { unique: true, sparse: true });

movieSchema.pre("validate", function setNormalizedTitle(next) {
  if (typeof this.title === "string") {
    this.normalizedTitle = this.title.trim().toLocaleLowerCase();
  }
  next();
});

export default mongoose.model("Movie", movieSchema);
