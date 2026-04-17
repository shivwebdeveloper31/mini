import { useEffect, useState } from "react";
import API from "./api";
import "./App.css";

function App() {
  const [projects, setProjects] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);

  const [selected, setSelected] = useState(null);
  const [tasks, setTasks] = useState([]);

  const [name, setName] = useState("");
  const [taskTitle, setTaskTitle] = useState("");
  const [dueDate, setDueDate] = useState("");

  // ---------------- PROJECT ----------------

  const fetchProjects = async () => {
    const res = await API.get(`/projects?page=${page}`);
    setProjects(res.data.projects);
    setTotalPages(res.data.totalPages);
  };

  const addProject = async () => {
    if (!name) return;
    await API.post("/projects", { name });
    setName("");
    fetchProjects();
  };

  const deleteProject = async (id) => {
    await API.delete(`/projects/${id}`);
    setSelected(null);
    setTasks([]);
    fetchProjects();
  };

  // ---------------- TASK ----------------

  const fetchTasks = async (id) => {
    const res = await API.get(`/projects/${id}/tasks?sort=due_date`);
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!selected || !taskTitle) return;

    await API.post(`/projects/${selected._id}/tasks`, {
      title: taskTitle,
      due_date: dueDate,
    });

    setTaskTitle("");
    setDueDate("");
    fetchTasks(selected._id);
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks(selected._id);
  };

  const updateStatus = async (id, status) => {
    await API.put(`/tasks/${id}`, { status });
    fetchTasks(selected._id);
  };

  // ---------------- EFFECT ----------------

  useEffect(() => {
    fetchProjects();
  }, [page]);

  // ---------------- UI ----------------

  return (
    <div className="container">

      {/* LEFT SIDE */}
      <div className="left">
        <h2>Projects (Mini Project Management System)</h2>

        <input
          className="input"
          placeholder="Project name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button className="btn" onClick={addProject}>Add</button>

        <div style={{ marginTop: 20 }}>
          {projects.map((p) => (
            <div
              key={p._id}
              className={`project ${selected?._id === p._id ? "active" : ""}`}
              onClick={() => {
                setSelected(p);
                fetchTasks(p._id);
              }}
            >
              {p.name}

              <button
                className="btn delete"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteProject(p._id);
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        {/* PAGINATION */}
        <div style={{ marginTop: 20 }}>
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Prev
          </button>

          <span style={{ margin: "0 10px" }}>
            Page {page} / {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="right">
        <h2>{selected ? selected.name : "Select Project"}</h2>

        {selected && (
          <>
            <input
              className="input"
              placeholder="Task title"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
            />

            <input
              type="date"
              className="input"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />

            <button className="btn" onClick={addTask}>
              Add Task
            </button>

            <table className="table" style={{ marginTop: 20 }}>
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Due</th>
                  <th>Status</th>
                  <th>Update</th>
                  <th>Delete</th>
                </tr>
              </thead>

              <tbody>
                {tasks.length > 0 ? (
                  tasks.map((t) => (
                    <tr key={t._id}>
                      <td>{t.title}</td>
                      <td>{t.due_date?.slice(0, 10)}</td>

                      <td>
                        <span className={`badge ${t.status}`}>
                          {t.status}
                        </span>
                      </td>

                      {/* 🔥 STATUS DROPDOWN */}
                      <td>
                        <select
                          value={t.status}
                          onChange={(e) =>
                            updateStatus(t._id, e.target.value)
                          }
                        >
                          <option value="todo">Todo</option>
                          <option value="in-progress">In Progress</option>
                          <option value="done">Done</option>
                        </select>
                      </td>

                      <td>
                        <button
                          className="btn delete"
                          onClick={() => deleteTask(t._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5">No Tasks</td>
                  </tr>
                )}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}

export default App;