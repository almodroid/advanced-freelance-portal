import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getDashboardStats(userId: string, userRole: string) {
    if (userRole === 'FREELANCER') {
      return this.getFreelancerStats(userId);
    } else if (userRole === 'CLIENT') {
      return this.getClientStats(userId);
    }
    return this.getAdminStats();
  }

  private async getFreelancerStats(userId: string) {
    const [user, activeProjects, completedProjects, totalEarnings, recentPayments] =
      await Promise.all([
        this.prisma.user.findUnique({
          where: { id: userId },
          select: { rating: true, completedProjects: true, totalEarnings: true },
        }),
        this.prisma.project.count({
          where: { freelancerId: userId, status: 'IN_PROGRESS' },
        }),
        this.prisma.project.count({
          where: { freelancerId: userId, status: 'COMPLETED' },
        }),
        this.prisma.payment.aggregate({
          where: { userId, status: 'COMPLETED' },
          _sum: { amount: true },
        }),
        this.prisma.payment.findMany({
          where: { userId, status: 'COMPLETED' },
          take: 5,
          orderBy: { paidAt: 'desc' },
          include: { project: { select: { title: true } } },
        }),
      ]);

    return {
      rating: user?.rating || 0,
      completedProjects: user?.completedProjects || 0,
      activeProjects,
      totalEarnings: totalEarnings._sum.amount || 0,
      recentPayments,
    };
  }

  private async getClientStats(userId: string) {
    const [activeProjects, completedProjects, totalSpent, openProposals] = await Promise.all([
      this.prisma.project.count({
        where: { ownerId: userId, status: 'IN_PROGRESS' },
      }),
      this.prisma.project.count({
        where: { ownerId: userId, status: 'COMPLETED' },
      }),
      this.prisma.payment.aggregate({
        where: { userId, status: 'COMPLETED' },
        _sum: { amount: true },
      }),
      this.prisma.proposal.count({
        where: { project: { ownerId: userId }, status: 'PENDING' },
      }),
    ]);

    return {
      activeProjects,
      completedProjects,
      totalSpent: totalSpent._sum.amount || 0,
      openProposals,
    };
  }

  private async getAdminStats() {
    const [totalUsers, totalProjects, totalRevenue, activeProjects] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.project.count(),
      this.prisma.payment.aggregate({
        where: { status: 'COMPLETED' },
        _sum: { amount: true },
      }),
      this.prisma.project.count({ where: { status: 'IN_PROGRESS' } }),
    ]);

    return {
      totalUsers,
      totalProjects,
      totalRevenue: totalRevenue._sum.amount || 0,
      activeProjects,
    };
  }
}
