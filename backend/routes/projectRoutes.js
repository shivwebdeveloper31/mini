const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/projectController");

router.post("/", ctrl.createProject);
router.get("/", ctrl.getProjects);
router.get("/:id", ctrl.getProjectById);
router.delete("/:id", ctrl.deleteProject);

module.exports = router;