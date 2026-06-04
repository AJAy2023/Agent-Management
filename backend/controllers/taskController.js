const Task = require("../models/task");

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate("assignedAgent", "name email mobile");
    return res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error:err.message
    });
  }
};

module.exports = getTasks;