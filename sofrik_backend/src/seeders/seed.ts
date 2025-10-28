import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { UsersService } from '../users/users.service';
import { Model } from 'mongoose';
import { Project, ProjectDocument, ProjectStatus } from '../projects/project.schema';
import { Task, TaskDocument, TaskStatus } from '../tasks/task.schema';
import { User, UserDocument } from '../users/user.schema';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const usersService = app.get(UsersService);
  const projectModel = app.get<Model<ProjectDocument>>('ProjectModel');
  const taskModel = app.get<Model<TaskDocument>>('TaskModel');
  const userModel = app.get<Model<UserDocument>>('UserModel');

  try {
    console.log('🌱 Starting database seeding...');

    // Clear existing data
    await taskModel.deleteMany({});
    await projectModel.deleteMany({});
    await userModel.deleteMany({ email: 'test@example.com' });

    // Create user
    console.log('Creating test user...');
    const user = await usersService.create('test@example.com', 'Test@123');
    console.log(`✓ User created: ${user.email}`);

    // Get user ID (cast to UserDocument to access _id)
    const userId = (user as any)._id;

    // Create projects
    console.log('Creating projects...');
    const project1 = await projectModel.create({
      title: 'E-commerce Platform',
      description: 'Build a modern e-commerce platform with React and NestJS',
      status: ProjectStatus.ACTIVE,
      userId: userId,
    });

    const project2 = await projectModel.create({
      title: 'Mobile App Development',
      description: 'Develop a cross-platform mobile application using React Native',
      status: ProjectStatus.ACTIVE,
      userId: userId,
    });

    console.log(`✓ Created ${2} projects`);

    // Create tasks for project 1
    console.log('Creating tasks...');
    const tasks1 = [
      {
        title: 'Setup Project Structure',
        description: 'Initialize the project with required dependencies and folder structure',
        status: TaskStatus.DONE,
        dueDate: new Date('2025-11-05'),
        projectId: project1._id,
        userId: userId,
      },
      {
        title: 'Design Database Schema',
        description: 'Create MongoDB schemas for products, users, and orders',
        status: TaskStatus.IN_PROGRESS,
        dueDate: new Date('2025-11-10'),
        projectId: project1._id,
        userId: userId,
      },
      {
        title: 'Implement Authentication',
        description: 'Build JWT-based authentication system',
        status: TaskStatus.TODO,
        dueDate: new Date('2025-11-15'),
        projectId: project1._id,
        userId: userId,
      },
    ];

    // Create tasks for project 2
    const tasks2 = [
      {
        title: 'Setup React Native Environment',
        description: 'Configure development environment for iOS and Android',
        status: TaskStatus.DONE,
        dueDate: new Date('2025-11-03'),
        projectId: project2._id,
        userId: userId,
      },
      {
        title: 'Create UI Components',
        description: 'Build reusable UI components for the mobile app',
        status: TaskStatus.IN_PROGRESS,
        dueDate: new Date('2025-11-12'),
        projectId: project2._id,
        userId: userId,
      },
      {
        title: 'Integrate Backend API',
        description: 'Connect mobile app with backend REST API',
        status: TaskStatus.TODO,
        dueDate: new Date('2025-11-20'),
        projectId: project2._id,
        userId: userId,
      },
    ];

    await taskModel.insertMany([...tasks1, ...tasks2]);
    console.log(`✓ Created ${tasks1.length + tasks2.length} tasks`);

    console.log('✅ Database seeding completed successfully!');
    console.log('\n📝 Test Credentials:');
    console.log('Email: test@example.com');
    console.log('Password: Test@123');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await app.close();
    process.exit(0);
  }
}

seed();
