import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Project, ProjectStatus } from '../types';

interface ProjectCardProps {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onEdit, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-3">
        <h3 
          className="text-xl font-bold text-gray-800 cursor-pointer hover:text-blue-600"
          onClick={() => navigate(`/projects/${project._id}`)}
        >
          {project.title}
        </h3>
        <span
          className={`px-3 py-1 rounded-full text-sm ${
            project.status === ProjectStatus.ACTIVE
              ? 'bg-green-100 text-green-800'
              : 'bg-gray-100 text-gray-800'
          }`}
        >
          {project.status}
        </span>
      </div>
      <p className="text-gray-600 mb-4">{project.description}</p>
      <div className="flex gap-2">
        <button
          onClick={() => navigate(`/projects/${project._id}`)}
          className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          View Details
        </button>
        <button
          onClick={() => onEdit(project)}
          className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(project._id)}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
