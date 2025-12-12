import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import "../styles/form.css";
import useAuth from "../../../auth/useAuth";
import { Task } from "../../../Models/Task";

const TaskFormPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, hasPermission } = useAuth();

  // Only allow access if user has TaskCreate or TaskUpdate
  if (!hasPermission("TaskCreate") && !hasPermission("TaskUpdate")) {
    navigate("/"); // redirect if no permission
  }

  const task: Task | undefined = location.state?.task;

  const [taskName, setTaskName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (task) {
      setTaskName(task.name);
      setDescription(task.description);
    } else {
      setTaskName("");
      setDescription("");
    }
  }, [task]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // const payload: TaskRequest = {
    //   taskName,
    //   description,
    //   userId: user.id,
    // };

    try {
      if (task) {
        // await TaskService.updateTask(task.id, payload);
      } else {
        // await TaskService.createTask(payload);
      }
      navigate("/"); // go back to tasks page after submit
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="task-form-page">
      <h2>{task ? "Update Task" : "Create Task"}</h2>
      <form onSubmit={handleSubmit}>
        <label>Task Name</label>
        <input
          type="text"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          required
        />
        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        ></textarea>
        <div className="form-actions">
          <button type="submit">{task ? "Update" : "Create"}</button>
          <button type="button" onClick={() => navigate("/")}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskFormPage;