import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateUserDto } from './dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: { role?: string; skip?: number; take?: number }) {
    const { role, skip = 0, take = 20 } = query;

    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        where: role ? { role: role as any } : {},
        skip,
        take,
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          username: true,
          avatar: true,
          bio: true,
          role: true,
          status: true,
          skills: true,
          hourlyRate: true,
          rating: true,
          completedProjects: true,
          location: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.user.count({ where: role ? { role: role as any } : {} }),
    ]);

    return {
      users,
      total,
      page: Math.floor(skip / take) + 1,
      totalPages: Math.ceil(total / take),
    };
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        username: true,
        avatar: true,
        bio: true,
        role: true,
        status: true,
        skills: true,
        hourlyRate: true,
        availability: true,
        portfolio: true,
        rating: true,
        totalEarnings: true,
        completedProjects: true,
        phoneNumber: true,
        location: true,
        timezone: true,
        language: true,
        companyName: true,
        companyWebsite: true,
        createdAt: true,
        _count: {
          select: {
            ownedProjects: true,
            assignedProjects: true,
            reviews: true,
            receivedReviews: true,
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async update(id: string, dto: UpdateUserDto) {
    const user = await this.prisma.user.update({
      where: { id },
      data: dto,
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        username: true,
        avatar: true,
        bio: true,
        role: true,
        skills: true,
        hourlyRate: true,
        location: true,
      },
    });

    return user;
  }

  async getFreelancers(query: { skills?: string; minRating?: number; skip?: number; take?: number }) {
    const { skills, minRating, skip = 0, take = 20 } = query;

    const where: any = { role: 'FREELANCER', status: 'ACTIVE' };

    if (skills) {
      where.skills = { hasSome: skills.split(',') };
    }

    if (minRating) {
      where.rating = { gte: minRating };
    }

    const [freelancers, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        skip,
        take,
        select: {
          id: true,
          firstName: true,
          lastName: true,
          username: true,
          avatar: true,
          bio: true,
          skills: true,
          hourlyRate: true,
          rating: true,
          completedProjects: true,
          location: true,
        },
        orderBy: { rating: 'desc' },
      }),
      this.prisma.user.count({ where }),
    ]);

    return { freelancers, total };
  }
}
