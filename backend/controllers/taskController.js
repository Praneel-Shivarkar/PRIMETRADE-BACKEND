const db = require("../config/db");

// Create task
exports.createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    const result = await db.query(
      "INSERT INTO tasks(title, description, user_id) VALUES($1,$2,$3) RETURNING *",
      [title, description, req.user.id]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
  if (!title || !description) {
  return res.status(400).json({
    message: "Title and description are required"
  });
}
};

// Get all tasks for logged in user
exports.getTasks = async (req, res) => {
  try {

    const result = await db.query(
      "SELECT * FROM tasks WHERE user_id = $1",
      [req.user.id]
    );

    res.json(result.rows);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Update task
exports.updateTask = async (req, res) => {
  try {

    const { id } = req.params;
    const { title, description } = req.body;

    const result = await db.query(
      "UPDATE tasks SET title=$1, description=$2 WHERE id=$3 AND user_id=$4 RETURNING *",
      [title, description, id, req.user.id]
    );

    res.json(result.rows[0]);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Delete task
exports.deleteTask = async (req, res) => {
  try {

    const { id } = req.params;

    await db.query(
      "DELETE FROM tasks WHERE id=$1 AND user_id=$2",
      [id, req.user.id]
    );

    res.json({ message: "Task deleted" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};