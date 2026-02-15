const express = require("express");
const router = express.Router();
const {
  addFavorite,
  removeFavorite,
  getFavorites,
} = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

router.route("/favorites").get(protect, getFavorites);
router
  .route("/favorite/:recipeId")
  .post(protect, addFavorite)
  .delete(protect, removeFavorite);

module.exports = router;
