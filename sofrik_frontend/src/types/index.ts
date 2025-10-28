export interface User {
  id: string;
  email: string;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

export enum ProjectStatus {
  ACTIVE = 'active',
  COMPLETED = 'completed',
}

export interface Project {
  _id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export enum TaskStatus {
  TODO = 'todo',
  IN_PROGRESS = 'in-progress',
  DONE = 'done',
}

export interface Task {
  _id: string;
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
  projectId: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}
