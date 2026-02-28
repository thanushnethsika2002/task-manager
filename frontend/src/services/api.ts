import axios from 'axios';
import { Task, CreateTaskDto, UpdateTaskStatusDto } from '../types/task.types';

const API_URL = 'http://localhost:3000/tasks';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const taskService = {
  async getAllTasks(): Promise<Task[]> {
    const response = await api.get('/');
    return response.data;
  },

  async createTask(task: CreateTaskDto): Promise<Task> {
    const response = await api.post('/', task);
    return response.data;
  },

  async updateTaskStatus(id: string, status: UpdateTaskStatusDto): Promise<Task> {
    const response = await api.patch(`/${id}/status`, status);
    return response.data;
  },

  async deleteTask(id: string): Promise<void> {
    await api.delete(`/${id}`);
  },
};