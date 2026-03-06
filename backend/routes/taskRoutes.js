const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/roleMiddleware");

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

router.post("/tasks", authenticateToken, createTask);

router.get("/tasks", authenticateToken, getTasks);

router.put("/tasks/:id", authenticateToken, updateTask);

router.delete(
  "/tasks/:id",
  authenticateToken,
  authorizeRole("admin"),
  deleteTask
);

module.exports = router;