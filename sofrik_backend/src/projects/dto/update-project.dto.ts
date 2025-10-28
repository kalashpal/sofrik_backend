import { IsString, IsEnum, IsOptional } from 'class-validator';
import { ProjectStatus } from '../project.schema';

export class UpdateProjectDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(ProjectStatus)
  @IsOptional()
  status?: ProjectStatus;
}
