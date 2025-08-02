# Video Prompt Generator

A modular, scalable AI-powered video concept generator built with clean architecture principles.

## Project Structure

```
videoprompt/
├── app/                    # Application configuration
│   ├── config.ts          # App-wide configuration
│   └── routes.ts          # Route definitions
├── frontend-src/           # Frontend React application
│   ├── src/
│   │   ├── components/     # UI components organized by domain
│   │   │   ├── ui/        # Reusable UI primitives
│   │   │   ├── layout/    # Layout components
│   │   │   └── prompt/    # Business domain components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API and business logic services
│   │   └── lib/           # Utilities and helpers
│   └── public/            # Static assets
├── src/                   # Backend API (placeholder)
│   ├── controllers/       # Request handlers
│   ├── services/         # Business services
│   ├── models/           # Data models
│   ├── middleware/       # Custom middleware
│   └── routes/           # API routes
├── scripts/              # Build and development scripts
└── package.json         # Root package configuration
```

## Key Features

- **Clean Architecture**: Organized by domain and responsibility
- **Modular Design**: Reusable components and services
- **Scalable Structure**: Easy to extend and maintain
- **Modern Tech Stack**: React, TypeScript, Vite, TailwindCSS
- **Developer Experience**: Hot reload, linting, and build scripts

## Getting Started

### Development
```bash
# Start frontend development server
npm run frontend

# Start full development environment
npm run dev
```

### Building
```bash
# Build frontend
npm run frontend:build

# Build entire project
npm run build
```

## Architecture Principles

1. **Domain-Driven Organization**: Components are grouped by business domain
2. **Service Layer**: Business logic is separated into dedicated services
3. **Reusable UI**: UI primitives are centralized and reusable
4. **Configuration Management**: App-wide configuration is centralized
5. **Script Automation**: Common tasks are automated via scripts

## Contributing

This project follows clean architecture principles. When adding features:

1. Place components in appropriate domain folders
2. Create services for business logic
3. Use the established import patterns
4. Update this README if adding new directories

## Technology Stack

- **Frontend**: React, TypeScript, Vite, TailwindCSS, shadcn/ui
- **State Management**: React Query, React Context
- **Routing**: React Router
- **Development**: ESLint, PostCSS, Hot Module Replacement