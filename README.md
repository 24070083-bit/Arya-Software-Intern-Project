# Task Management REST API

A production-quality REST API for Task Management built with Node.js, Express, and MongoDB.

## Features Let
- User Registration and Login with JWT Authentication
- Password hashing with bcrypt
- CRUD operations for Tasks
- Tasks are private to the user who created them
- Pagination for getting tasks
- Centralized error handling
- Validation of request payload
- Fully MVC oriented folder structure

## Prerequisites
- Node.js
- MongoDB (Running locally or MongoDB Atlas)

## Setup

1. **Clone the repository and run `npm install`**
    ```sh
    npm install
    ```

2. **Set up environment variables:**
   The repository includes a `.env` file with default configurations. Make sure to update the `MONGO_URI` if you are using a different local instance or MongoDB Atlas.

   Default `.env` configuration:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb://localhost:27017/taskman-api
   JWT_SECRET=thisismysecretjwtkey12345
   JWT_EXPIRE=30d
   ```

3. **Run the server**
    - Production Mode:
      ```sh
      npm start
      ```
    - Development Mode (with Nodemon):
      ```sh
      npm run dev
      ```

## API Endpoints

### Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Authenticate user & get token | Public |

**Register Body Setup (`/api/auth/register`)**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "password123"
}
```

**Login Body Setup (`/api/auth/login`)**
```json
{
  "email": "jane@example.com",
  "password": "password123"
}
```

### Tasks

All Task endpoints require a valid JWT token. Pass the token in the `Authorization` header as a Bearer token.
`Authorization: Bearer <your_jwt_token>`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/tasks` | Get all tasks for logged-in user | Private |
| POST | `/api/tasks` | Create a new task | Private |
| PUT | `/api/tasks/:id` | Update a task | Private |
| DELETE | `/api/tasks/:id` | Delete a task | Private |

**Get Tasks (`GET /api/tasks`)**
Accepts optional query parameters for pagination:
- `page`: Page number (default: 1)
- `limit`: Number of tasks per page (default: 10)
Example: `/api/tasks?page=1&limit=5`

**Create Task Body Setup (`POST /api/tasks`)**
```json
{
  "title": "Complete Assignment",
  "description": "Finish the Node.js API project",
  "status": "in-progress",
  "priority": "high",
  "dueDate": "2023-12-31T23:59:59.000Z"
}
```
*Note: `title` is required. `status` defaults to `pending`, and `priority` defaults to `medium`.*

## Folder Structure

- `/config` - Database connections & environment setup
- `/controllers` - Logic for route endpoints
- `/middleware` - Custom middleware functions (auth, error handler)
- `/models` - Mongoose database schemas
- `/routes` - Express routers
- `server.js` - Main application entry point