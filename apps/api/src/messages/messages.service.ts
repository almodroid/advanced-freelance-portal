import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MessagesService {
  constructor(private prisma: PrismaService) {}

  async create(senderId: string, dto: any) {
    return this.prisma.message.create({
      data: { ...dto, senderId },
      include: {
        sender: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
    });
  }

  async findByProject(projectId: string, skip = 0, take = 50) {
    return this.prisma.message.findMany({
      where: { projectId },
      skip,
      take,
      include: {
        sender: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  async markAsRead(messageIds: string[]) {
    await this.prisma.message.updateMany({
      where: { id: { in: messageIds } },
      data: { isRead: true },
    });
    return { message: 'Messages marked as read' };
  }
}
