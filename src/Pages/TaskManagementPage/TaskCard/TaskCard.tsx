import { Task } from "../../../Models/Task";

import React from "react";
import "../styles/taskCard.css";

interface TaskCardProps {
  task: Task;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete }) => {
  return (
    <div className="task-card">
      <h3>{task.name}</h3>
      <p>{task.description}</p>
      <p>
          Created by :{task.username} 
      </p>
      {/* <p>Created At: {task}</p> */}
      <div className="task-card-actions">
        {onEdit && (
          <button className="edit-btn" onClick={() => onEdit(task)}>
            Update
          </button>
        )}
        {onDelete && (
          <button className="delete-btn" onClick={() => onDelete(task)}>
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskCard;