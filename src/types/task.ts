export interface TaskDto {
  id: number;
  title: string;
  is_completed: boolean;
  priority: 'low' | 'medium' | 'high';
}

export interface Task {
  id: number;
  title: string;
  isCompleted: boolean;
  priority: 'low' | 'medium' | 'high';
}

export type RequestState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'success'; data: T };