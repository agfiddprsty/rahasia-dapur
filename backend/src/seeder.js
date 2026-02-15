const mongoose = require("mongoose");
const dotenv = require("dotenv");
const recipes = require("./data/recipes");
const Recipe = require("./models/Recipe");
const connectDB = require("./config/db");

dotenv.config();

connectDB();

const importData = async () => {
  try {
    await Recipe.deleteMany();
    // await User.deleteMany(); // Optional: Clear users too? Maybe not, valid users might rely on existing data. Let's just clear recipes to avoid dupes or clear all if user wants fresh data. User only asked to generate menu data. Safe to clear recipes.

    await Recipe.insertMany(recipes);

    console.log("Data Imported!");
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Recipe.deleteMany();
    // await User.deleteMany();

    console.log("Data Destroyed!");
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}
