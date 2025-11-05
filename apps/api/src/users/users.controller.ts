import { Controller, Get, Put, Param, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('users')
@Controller('users')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  @ApiOperation({ summary: 'Get all users' })
  findAll(@Query('role') role?: string, @Query('skip') skip?: number, @Query('take') take?: number) {
    return this.usersService.findAll({ role, skip, take });
  }

  @Get('freelancers')
  @ApiOperation({ summary: 'Get freelancers with filters' })
  getFreelancers(
    @Query('skills') skills?: string,
    @Query('minRating') minRating?: number,
    @Query('skip') skip?: number,
    @Query('take') take?: number,
  ) {
    return this.usersService.getFreelancers({ skills, minRating, skip, take });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update user' })
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.usersService.update(id, dto);
  }
}
