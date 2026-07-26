const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const Task = require("../models/Task");

const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");


router.use(authMiddleware);


// Admin route - get all users' tasks
router.get(
  "/admin/all",
  adminMiddleware,
  async (req, res) => {
    try {
      const tasks = await Task.find();

      res.status(200).json(tasks);

    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }
);


// User task routes
router.get("/", getTasks);
router.get("/:id", getTask);
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);


module.exports = router;