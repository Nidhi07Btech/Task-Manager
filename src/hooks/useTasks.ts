import { useState, useEffect } from 'react';
import { Task, FilterState, SortOption } from '../types/task';
import { saveToLocalStorage, loadFromLocalStorage } from '../utils/taskHelpers';
import { isOverdue, isDueToday, isDueThisWeek } from '../utils/dateHelpers';
import initialTasks from '../data/tasks.json';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filters, setFilters] = useState<FilterState>({
    priority: 'All',
    status: 'All',
    dueDateRange: 'All',
  });
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  useEffect(() => {
    const stored = loadFromLocalStorage();
    if (stored) {
      setTasks(stored);
    } else {
      setTasks(initialTasks as Task[]);
      saveToLocalStorage(initialTasks as Task[]);
    }
  }, []);

  useEffect(() => {
    if (tasks.length > 0) {
      saveToLocalStorage(tasks);
    }
  }, [tasks]);

  const addTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: Math.max(0, ...tasks.map(t => t.id)) + 1,
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [...prev, newTask]);
  };

  const updateTask = (id: number, updates: Partial<Task>) => {
    setTasks(prev => prev.map(task => (task.id === id ? { ...task, ...updates } : task)));
  };

  const deleteTask = (id: number) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const getFilteredAndSortedTasks = (): Task[] => {
    let filtered = [...tasks];

    if (filters.priority !== 'All') {
      filtered = filtered.filter(task => task.priority === filters.priority);
    }

    if (filters.status !== 'All') {
      filtered = filtered.filter(task => task.status === filters.status);
    }

    if (filters.dueDateRange !== 'All') {
      filtered = filtered.filter(task => {
        switch (filters.dueDateRange) {
          case 'Overdue':
            return isOverdue(task.dueDate);
          case 'Today':
            return isDueToday(task.dueDate);
          case 'This Week':
            return isDueThisWeek(task.dueDate);
          default:
            return true;
        }
      });
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'dueDate':
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        default:
          return 0;
      }
    });

    return filtered;
  };

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    getFilteredAndSortedTasks,
  };
};
