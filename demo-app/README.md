# Demo Application

A realistic full-stack web application used to demonstrate the Review Flow extension with various PR scenarios.

## Structure

```
demo-app/
├── frontend/          # React frontend application
├── backend/           # Node.js/Express backend API
├── docs/              # Application documentation
└── config/            # Shared configuration
```

## Frontend

React application with TypeScript demonstrating:
- Component architecture
- Custom hooks
- API integration
- Styling patterns
- Testing setup

**Stack**: React 18, TypeScript, CSS Modules

## Backend

Node.js/Express API demonstrating:
- RESTful API design
- Controller/Service pattern
- Middleware
- Database models
- Testing setup

**Stack**: Node.js, Express, TypeScript

## Demo PRs

This repository contains several example PRs showcasing different scenarios:

1. **Feature PR**: Large multi-component feature implementation
2. **Refactor PR**: Widespread changes across the codebase
3. **Bug Fix PR**: Targeted fix with tests and documentation
4. **Design System PR**: Component library updates
5. **Migration PR**: Library migration with before/after pattern

See [DEMO_PLAN.md](../docs/DEMO_PLAN.md) for detailed PR scenarios.

## Running Locally

### Frontend
```bash
cd frontend
npm install
npm start
```

### Backend
```bash
cd backend
npm install
npm start
```

## Purpose

This application exists solely to create realistic PR scenarios for demonstrating the Review Flow extension. It's intentionally designed to have:

- Multiple layers (frontend/backend)
- Various file types (components, services, tests, docs)
- Realistic naming conventions
- Common patterns and structures

This allows us to create PRs that represent real-world development scenarios.
