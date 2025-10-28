import React from 'react';
import { Task, TaskStatus } from '../types';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete }) => {
  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case TaskStatus.TODO:
        return 'bg-gray-100 text-gray-800';
      case TaskStatus.IN_PROGRESS:
        return 'bg-yellow-100 text-yellow-800';
      case TaskStatus.DONE:
        return 'bg-green-100 text-green-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-3">
        <h4 className="text-lg font-semibold text-gray-800">{task.title}</h4>
        <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(task.status)}`}>
          {task.status.replace('-', ' ')}
        </span>
      </div>
      <p className="text-gray-600 mb-3">{task.description}</p>
      <p className="text-sm text-gray-500 mb-4">
        Due: {new Date(task.dueDate).toLocaleDateString()}
      </p>
      <div className="flex gap-2">
        <button
          onClick={() => onEdit(task)}
          className="flex-1 bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="flex-1 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
