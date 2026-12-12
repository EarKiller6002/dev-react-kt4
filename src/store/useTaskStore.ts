import { create } from 'zustand';
import axios from 'axios';
import type { RequestState, Task } from '../types/task';
import { tasksApi } from '../api/client';

interface TaskStore {
  tasksState: RequestState<Task[]>;
  loadTasks: (simulateError?: boolean) => Promise<void>;
  resetState: () => void;
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasksState: { status: 'idle' },

  loadTasks: async (simulateError = false) => {
    set({ tasksState: { status: 'loading' } });

    try {
      const tasks = await tasksApi.fetchTasks(simulateError);
      set({ tasksState: { status: 'success', data: tasks } });
    } catch (err) {
      let errorMessage = 'Неизвестная ошибка при загрузке данных';

      if (axios.isAxiosError(err)) {
        errorMessage = err.response?.data?.detail || err.message;
      } else if (err instanceof Error) {
        errorMessage = err.message;
      }

      set({ tasksState: { status: 'error', error: errorMessage } });
    }
  },

  resetState: () => set({ tasksState: { status: 'idle' } }),
}));