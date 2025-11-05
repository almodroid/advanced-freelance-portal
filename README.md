# Advanced Freelance Portal (AFP)

A comprehensive, modern SaaS platform connecting freelancers with clients. Built with cutting-edge technologies and best practices.

![AFP Banner](https://via.placeholder.com/1200x300/2563eb/ffffff?text=Advanced+Freelance+Portal)

## Features

### Core Features
- **User Management**: Robust authentication with JWT, OAuth (Google, GitHub)
- **Project Management**: Create, track, and manage projects with Kanban boards
- **Task Management**: Organize work with tasks, milestones, and deadlines
- **Real-time Messaging**: WebSocket-powered instant communication
- **Secure Payments**: Stripe integration for safe payment processing
- **Reviews & Ratings**: Build trust with transparent feedback systems
- **Analytics Dashboard**: Comprehensive insights and metrics
- **Multi-language Support**: i18next integration (8 languages)
- **Dark Mode**: Seamless theme switching
- **File Upload**: Secure file handling and storage

### Platform Support
- **Web Application**: Responsive Next.js 14 app
- **Desktop Application**: Cross-platform Electron app (Windows, macOS, Linux)
- **Mobile Applications**: React Native with Expo (iOS & Android)

## Tech Stack

### Backend
- **Framework**: NestJS (Node.js/TypeScript)
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT, Passport.js, OAuth 2.0
- **Real-time**: Socket.io
- **Payments**: Stripe
- **Email**: Nodemailer
- **Caching**: Redis
- **API Documentation**: Swagger/OpenAPI

### Frontend (Web)
- **Framework**: Next.js 14 (App Router)
- **UI Library**: shadcn/ui + Radix UI
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod
- **Charts**: Recharts
- **Internationalization**: next-i18next

### Mobile
- **Framework**: React Native with Expo
- **Navigation**: Expo Router
- **State Management**: Zustand

### Desktop
- **Framework**: Electron
- **Web Integration**: Loads Next.js web app

### DevOps
- **Monorepo**: Turborepo
- **Package Manager**: pnpm
- **Containerization**: Docker & Docker Compose
- **CI/CD**: Ready for GitHub Actions

## Project Structure

```
advanced-freelance-portal/
├── apps/
│   ├── api/              # NestJS Backend API
│   │   ├── src/
│   │   │   ├── auth/     # Authentication module
│   │   │   ├── users/    # User management
│   │   │   ├── projects/ # Project management
│   │   │   ├── tasks/    # Task management
│   │   │   ├── messages/ # Real-time messaging
│   │   │   ├── payments/ # Stripe integration
│   │   │   ├── reviews/  # Review system
│   │   │   └── ...
│   │   └── prisma/
│   │       └── schema.prisma
│   │
│   ├── web/              # Next.js Web Application
│   │   ├── src/
│   │   │   ├── app/      # App Router pages
│   │   │   ├── components/ # React components
│   │   │   ├── lib/      # Utilities
│   │   │   └── hooks/    # Custom hooks
│   │   └── public/
│   │
│   ├── mobile/           # React Native Mobile App
│   │   ├── app/          # Expo Router
│   │   └── assets/
│   │
│   └── desktop/          # Electron Desktop App
│       ├── main.js
│       └── preload.js
│
├── packages/             # Shared packages (optional)
├── docker-compose.yml    # Docker services
└── turbo.json           # Turborepo config
```

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm 8+
- PostgreSQL 16+
- Redis 7+
- Docker & Docker Compose (optional)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/almodroid/advanced-freelance-portal.git
cd advanced-freelance-portal
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Start infrastructure services**
```bash
docker-compose up -d
```

This starts PostgreSQL, Redis, and MailHog for local development.

4. **Configure environment variables**

**Backend (apps/api/.env)**
```bash
cp apps/api/.env.example apps/api/.env
# Edit apps/api/.env with your configuration
```

**Frontend (apps/web/.env.local)**
```bash
cp apps/web/.env.local.example apps/web/.env.local
# Edit apps/web/.env.local with your configuration
```

5. **Run database migrations**
```bash
cd apps/api
pnpm prisma:migrate
pnpm prisma:generate
```

6. **Start development servers**
```bash
# From root directory
pnpm dev

# Or individually:
# Backend API
cd apps/api && pnpm dev

# Web App
cd apps/web && pnpm dev

# Mobile App
cd apps/mobile && pnpm dev

# Desktop App
cd apps/desktop && pnpm dev
```

### Accessing the Applications

- **Web App**: http://localhost:3000
- **API**: http://localhost:3001
- **API Docs**: http://localhost:3001/api/docs
- **MailHog**: http://localhost:8025
- **Prisma Studio**: `cd apps/api && pnpm prisma:studio`

## Development

### Database Management

```bash
# Create a migration
cd apps/api
pnpm prisma migrate dev --name migration_name

# Generate Prisma Client
pnpm prisma:generate

# Open Prisma Studio
pnpm prisma:studio

# Seed database
pnpm prisma:seed
```

### Building for Production

```bash
# Build all apps
pnpm build

# Build specific app
cd apps/api && pnpm build
cd apps/web && pnpm build
```

### Running Tests

```bash
# Run all tests
pnpm test

# Run specific tests
cd apps/api && pnpm test
cd apps/web && pnpm test
```

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy

```bash
# Docker deployment
docker-compose -f docker-compose.prod.yml up -d

# Or use platform-specific guides in DEPLOYMENT.md
```

## API Documentation

Once the API is running, access the Swagger documentation at:
- Local: http://localhost:3001/api/docs
- Production: https://api.yourdomain.com/api/docs

## Features Roadmap

- [x] User authentication (JWT, OAuth)
- [x] Project management
- [x] Task management
- [x] Real-time messaging
- [x] Payment integration
- [x] Review system
- [x] Analytics dashboard
- [x] Dark mode
- [x] Multi-language support
- [x] Desktop app
- [x] Mobile apps
- [ ] Video calls integration
- [ ] AI-powered matching
- [ ] Advanced analytics
- [ ] Mobile app push notifications
- [ ] Email notifications
- [ ] Advanced search & filters

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Security

For security concerns, please email security@afp.com

## License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## Support

- Documentation: https://docs.afp.com
- Community: https://community.afp.com
- Email: support@afp.com

## Acknowledgments

- Built with [NestJS](https://nestjs.com/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Powered by [Next.js](https://nextjs.org/)

---

Made with ❤️ by the AFP Team
