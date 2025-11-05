import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProposalsService {
  constructor(private prisma: PrismaService) {}

  async create(freelancerId: string, dto: any) {
    return this.prisma.proposal.create({
      data: { ...dto, freelancerId },
      include: {
        freelancer: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
            skills: true,
            rating: true,
          },
        },
      },
    });
  }

  async findByProject(projectId: string) {
    return this.prisma.proposal.findMany({
      where: { projectId },
      include: {
        freelancer: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
            skills: true,
            rating: true,
            completedProjects: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(id: string, status: string) {
    return this.prisma.proposal.update({
      where: { id },
      data: { status: status as any },
    });
  }
}
