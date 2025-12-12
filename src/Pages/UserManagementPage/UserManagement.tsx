// import React from 'react'

// const UserManagement = () => {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default UserManagement
// // src/pages/TasksPage.tsx
// import React, { useEffect, useState } from "react";
// import { useAuth } from "../hooks/useAuth";
// import TaskService from "../services/TaskService";
// import TaskCard from "../components/TaskCard";
// import DeleteModal from "../components/DeleteModal";
// import Tabs from "../components/Tabs";
// import Pagination from "../components/Pagination";
// import { TaskResponse } from "../types/task";
// import { useNavigate } from "react-router-dom";
// import "../styles/tasks.css";

// const TasksPage: React.FC = () => {
//   const { user, hasPermission } = useAuth();
//   const navigate = useNavigate();

//   const [tasks, setTasks] = useState<TaskResponse[]>([]);
//   const [selectedTab, setSelectedTab] = useState<"my" | "all">("my");
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [taskToDelete, setTaskToDelete] = useState<TaskResponse | null>(null);
//   const [currentPage, setCurrentPage] = useState(1);

//   const TASKS_PER_PAGE = 9;

//   useEffect(() => {
//     fetchTasks();
//   }, [selectedTab]);

//   const fetchTasks = async () => {
//     try {
//       if (selectedTab === "my" && hasPermission("TaskRead")) {
//         const data = await TaskService.getMyTasks();
//         setTasks(data);
//       } else if (selectedTab === "all" && hasPermission("TaskList")) {
//         const data = await TaskService.getAllTasks();
//         setTasks(data);
//       } else {
//         setTasks([]);
//       }
//     } catch (err) {
//       console.error(err);
//       setTasks([]);
//     }
//   };

//   const handleCreate = () => {
//     navigate("/taskform"); // empty form for create
//   };

//   const handleEdit = (task: TaskResponse) => {
//     navigate("/taskform", { state: { task } }); // prefilled form for update
//   };

//   const handleDelete = (task: TaskResponse) => {
//     setTaskToDelete(task);
//     setShowDeleteModal(true);
//   };

//   const confirmDelete = async () => {
//     if (taskToDelete) {
//       await TaskService.deleteTask(taskToDelete.id);
//       setShowDeleteModal(false);
//       fetchTasks();
//     }
//   };

//   // Pagination logic
//   const indexOfLastTask = currentPage * TASKS_PER_PAGE;
//   const indexOfFirstTask = indexOfLastTask - TASKS_PER_PAGE;
//   const currentTasks = tasks.slice(indexOfFirstTask, indexOfLastTask);

//   return (
//     <div className="tasks-page">
//       <div className="tasks-header">
//         <Tabs selected={selectedTab} onSelect={setSelectedTab} />
//         {hasPermission("TaskCreate") && (
//           <button className="create-btn" onClick={handleCreate}>
//             + Create
//           </button>
//         )}
//       </div>

//       {tasks.length === 0 ? (
//         <p>No tasks available or no permission.</p>
//       ) : (
//         <>
//           <div className="task-cards-container">
//             {currentTasks.map((task) => (
//               <TaskCard
//                 key={task.id}
//                 task={task}
//                 onEdit={hasPermission("TaskUpdate") ? handleEdit : undefined}
//                 onDelete={hasPermission("TaskDelete") ? handleDelete : undefined}
//               />
//             ))}
//           </div>
//           <Pagination
//             totalItems={tasks.length}
//             itemsPerPage={TASKS_PER_PAGE}
//             currentPage={currentPage}
//             onPageChange={setCurrentPage}
//           />
//         </>
//       )}

//       {showDeleteModal && taskToDelete && (
//         <DeleteModal
//           taskName={taskToDelete.taskName}
//           onConfirm={confirmDelete}
//           onCancel={() => setShowDeleteModal(false)}
//         />
//       )}
//     </div>
//   );
// };

// export default TasksPage;

import React from 'react'

const UserManagement = () => {
  return (
    <div>
      
    </div>
  )
}

export default UserManagement
