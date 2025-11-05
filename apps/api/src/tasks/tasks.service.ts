import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  async create(projectId: string, dto: any) {
    return this.prisma.task.create({
      data: { ...dto, projectId },
      include: { assignee: true },
    });
  }

  async findByProject(projectId: string) {
    return this.prisma.task.findMany({
      where: { projectId },
      include: { assignee: true },
      orderBy: { order: 'asc' },
    });
  }

  async update(id: string, dto: any) {
    return this.prisma.task.update({
      where: { id },
      data: dto,
    });
  }

  async delete(id: string) {
    await this.prisma.task.delete({ where: { id } });
    return { message: 'Task deleted' };
  }
}
