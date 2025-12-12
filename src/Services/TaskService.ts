import axiosInstance from '../api/axiosInstance';
import { Task, TaskRequestDto } from '../Models/Task';

const TaskService = {
  createTask: async (data: TaskRequestDto) => {
    const res = await axiosInstance.post("/tasks", data);
    return res.data;
  },

  getTaskById: async (id: number): Promise<Task> => {
    const res = await axiosInstance.get(`/tasks/${id}`);
    return res.data;
  },

  

};

export default TaskService;
