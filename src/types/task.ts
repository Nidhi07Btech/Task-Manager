export type Priority = 'Low' | 'Medium' | 'High';
export type Status = 'To-Do' | 'In-Progress' | 'Completed';

export interface Task {
  id: number;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  dueDate: string;
  createdAt: string;
}

export interface FilterState {
  priority: Priority | 'All';
  status: Status | 'All';
  dueDateRange: 'All' | 'Overdue' | 'Today' | 'This Week';
}

export type SortOption = 'newest' | 'oldest' | 'dueDate';
