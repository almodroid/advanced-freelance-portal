import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectDto, UpdateProjectDto } from './dto';

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateProjectDto) {
    return this.prisma.project.create({
      data: {
        ...dto,
        ownerId: userId,
      },
      include: {
        owner: {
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

  async findAll(query: {
    status?: string;
    category?: string;
    ownerId?: string;
    freelancerId?: string;
    skip?: number;
    take?: number;
  }) {
    const { status, category, ownerId, freelancerId, skip = 0, take = 20 } = query;

    const where: any = {};

    if (status) where.status = status;
    if (category) where.category = category;
    if (ownerId) where.ownerId = ownerId;
    if (freelancerId) where.freelancerId = freelancerId;

    const [projects, total] = await Promise.all([
      this.prisma.project.findMany({
        where,
        skip,
        take,
        include: {
          owner: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              avatar: true,
            },
          },
          freelancer: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              avatar: true,
              rating: true,
            },
          },
          _count: {
            select: {
              proposals: true,
              tasks: true,
              messages: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.project.count({ where }),
    ]);

    return {
      projects,
      total,
      page: Math.floor(skip / take) + 1,
      totalPages: Math.ceil(total / take),
    };
  }

  async findOne(id: string) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: {
        owner: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            avatar: true,
            companyName: true,
          },
        },
        freelancer: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
            skills: true,
            rating: true,
            hourlyRate: true,
          },
        },
        tasks: {
          orderBy: { order: 'asc' },
        },
        milestones: {
          orderBy: { dueDate: 'asc' },
        },
        _count: {
          select: {
            proposals: true,
            messages: true,
            payments: true,
          },
        },
      },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  async update(id: string, userId: string, dto: UpdateProjectDto) {
    const project = await this.prisma.project.findUnique({
      where: { id },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    if (project.ownerId !== userId) {
      throw new ForbiddenException('You are not authorized to update this project');
    }

    return this.prisma.project.update({
      where: { id },
      data: dto,
    });
  }

  async delete(id: string, userId: string) {
    const project = await this.prisma.project.findUnique({
      where: { id },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    if (project.ownerId !== userId) {
      throw new ForbiddenException('You are not authorized to delete this project');
    }

    await this.prisma.project.delete({
      where: { id },
    });

    return { message: 'Project deleted successfully' };
  }

  async assignFreelancer(projectId: string, freelancerId: string, ownerId: string) {
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    if (project.ownerId !== ownerId) {
      throw new ForbiddenException('You are not authorized to assign freelancers to this project');
    }

    return this.prisma.project.update({
      where: { id: projectId },
      data: {
        freelancerId,
        status: 'IN_PROGRESS',
        startedAt: new Date(),
      },
    });
  }
}
