const express = require("express");
const router = express.Router();
const {
  getRecipes,
  getRecipeById,
  createRecipe,
} = require("../controllers/recipeController");
const { protect } = require("../middleware/authMiddleware");

router.route("/").get(getRecipes).post(protect, createRecipe);
router.route("/:id").get(getRecipeById);

module.exports = router;
