import { IsString, IsEnum, IsOptional } from 'class-validator';
import { ProjectStatus } from '../project.schema';

export class CreateProjectDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsEnum(ProjectStatus)
  @IsOptional()
  status?: ProjectStatus;
}
