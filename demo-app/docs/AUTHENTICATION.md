# Authentication Documentation

## Overview

This application uses JWT (JSON Web Token) based authentication for securing API endpoints and managing user sessions.

## Authentication Flow

1. User submits login credentials (email + password)
2. Backend validates credentials
3. Backend generates JWT token
4. Token is returned to frontend
5. Frontend stores token in localStorage
6. Frontend includes token in subsequent API requests
7. Backend middleware verifies token for protected routes

## Frontend Implementation

### AuthContext

The `AuthProvider` component wraps the application and provides authentication state and methods:

```tsx
import { AuthProvider } from './hooks/useAuth';

function App() {
  return (
    <AuthProvider>
      {/* Your app components */}
    </AuthProvider>
  );
}
```

### useAuth Hook

Access authentication state and methods:

```tsx
const { isAuthenticated, user, login, logout, loading } = useAuth();
```

### Protected Routes

Wrap routes that require authentication:

```tsx
<Route path="/dashboard" element={
  <ProtectedRoute>
    <DashboardPage />
  </ProtectedRoute>
} />
```

## Backend Implementation

### Authentication Endpoints

#### POST /api/auth/login

Login with email and password.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "1",
      "email": "user@example.com",
      "name": "John Doe"
    }
  }
}
```

#### POST /api/auth/logout

Logout (invalidate session).

**Response:**
```json
{
  "status": "success",
  "data": {
    "message": "Logged out successfully"
  }
}
```

#### POST /api/auth/verify

Verify if a token is valid.

**Request:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "valid": true
  }
}
```

### Auth Middleware

Protect routes by adding the `authMiddleware`:

```typescript
import { authMiddleware } from './middleware/auth';

router.get('/api/protected', authMiddleware, protectedHandler);
```

The middleware:
- Extracts token from Authorization header
- Verifies token signature
- Adds `userId` and `userEmail` to request object
- Returns 401 if token is invalid or missing

## Security Considerations

### Production Checklist

- [ ] Use strong JWT secret (set via `JWT_SECRET` environment variable)
- [ ] Implement password hashing (bcrypt, argon2)
- [ ] Add token expiration
- [ ] Implement refresh tokens
- [ ] Use HTTPS only
- [ ] Add rate limiting on login endpoint
- [ ] Implement CSRF protection
- [ ] Add account lockout after failed attempts
- [ ] Store tokens securely (consider httpOnly cookies)
- [ ] Implement proper password policies

### Current Limitations (Demo Only)

⚠️ **This is a demo implementation and should NOT be used in production:**

- Passwords are not hashed
- JWT uses a simple implementation (use `jsonwebtoken` library in production)
- No token expiration
- No refresh token mechanism
- No rate limiting
- Tokens stored in localStorage (vulnerable to XSS)

## Testing

### Frontend Tests

Located in `frontend/tests/components/LoginPage.test.tsx`

- Form validation
- Error handling
- Successful login flow

### Backend Tests

Located in `backend/tests/services/authService.test.ts`

- Login with valid credentials
- Login with invalid credentials
- Token verification

Run tests:
```bash
# Frontend
cd frontend && npm test

# Backend
cd backend && npm test
```
