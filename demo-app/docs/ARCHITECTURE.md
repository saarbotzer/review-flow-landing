# Architecture

## Overview

This demo application follows a standard full-stack architecture with separated frontend and backend concerns.

## Frontend

**Technology**: React 18 with TypeScript

**Structure**:
- `components/`: Reusable UI components
- `pages/`: Route-level page components
- `hooks/`: Custom React hooks
- `services/`: API client services
- `utils/`: Utility functions
- `styles/`: CSS stylesheets

**Patterns**:
- Functional components with hooks
- Component composition
- Controlled components for forms
- Service layer for API calls

## Backend

**Technology**: Node.js with Express and TypeScript

**Structure**:
- `controllers/`: Request handlers
- `services/`: Business logic layer
- `models/`: Data models and types
- `middleware/`: Express middleware
- `utils/`: Utility functions

**Patterns**:
- Controller-Service pattern
- Dependency injection
- Error handling middleware
- Type-safe API responses

## Data Flow

1. User interacts with React component
2. Component calls service method
3. Service makes HTTP request to backend
4. Backend controller receives request
5. Controller calls service method
6. Service processes business logic
7. Response flows back up the chain
