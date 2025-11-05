import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Briefcase, MessageSquare, DollarSign, BarChart } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Briefcase className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">AFP</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/freelancers">
              <Button variant="ghost">Find Freelancers</Button>
            </Link>
            <Link href="/projects">
              <Button variant="ghost">Browse Projects</Button>
            </Link>
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/register">
              <Button>Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-1 flex-col items-center justify-center bg-gradient-to-b from-background to-secondary px-4 py-20 text-center">
        <h1 className="mb-6 text-5xl font-bold tracking-tight lg:text-7xl">
          Advanced Freelance
          <br />
          <span className="text-primary">Portal</span>
        </h1>
        <p className="mb-8 max-w-2xl text-xl text-muted-foreground">
          Connect with top talent or find your next opportunity.
          Manage projects, communicate seamlessly, and process payments securely.
        </p>
        <div className="flex gap-4">
          <Link href="/register?role=client">
            <Button size="lg" className="gap-2">
              Hire Freelancers <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/register?role=freelancer">
            <Button size="lg" variant="outline">
              Find Work
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="mb-12 text-center text-3xl font-bold">Everything You Need</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <FeatureCard
            icon={<Briefcase className="h-10 w-10 text-primary" />}
            title="Project Management"
            description="Track tasks, milestones, and deadlines with our intuitive Kanban board."
          />
          <FeatureCard
            icon={<MessageSquare className="h-10 w-10 text-primary" />}
            title="Real-time Messaging"
            description="Communicate instantly with clients and freelancers using our built-in chat."
          />
          <FeatureCard
            icon={<DollarSign className="h-10 w-10 text-primary" />}
            title="Secure Payments"
            description="Process payments safely with Stripe integration and escrow protection."
          />
          <FeatureCard
            icon={<BarChart className="h-10 w-10 text-primary" />}
            title="Analytics Dashboard"
            description="Track your earnings, projects, and performance with detailed insights."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-secondary">
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-sm text-muted-foreground">
            © 2024 Advanced Freelance Portal. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-lg border bg-card p-6 text-center transition-shadow hover:shadow-lg">
      <div className="mb-4">{icon}</div>
      <h3 className="mb-2 text-xl font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
