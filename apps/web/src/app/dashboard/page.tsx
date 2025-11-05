'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, DollarSign, Star, TrendingUp } from 'lucide-react';
import api from '@/lib/api';

export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/analytics/dashboard');
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's your overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Active Projects"
          value={stats?.activeProjects || 0}
          icon={<Briefcase className="h-4 w-4 text-primary" />}
          trend="+12%"
        />
        <StatsCard
          title="Total Earnings"
          value={`$${stats?.totalEarnings?.toFixed(2) || '0.00'}`}
          icon={<DollarSign className="h-4 w-4 text-primary" />}
          trend="+8%"
        />
        <StatsCard
          title="Completed Projects"
          value={stats?.completedProjects || 0}
          icon={<Star className="h-4 w-4 text-primary" />}
          trend="+5%"
        />
        <StatsCard
          title="Rating"
          value={stats?.rating?.toFixed(1) || '0.0'}
          icon={<TrendingUp className="h-4 w-4 text-primary" />}
          trend="★"
        />
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <ActivityItem
              title="New project assigned"
              description="Website Redesign Project"
              time="2 hours ago"
            />
            <ActivityItem
              title="Payment received"
              description="$1,500 from Client A"
              time="5 hours ago"
            />
            <ActivityItem
              title="Project completed"
              description="Mobile App Development"
              time="1 day ago"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatsCard({
  title,
  value,
  icon,
  trend,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend: string;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{trend} from last month</p>
      </CardContent>
    </Card>
  );
}

function ActivityItem({
  title,
  description,
  time,
}: {
  title: string;
  description: string;
  time: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="h-2 w-2 rounded-full bg-primary mt-2" />
      <div className="flex-1">
        <p className="text-sm font-medium">{title}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <span className="text-xs text-muted-foreground">{time}</span>
    </div>
  );
}
