const Project = require("../models/Project");

exports.createProject = async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getProjects = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const projects = await Project.find()
    .skip((page - 1) * limit)
    .limit(limit);

  res.json(projects);
};

exports.getProjects = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = 5;

  const total = await Project.countDocuments();

  const projects = await Project.find()
    .skip((page - 1) * limit)
    .limit(limit);

  res.json({
    projects,
    totalPages: Math.ceil(total / limit),
  });
};

exports.getProjectById = async (req, res) => {
  const project = await Project.findById(req.params.id);
  res.json(project);
};

exports.deleteProject = async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};