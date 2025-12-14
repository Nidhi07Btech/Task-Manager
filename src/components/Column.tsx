import { Droppable } from '@hello-pangea/dnd';
import { Task, Status } from '../types/task';
import { TaskCard } from './TaskCard';
import { isDuplicate } from '../utils/taskHelpers';

interface ColumnProps {
  status: Status;
  tasks: Task[];
  allTasks: Task[];
  onTaskClick: (task: Task) => void;
}

const statusConfig = {
  'To-Do': {
    title: 'To-Do',
    color: 'bg-gray-100',
    borderColor: 'border-gray-300',
    textColor: 'text-gray-700',
  },
  'In-Progress': {
    title: 'In-Progress',
    color: 'bg-blue-100',
    borderColor: 'border-blue-300',
    textColor: 'text-blue-700',
  },
  'Completed': {
    title: 'Completed',
    color: 'bg-green-100',
    borderColor: 'border-green-300',
    textColor: 'text-green-700',
  },
};

export const Column = ({ status, tasks, allTasks, onTaskClick }: ColumnProps) => {
  const config = statusConfig[status];

  return (
    <div className="flex flex-col min-h-[500px] bg-gray-50 rounded-lg p-4">
      <div className={`${config.color} ${config.borderColor} border-2 rounded-lg px-4 py-3 mb-4`}>
        <h2 className={`font-bold text-lg ${config.textColor}`}>
          {config.title}
          <span className="ml-2 text-sm font-normal">({tasks.length})</span>
        </h2>
      </div>

      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 transition-colors rounded-lg ${
              snapshot.isDraggingOver ? 'bg-blue-50 border-2 border-dashed border-blue-300' : ''
            }`}
          >
            {tasks.length === 0 ? (
              <div className="flex items-center justify-center h-32 text-gray-400 text-sm">
                No tasks yet
              </div>
            ) : (
              tasks.map((task, index) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  index={index}
                  isDuplicate={isDuplicate(allTasks, task.title, task.status, task.id)}
                  onClick={() => onTaskClick(task)}
                />
              ))
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};
