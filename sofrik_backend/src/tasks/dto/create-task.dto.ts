import { IsString, IsEnum, IsOptional, IsDateString, IsMongoId } from 'class-validator';
import { TaskStatus } from '../task.schema';

export class CreateTaskDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsEnum(TaskStatus)
  @IsOptional()
  status?: TaskStatus;

  @IsDateString()
  dueDate: string;

  @IsMongoId()
  projectId: string;
}
