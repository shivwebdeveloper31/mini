const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/taskController");

router.post("/projects/:project_id/tasks", ctrl.createTask);
router.get("/projects/:project_id/tasks", ctrl.getTasks);
router.put("/tasks/:id", ctrl.updateTask);
router.delete("/tasks/:id", ctrl.deleteTask);

module.exports = router;