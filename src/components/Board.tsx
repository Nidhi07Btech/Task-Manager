import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { Task, Status } from '../types/task';
import { Column } from './Column';

interface BoardProps {
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onTaskMove: (taskId: number, newStatus: Status) => void;
}

export const Board = ({ tasks, onTaskClick, onTaskMove }: BoardProps) => {
  const statuses: Status[] = ['To-Do', 'In-Progress', 'Completed'];

  const getTasksByStatus = (status: Status) => {
    return tasks.filter(task => task.status === status);
  };

  const handleDragEnd = (result: DropResult) => {
    const { destination, draggableId } = result;

    if (!destination) return;

    const taskId = parseInt(draggableId);
    const newStatus = destination.droppableId as Status;

    const task = tasks.find(t => t.id === taskId);
    if (task && task.status !== newStatus) {
      onTaskMove(taskId, newStatus);
    }
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {statuses.map(status => (
            <Column
              key={status}
              status={status}
              tasks={getTasksByStatus(status)}
              allTasks={tasks}
              onTaskClick={onTaskClick}
            />
          ))}
        </div>
      </div>
    </DragDropContext>
  );
};
