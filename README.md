# Advanced Freelance Portal (AFP)

Advanced Freelance Portal (AFP) is an all-in-one platform for freelancers and clients. It provides robust tools for project management, communication, and seamless payments, offering both desktop and web applications.

## Features

- Comprehensive freelancer profiles
- Project & task management
- Secure messaging
- Payment gateway integrations
- Analytics dashboard
- Desktop electron app (cross-platform)
- Responsive web app

## Tech Stack

- **Frontend (Web):** React.js, Material UI
- **Frontend (Desktop):** Electron.js, React.js
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT/OAuth2
- **Others:** Docker, GitHub Actions CI/CD

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/almodroid/advanced-freelance-portal.git
   ```
2. Install dependencies (root folder, web, and desktop):
   ```bash
   npm install
   ```
3. Follow environment setup instructions in `/docs/setup.md`.

## Project Plan

### Milestone 1: Initial Setup
- Structure monorepo for web and desktop apps
- Configure backend service and database
- Set up authentication module

### Milestone 2: Core Features
- User registration/profile management
- Project/task creation & tracking
- Messaging system

### Milestone 3: Payment & Analytics
- Payment gateway integration
- Analytics dashboard

### Milestone 4: Desktop App Packaging
- Electron desktop build, auto-update

### Milestone 5: CI/CD & Documentation
- GitHub Actions workflows for build/test/deploy
- Full developer/user documentation

---

## Contribution

Contributions welcome! Please see [`CONTRIBUTING.md`](CONTRIBUTING.md).

## License

[MIT](LICENSE)
