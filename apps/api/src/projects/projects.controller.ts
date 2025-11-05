import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ProjectsService } from './projects.service';
import { CreateProjectDto, UpdateProjectDto, AssignFreelancerDto } from './dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('projects')
@Controller('projects')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ProjectsController {
  constructor(private projectsService: ProjectsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new project' })
  create(@CurrentUser() user: any, @Body() dto: CreateProjectDto) {
    return this.projectsService.create(user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all projects with filters' })
  findAll(
    @Query('status') status?: string,
    @Query('category') category?: string,
    @Query('ownerId') ownerId?: string,
    @Query('freelancerId') freelancerId?: string,
    @Query('skip') skip?: number,
    @Query('take') take?: number,
  ) {
    return this.projectsService.findAll({ status, category, ownerId, freelancerId, skip, take });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get project by ID' })
  findOne(@Param('id') id: string) {
    return this.projectsService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update project' })
  update(@Param('id') id: string, @CurrentUser() user: any, @Body() dto: UpdateProjectDto) {
    return this.projectsService.update(id, user.id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete project' })
  delete(@Param('id') id: string, @CurrentUser() user: any) {
    return this.projectsService.delete(id, user.id);
  }

  @Post(':id/assign')
  @ApiOperation({ summary: 'Assign freelancer to project' })
  assignFreelancer(
    @Param('id') id: string,
    @CurrentUser() user: any,
    @Body() dto: AssignFreelancerDto,
  ) {
    return this.projectsService.assignFreelancer(id, dto.freelancerId, user.id);
  }
}
