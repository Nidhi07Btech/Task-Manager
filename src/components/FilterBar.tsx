import { Filter, ArrowUpDown } from 'lucide-react';
import { FilterState, SortOption, Priority, Status } from '../types/task';

interface FilterBarProps {
  filters: FilterState;
  sortBy: SortOption;
  onFilterChange: (filters: FilterState) => void;
  onSortChange: (sort: SortOption) => void;
}

export const FilterBar = ({ filters, sortBy, onFilterChange, onSortChange }: FilterBarProps) => {
  return (
    <div className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center gap-2 flex-1">
            <Filter size={18} className="text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filters:</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-[3]">
            <select
              value={filters.priority}
              onChange={(e) => onFilterChange({ ...filters, priority: e.target.value as Priority | 'All' })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="All">All Priorities</option>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>

            <select
              value={filters.status}
              onChange={(e) => onFilterChange({ ...filters, status: e.target.value as Status | 'All' })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="All">All Statuses</option>
              <option value="To-Do">To-Do</option>
              <option value="In-Progress">In-Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <select
              value={filters.dueDateRange}
              onChange={(e) => onFilterChange({ ...filters, dueDateRange: e.target.value as FilterState['dueDateRange'] })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="All">All Due Dates</option>
              <option value="Overdue">Overdue</option>
              <option value="Today">Due Today</option>
              <option value="This Week">Due This Week</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <ArrowUpDown size={18} className="text-gray-500" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="dueDate">Closest Due Date</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
