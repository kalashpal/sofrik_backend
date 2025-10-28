import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Task, TaskDocument, TaskStatus } from './task.schema';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<TaskDocument>,
  ) {}

  async create(createTaskDto: CreateTaskDto, userId: string): Promise<Task> {
    const task = new this.taskModel({
      ...createTaskDto,
      userId: new Types.ObjectId(userId),
      projectId: new Types.ObjectId(createTaskDto.projectId),
    });
    return task.save();
  }

  async findAllByProject(
    projectId: string,
    userId: string,
    status?: TaskStatus,
  ): Promise<Task[]> {
    const query: any = { 
      projectId: new Types.ObjectId(projectId), 
      userId: new Types.ObjectId(userId) 
    };
    
    if (status) {
      query.status = status;
    }

    return this.taskModel.find(query).sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string, userId: string): Promise<Task> {
    const task = await this.taskModel
      .findOne({ 
        _id: new Types.ObjectId(id), 
        userId: new Types.ObjectId(userId) 
      })
      .exec();
    
    if (!task) {
      throw new NotFoundException('Task not found');
    }
    return task;
  }

  async update(
    id: string,
    userId: string,
    updateTaskDto: UpdateTaskDto,
  ): Promise<Task> {
    const task = await this.taskModel
      .findOneAndUpdate(
        { 
          _id: new Types.ObjectId(id), 
          userId: new Types.ObjectId(userId) 
        }, 
        updateTaskDto, 
        { new: true }
      )
      .exec();
    
    if (!task) {
      throw new NotFoundException('Task not found');
    }
    return task;
  }

  async remove(id: string, userId: string): Promise<void> {
    const result = await this.taskModel
      .deleteOne({ 
        _id: new Types.ObjectId(id), 
        userId: new Types.ObjectId(userId) 
      })
      .exec();
    
    if (result.deletedCount === 0) {
      throw new NotFoundException('Task not found');
    }
  }
}
