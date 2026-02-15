const mongoose = require("mongoose");

const recipeSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      index: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    duration: {
      type: Number,
      required: true,
    },
    difficulty: {
      type: String,
      required: true,
      enum: ["Mudah", "Sedang", "Sulit"],
    },
    category: {
      type: String,
      required: true,
      enum: ["Kue", "Lauk", "Minuman", "Jajanan"],
      index: true,
    },
    ingredients: [
      {
        type: String,
        required: true,
      },
    ],
    steps: [
      {
        type: String,
        required: true,
      },
    ],
    videoUrl: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true,
  },
);

recipeSchema.index({ title: "text", description: "text" });

const Recipe = mongoose.model("Recipe", recipeSchema);

module.exports = Recipe;
