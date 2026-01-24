# API Documentation

## Endpoints

### Health Check

```
GET /api/health
```

Returns the health status of the API.

**Response:**
```json
{
  "status": "healthy"
}
```

### Users

#### Get All Users

```
GET /api/users
```

Returns a list of all users.

**Response:**
```json
[
  {
    "id": "1",
    "name": "John Doe",
    "email": "john@example.com"
  }
]
```

#### Get User by ID

```
GET /api/users/:id
```

Returns a single user by ID.

**Parameters:**
- `id` (string): User ID

**Response:**
```json
{
  "id": "1",
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Error Response:**
```json
{
  "error": "User not found"
}
```
