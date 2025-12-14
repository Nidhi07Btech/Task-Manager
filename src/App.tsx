import { useState } from 'react';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { Board } from './components/Board';
import { TaskModal } from './components/TaskModal';
import { useTasks } from './hooks/useTasks';
import { Task, Status } from './types/task';

function App() {
  const {
    addTask,
    updateTask,
    deleteTask,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    getFilteredAndSortedTasks,
  } = useTasks();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleAddTask = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleTaskClick = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleTaskMove = (taskId: number, newStatus: Status) => {
    updateTask(taskId, { status: newStatus });
  };

  const filteredTasks = getFilteredAndSortedTasks();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header onAddTask={handleAddTask} />
      <FilterBar
        filters={filters}
        sortBy={sortBy}
        onFilterChange={setFilters}
        onSortChange={setSortBy}
      />
      <Board tasks={filteredTasks} onTaskClick={handleTaskClick} onTaskMove={handleTaskMove} />
      <TaskModal
        isOpen={isModalOpen}
        task={editingTask}
        onClose={() => setIsModalOpen(false)}
        onSave={addTask}
        onUpdate={updateTask}
        onDelete={deleteTask}
      />
    </div>
  );
}

export default App;
