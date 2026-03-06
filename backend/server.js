const db = require("./config/db");
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1", authRoutes);
app.use("/api/v1", taskRoutes);
    
app.get("/", (req, res) => {
  res.send("Primetrade Backend API");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
db.query("SELECT NOW()", (err, res) => {
  if (err) {
    console.error("Database connection error", err);
  } else {
    console.log("Database connected:", res.rows[0]);
  }
});