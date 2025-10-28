import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Project, ProjectDocument } from './project.schema';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectModel(Project.name) private projectModel: Model<ProjectDocument>,
  ) {}

  async create(
    createProjectDto: CreateProjectDto,
    userId: string,
  ): Promise<Project> {
    const project = new this.projectModel({
      ...createProjectDto,
      userId: new Types.ObjectId(userId), // Convert to ObjectId
    });
    return project.save();
  }

  async findAllByUser(
    userId: string,
    page = 1,
    limit = 10,
    search?: string,
  ): Promise<{ projects: Project[]; total: number; page: number; totalPages: number }> {
    // Convert string userId to ObjectId for MongoDB query
    const query: any = { userId: new Types.ObjectId(userId) };
    
    console.log('Query filter:', query); // Debug log
    console.log('UserId as string:', userId); // Debug log
    console.log('UserId as ObjectId:', new Types.ObjectId(userId)); // Debug log
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const total = await this.projectModel.countDocuments(query);
    console.log('Total projects found:', total); // Debug log
    
    const projects = await this.projectModel
      .find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();

    console.log('Projects returned:', projects.length); // Debug log

    return {
      projects,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string, userId: string): Promise<Project> {
    const project = await this.projectModel
      .findOne({ 
        _id: new Types.ObjectId(id), 
        userId: new Types.ObjectId(userId) 
      })
      .exec();
    
    if (!project) {
      throw new NotFoundException('Project not found');
    }
    return project;
  }

  async update(
    id: string,
    userId: string,
    updateProjectDto: UpdateProjectDto,
  ): Promise<Project> {
    const project = await this.projectModel
      .findOneAndUpdate(
        { 
          _id: new Types.ObjectId(id), 
          userId: new Types.ObjectId(userId) 
        }, 
        updateProjectDto, 
        { new: true }
      )
      .exec();
    
    if (!project) {
      throw new NotFoundException('Project not found');
    }
    return project;
  }

  async remove(id: string, userId: string): Promise<void> {
    const result = await this.projectModel
      .deleteOne({ 
        _id: new Types.ObjectId(id), 
        userId: new Types.ObjectId(userId) 
      })
      .exec();
    
    if (result.deletedCount === 0) {
      throw new NotFoundException('Project not found');
    }
  }
}
