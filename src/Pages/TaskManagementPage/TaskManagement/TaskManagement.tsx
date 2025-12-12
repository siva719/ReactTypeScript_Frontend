import React, { useEffect, useState } from 'react'
import { Task } from '../../../Models/Task';
import Pagination from '../../../Utils/Pagination';
import TaskCard from '../TaskCard/TaskCard';
import useAuth from '../../../auth/useAuth';
import Tabs from '../TaskTab/Tabs';

const TaskManagement = () => {
    const {user, hasPermission} =  useAuth();

  const [tasks, setTasks] = useState<Task[]>([]);
    const [selectedTab, setSelectedTab] = useState<"my" | "all">("my");
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showDeletedModal,setShowDeletdModal] = useState()
 // const [loading, setLoading] = useState(false);
      const pageSize = 9;

useEffect(() => {
    fetchTasks();
  }, [selectedTab,page]);

const fetchTasks = async () => {
    try {
      if (selectedTab === "my" && hasPermission("TaskRead")) {
        // const data = await TaskService.getMyTasks();
        // setTasks(data);
      } else if (selectedTab === "all" && hasPermission("TaskList")) {
        // const data = await TaskService.getAllTasks();
        // setTasks(data);
      } else {
        setTasks([]);
      }
    } catch (err) {
      console.error(err);
      setTasks([]);
    }
  };


const handleCreate = () => {
    // Navigate("/taskform"); // empty form for create
  };

  const handleEdit = (task: Task) => {
    // navigate("/taskform", { state: { task } }); // prefilled form for update
  };

  const handleDelete = (task: Task) => {
    setTaskToDelete(task);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (taskToDelete) {
   //   await TaskService.deleteTask(taskToDelete.id);
      setShowDeleteModal(false);
      fetchTasks();
    }
  };



  return (
     <div className="tasks-page">

     <div className="tasks-header">
             <Tabs selected = {selectedTab} onSelect={setSelectedTab} />
             {hasPermission("TaskCreate") && (
               <button className="create-btn" onClick={handleCreate}>
                 + Create
               </button>
             )}
           </div>

     {tasks.length === 0 ? (
             <p>No tasks available or no permission.</p>
           ) : (
             <>
               <div className="task-cards-container">
                 {tasks.map((task) => (
                   <TaskCard
                     key={task.id}
                     task={task}
                     onEdit={hasPermission("TaskUpdate") ? handleEdit : undefined}
                     onDelete={hasPermission("TaskDelete") ? handleDelete : undefined}
                   />
                 ))}
               </div>
              {totalPages > 1 && (
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      )}
             </>
           )}
     
      
    </div>
  )
}

export default TaskManagement



