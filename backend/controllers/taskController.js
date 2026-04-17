const Task = require("../models/Task");

exports.createTask = async (req, res) => {
  const task = await Task.create({
    ...req.body,
    project_id: req.params.project_id,
  });
  res.status(201).json(task);
};

exports.getTasks = async (req, res) => {
  let query = { project_id: req.params.project_id };

  if (req.query.status) {
    query.status = req.query.status;
  }

  let tasksQuery = Task.find(query);

  // 🔥 FIX
  if (req.query.sort === "due_date") {
    tasksQuery = tasksQuery.sort({ due_date: 1 }); // ascending
  }

  const tasks = await tasksQuery;
  res.json(tasks);
};

exports.updateTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(task);
};

exports.deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};