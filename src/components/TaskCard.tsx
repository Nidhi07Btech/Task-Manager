import { Calendar, AlertCircle, Copy } from 'lucide-react';
import { Draggable } from '@hello-pangea/dnd';
import { Task } from '../types/task';
import { formatDate, isOverdue } from '../utils/dateHelpers';

interface TaskCardProps {
  task: Task;
  index: number;
  isDuplicate: boolean;
  onClick: () => void;
}

export const TaskCard = ({ task, index, isDuplicate, onClick }: TaskCardProps) => {
  const priorityColors = {
    High: 'bg-red-100 text-red-800 border-red-200',
    Medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    Low: 'bg-green-100 text-green-800 border-green-200',
  };

  const dueDateOverdue = isOverdue(task.dueDate);

  return (
    <Draggable draggableId={task.id.toString()} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={onClick}
          className={`bg-white rounded-lg border-2 p-4 mb-3 cursor-pointer transition-all hover:shadow-md ${
            snapshot.isDragging ? 'shadow-xl rotate-2 border-blue-400' : 'border-gray-200'
          }`}
        >
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-gray-900 flex-1 pr-2">{task.title}</h3>
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium border ${priorityColors[task.priority]}`}
            >
              {task.priority}
            </span>
          </div>

          {task.description && (
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">{task.description}</p>
          )}

          {/* <div className="flex items-center justify-between gap-2">
            <div className={`flex items-center gap-1 text-sm ${dueDateOverdue ? 'text-red-600' : 'text-gray-600'}`}>
              <Calendar size={14} />
              <span className="text-xs">{formatDate(task.dueDate)}</span>
            </div>

            {dueDateOverdue && (
              <div className="flex items-center gap-1 text-red-600">
                <AlertCircle size={14} />
              </div>
            )}
          </div> */}

          {isDuplicate && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <div className="flex items-center gap-1 text-orange-600 text-xs font-medium">
                <Copy size={12} />
                <span>Duplicate Task</span>
              </div>
            </div>
          )}
        </div>
      )}
    </Draggable>
  );
};
