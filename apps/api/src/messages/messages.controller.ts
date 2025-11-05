import { Controller, Get, Post, Param, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { MessagesService } from './messages.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('messages')
@Controller('messages')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class MessagesController {
  constructor(private messagesService: MessagesService) {}

  @Post()
  create(@CurrentUser() user: any, @Body() dto: any) {
    return this.messagesService.create(user.id, dto);
  }

  @Get('project/:projectId')
  findByProject(
    @Param('projectId') projectId: string,
    @Query('skip') skip?: number,
    @Query('take') take?: number,
  ) {
    return this.messagesService.findByProject(projectId, skip, take);
  }

  @Post('mark-read')
  markAsRead(@Body('messageIds') messageIds: string[]) {
    return this.messagesService.markAsRead(messageIds);
  }
}
