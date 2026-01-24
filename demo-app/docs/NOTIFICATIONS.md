# Notification System Documentation

## Overview

The notification system provides real-time toast notifications and server-side notification management for users.

## Features

### Client-Side Notifications (Toast)

- **Auto-dismiss**: Notifications automatically disappear after 5 seconds (configurable)
- **Manual dismiss**: Users can close notifications by clicking the × button
- **Type-based styling**: Different visual styles for success, error, warning, and info
- **Stacking**: Multiple notifications stack vertically in the top-right corner

### Server-Side Notifications

- **Persistent storage**: Notifications are stored on the server
- **Read/unread tracking**: Track which notifications users have seen
- **Unread count**: Get count of unread notifications for badges
- **Bulk operations**: Mark all notifications as read

## Frontend Usage

### NotificationProvider Setup

Wrap your app with the `NotificationProvider`:

```tsx
import { NotificationProvider } from './hooks/useNotifications';

function App() {
  return (
    <NotificationProvider>
      <YourApp />
      <NotificationContainer />
    </NotificationProvider>
  );
}
```

### Show a Notification

```tsx
import { useNotifications } from './hooks/useNotifications';

function MyComponent() {
  const { addNotification } = useNotifications();

  const showSuccess = () => {
    addNotification({
      type: 'success',
      title: 'Success!',
      message: 'Your action completed successfully',
      duration: 5000, // optional, defaults to 5000ms
    });
  };

  return <button onClick={showSuccess}>Show Notification</button>;
}
```

### Notification Types

- `success`: Green - positive actions completed
- `error`: Red - errors and failures
- `warning`: Orange - warnings and cautions
- `info`: Blue - informational messages

## Backend API

### Get User Notifications

```
GET /api/notifications/:userId
```

Returns all notifications for a user.

### Mark as Read

```
PUT /api/notifications/:id/read
```

Marks a single notification as read.

### Mark All as Read

```
PUT /api/notifications/:userId/read-all
```

Marks all notifications for a user as read.

**Response:**
```json
{
  "status": "success",
  "data": {
    "count": 5
  }
}
```

### Delete Notification

```
DELETE /api/notifications/:id
```

Deletes a notification.

### Get Unread Count

```
GET /api/notifications/:userId/unread
```

Returns the count of unread notifications.

**Response:**
```json
{
  "status": "success",
  "data": {
    "count": 3
  }
}
```

## Architecture

### Frontend Components

- **Notification**: Individual notification toast component
- **NotificationContainer**: Container that manages multiple notifications
- **useNotifications**: React context hook for notification state management

### Backend Services

- **NotificationService**: Business logic for notification CRUD operations
- **NotificationController**: HTTP request handlers
- **Notification Model**: Data structure and TypeScript interfaces

## Styling

Notifications use CSS animations for smooth entrance/exit:

- **slideIn**: Slides in from the right
- **Type-specific colors**: Each type has distinct border and background colors
- **Responsive**: Adapts to mobile screens

## Testing

Both frontend and backend have comprehensive test coverage:

- Frontend: Component tests with React Testing Library
- Backend: Service tests with Jest

Run tests:
```bash
npm test
```

## Future Enhancements

Potential improvements for v2:

- WebSocket integration for real-time notifications
- Sound notifications
- Browser push notifications
- Notification preferences/settings
- Grouping similar notifications
- Action buttons in notifications
