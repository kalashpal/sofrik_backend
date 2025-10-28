import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  Query,
} from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('projects')
@UseGuards(JwtAuthGuard)
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post()
  create(@Body() createProjectDto: CreateProjectDto, @Request() req) {
    return this.projectsService.create(createProjectDto, req.user.userId);
  }

  @Get()
  findAll(
    @Request() req,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('search') search?: string,
  ) {
    console.log('User from JWT:', req.user); // Debug log
    console.log('Searching projects for userId:', req.user.userId); // Debug log
    
    return this.projectsService.findAllByUser(
      req.user.userId,
      page,
      limit,
      search,
    );
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Request() req) {
    return this.projectsService.findOne(id, req.user.userId);
  }
@Patch(':id')
update(
  @Param('id') id: string,
  @Body() updateProjectDto: UpdateProjectDto,
  @Request() req,
) {
  console.log('Update request received'); // Debug log
  console.log('Project ID:', id); // Debug log
  console.log('Update data:', updateProjectDto); // Debug log
  console.log('User ID:', req.user.userId); // Debug log
  
  return this.projectsService.update(id, req.user.userId, updateProjectDto);
}


  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    return this.projectsService.remove(id, req.user.userId);
  }
}
