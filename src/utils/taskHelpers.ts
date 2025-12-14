import { Task, Status } from '../types/task';

export const getDuplicateCount = (tasks: Task[], title: string, status: Status): number => {
  return tasks.filter(task => task.title === title && task.status === status).length;
};

export const isDuplicate = (tasks: Task[], title: string, status: Status, currentTaskId?: number): boolean => {
  const duplicates = tasks.filter(
    task => task.title === title && task.status === status && task.id !== currentTaskId
  );
  return duplicates.length > 0;
};

export const generateUniqueId = (tasks: Task[]): number => {
  if (tasks.length === 0) return 1;
  return Math.max(...tasks.map(t => t.id)) + 1;
};

export const saveToLocalStorage = (tasks: Task[]): void => {
  localStorage.setItem('taskManagerTasks', JSON.stringify(tasks));
};

export const loadFromLocalStorage = (): Task[] | null => {
  const stored = localStorage.getItem('taskManagerTasks');
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
};
