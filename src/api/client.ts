import axios from 'axios';
import type { Task, TaskDto } from '../types/task';

export const apiClient = axios.create({
  baseURL: 'http://localhost:8000/api',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

const mapTaskDtoToModel = (dto: TaskDto): Task => ({
  id: dto.id,
  title: dto.title,
  isCompleted: dto.is_completed,
  priority: dto.priority,
});

export const tasksApi = {
  async fetchTasks(simulateError = false): Promise<Task[]> {
    const response = await apiClient.get<TaskDto[]>('/tasks', {
      params: { simulate_error: simulateError },
    });
    return response.data.map(mapTaskDtoToModel);
  },
};