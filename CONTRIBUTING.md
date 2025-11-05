# Contributing to Advanced Freelance Portal

Thank you for your interest in contributing to AFP! This document provides guidelines and instructions for contributing.

## Code of Conduct

We are committed to providing a welcoming and inspiring community for all. Please read and follow our Code of Conduct.

## How to Contribute

### Reporting Bugs

Before creating a bug report:
1. Check existing issues to avoid duplicates
2. Collect relevant information (OS, Node version, error logs)

**Bug Report Template:**
```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior.

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
 - OS: [e.g., macOS, Windows, Linux]
 - Node Version: [e.g., 18.0.0]
 - Browser: [e.g., Chrome 90]
```

### Suggesting Features

We welcome feature suggestions! Please create an issue with:
- Clear description of the feature
- Use cases and benefits
- Possible implementation approach

### Pull Requests

1. **Fork the repository**
```bash
git clone https://github.com/yourusername/advanced-freelance-portal.git
cd advanced-freelance-portal
```

2. **Create a branch**
```bash
git checkout -b feature/amazing-feature
```

3. **Make your changes**
   - Follow code style guidelines
   - Add tests if applicable
   - Update documentation

4. **Commit your changes**
```bash
git commit -m "feat: add amazing feature"
```

We follow [Conventional Commits](https://www.conventionalcommits.org/):
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Test changes
- `chore:` Build/tooling changes

5. **Push and create PR**
```bash
git push origin feature/amazing-feature
```

Then create a Pull Request on GitHub.

## Development Setup

1. **Install dependencies**
```bash
pnpm install
```

2. **Start development servers**
```bash
pnpm dev
```

3. **Run tests**
```bash
pnpm test
```

## Code Style

### TypeScript

- Use TypeScript for type safety
- Avoid `any` types when possible
- Use interfaces for object shapes
- Use enums for constants

### Formatting

We use Prettier for code formatting:
```bash
pnpm format
```

### Linting

We use ESLint for code quality:
```bash
pnpm lint
```

## Testing

- Write tests for new features
- Maintain test coverage above 80%
- Run tests before submitting PR

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:cov
```

## Documentation

- Update README.md for major changes
- Add JSDoc comments for functions
- Update API documentation
- Include examples when relevant

## Project Structure

```
apps/
├── api/        # Backend code
├── web/        # Frontend code
├── mobile/     # Mobile app
└── desktop/    # Desktop app
```

## Commit Guidelines

### Good Commits

```
feat: add user profile page
fix: resolve authentication token expiration
docs: update deployment guide
```

### Bad Commits

```
update stuff
fixed bug
changes
```

## Review Process

1. Automated checks must pass
2. Code review by maintainers
3. Changes requested (if any)
4. Approval and merge

## Questions?

Feel free to ask questions by:
- Creating an issue
- Joining our Discord
- Emailing contribute@afp.com

Thank you for contributing! 🎉
