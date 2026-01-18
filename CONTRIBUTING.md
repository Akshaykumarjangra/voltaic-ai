# Contributing to Voltaic-AI

First off, thank you for considering contributing to Voltaic-AI! It's people like you that make Voltaic-AI such a great tool for battery researchers worldwide.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Project Structure](#project-structure)
- [Testing](#testing)

## Code of Conduct

This project and everyone participating in it is governed by our commitment to creating a welcoming and respectful environment. Please be kind and courteous.

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git
- Supabase account
- Basic knowledge of Next.js, React, and TypeScript

### Setup

1. **Fork the repository**
   ```bash
   git clone https://github.com/your-username/voltaic-ai.git
   cd voltaic-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your credentials
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

## Development Workflow

### Branching Strategy

- `main` - Production-ready code
- `develop` - Development branch
- `feature/your-feature-name` - Feature branches
- `fix/your-bug-fix` - Bug fix branches

### Making Changes

1. **Create a new branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

2. **Make your changes**
   - Write clean, readable code
   - Follow our coding standards (below)
   - Add comments where necessary
   - Update documentation if needed

3. **Test your changes**
   ```bash
   npm run build
   npm start
   ```

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

   Use conventional commits:
   - `feat:` - New feature
   - `fix:` - Bug fix
   - `docs:` - Documentation only
   - `style:` - Formatting, missing semicolons, etc.
   - `refactor:` - Code change that neither fixes a bug nor adds a feature
   - `test:` - Adding tests
   - `chore:` - Maintain

5. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```

6. **Open a Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your branch
   - Fill out the PR template

## Pull Request Process

1. **Ensure your PR**:
   - Has a clear title and description
   - References any related issues
   - Passes all checks
   - Has been tested locally
   - Updates documentation if needed

2. **PR Review**:
   - At least one maintainer will review your PR
   - Address any requested changes
   - Once approved, a maintainer will merge

3. **After Merge**:
   - Delete your feature branch
   - Pull the latest `main` branch

## Coding Standards

### TypeScript

- Use TypeScript for all new files
- Define proper types and interfaces
- Avoid `any` type when possible
- Use strict mode

### React & Next.js

- Use functional components
- Use hooks appropriately
- Follow Next.js 14 App Router conventions
- Server components by default, client components when needed
- Use Server Actions for mutations

### Styling

- Use Tailwind CSS
- Follow our design system (see `lib/constants.ts`)
- Use our UI components (`components/ui/`)
- Maintain glassmorphism aesthetic

### File Organization

```
app/
  ├── (routes)/
  │   ├── page.tsx         # Server component
  │   └── loading.tsx      # Loading state
components/
  ├── ui/                  # Reusable UI components
  └── [feature]/           # Feature-specific components
lib/
  ├── utils.ts             # Utility functions
  ├── constants.ts         # App constants
  └── validators.ts        # Zod schemas
```

### Code Quality

- **No console.logs** in production code (use proper logging)
- **Handle errors** gracefully
- **Validate inputs** with Zod
- **Write readable code** - clarity over cleverness
- **Add comments** for complex logic
- **Keep functions small** and focused

### Component Guidelines

```tsx
// Good ✅
export function MyComponent({ title, onAction }: MyComponentProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <Button onClick={onAction}>Action</Button>
            </CardContent>
        </Card>
    )
}

// Bad ❌
export default function comp(props: any) {
    return <div onClick={props.click}>{props.t}</div>
}
```

## Project Structure

### Key Directories

- `app/` - Next.js App Router pages
- `components/` - React components
- `lib/` - Utilities, constants, helpers
- `public/` - Static assets
- `supabase/` - Database schema

### Important Files

- `middleware.ts` - Route protection
- `lib/validator.ts` - Data validation
- `lib/constants.ts` - App configuration
- `components/ui/` - UI component library

## Testing

### Manual Testing

Before submitting a PR:

1. **Test the feature**:
   - Happy path works
   - Edge cases handled
   - Errorshandled gracefully

2. **Test authentication**:
   - As logged-out user
   - As free user
   - As Pro user
   - As admin

3. **Test responsiveness**:
   - Mobile (< 640px)
   - Tablet (640px - 1024px)
   - Desktop (> 1024px)

4. **Check accessibility**:
   - Keyboard navigation works
   - Focus indicators visible
   - Screen reader friendly

### Build Test

```bash
npm run build
npm start
```

Ensure no errors in production build.

## What to Contribute

### Good First Issues

- Fix typos in documentation
- Add missing TypeScript types
- Improve error messages
- Add loading states
- Improve accessibility

### Feature Requests

- Material comparison tool
- Advanced search filters
- Data export features
- Email notifications
- Internationalization

### Bug Reports

When reporting bugs, include:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Browser/OS information

## Questions?

- **General questions**: Open a discussion
- **Bug reports**: Open an issue
- **Security issues**: Email security@voltaic-ai.com

## Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Given credit in documentation

Thank you for contributing! 🎉

---

**Maintainers**: If you need help or have questions, feel free to reach out.
happy coding! ⚡
