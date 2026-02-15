const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();


app.use(cors());

app.use(helmet());
app.use(express.json());
app.use("/public", express.static("src/public"));

connectDB();

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/recipes", require("./routes/recipeRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.get("/", (req, res) => {
  res.send("Rahasia Dapur API is running");
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
