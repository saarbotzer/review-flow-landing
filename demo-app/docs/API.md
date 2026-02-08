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

### Accounts

#### Get All Accounts

```
GET /api/accounts
```

Returns a list of all accounts.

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

#### Get Account by ID

```
GET /api/accounts/:id
```

Returns a single account by ID.

**Parameters:**
- `id` (string): Account ID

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
  "error": "Account not found"
}
```
