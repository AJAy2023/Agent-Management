const XLSX =  require("xlsx");
const  Task =  require("../models/task");
const  Agent = require("../models/agent")
const  fs = require("fs");
const uploadController = async (req, res) => {
  try {
    console.log("FILE:", req.file);
    console.log("BODY:", req.body);
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a file",
      });
    }

    // Parse file
    const workBook = XLSX.readFile(req.file.path);
    const sheetName = workBook.SheetNames[0];
    const workSheet = workBook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(workSheet);

    if (!data.length) {
      return res.status(400).json({
        success: false,
        message: "CSV file is empty",
      });
    }

    const agents = await Agent.find();

    if (agents.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No agents found",
      });
    }


    const distributedTasks = [];

    for (let i = 0; i < data.length; i++) {
      const agentIndex = i % agents.length;

      distributedTasks.push({
        firstName: data[i].FirstName,
        phone: String(data[i].Phone),
        notes: data[i].Notes,
        assignedAgent: agents[agentIndex]._id,
      });
    }
    const savedTasks = await Task.insertMany(distributedTasks);
     fs.unlinkSync(req.file.path);
    return res.status(201).json({
      success: true,
      message: "Tasks distributed successfully",
      totalTasks: savedTasks.length,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};

module.exports = uploadController;