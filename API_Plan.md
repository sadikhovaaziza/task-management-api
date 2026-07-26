# Task Management API Plan

## Project Overview

This document describes the planned REST API for a Task Management Backend application.

The API allows users to:

* Register an account
* Log into their account
* Create tasks
* View all tasks
* Update existing tasks
* Delete tasks

---

## Recommended Technology Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JSON Web Tokens (JWT)
* Jest
* Supertest
* Dotenv

---

# API Endpoints

| Method | Endpoint     | Description             |
| ------ | ------------ | ----------------------- |
| POST   | `/register`  | Register a new user     |
| POST   | `/login`     | Authenticate a user     |
| POST   | `/tasks`     | Create a new task       |
| GET    | `/tasks`     | Retrieve all tasks      |
| PUT    | `/tasks/:id` | Update an existing task |
| DELETE | `/tasks/:id` | Delete a task           |

---

# 1. Register User

## Endpoint

`POST /register`

## Description

Creates a new user account.

## Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123"
}
```

## Successful Response (201 Created)

```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

# 2. Login

## Endpoint

`POST /login`

## Description

Authenticates an existing user and returns a JWT token.

## Request Body

```json
{
  "email": "john@example.com",
  "password": "Password123"
}
```

## Successful Response (200 OK)

```json
{
  "token": "JWT_TOKEN"
}
```

---

# 3. Create Task

## Endpoint

`POST /tasks`

## Description

Creates a new task for the authenticated user.

## Request Body

```json
{
  "title": "Finish API project",
  "description": "Complete the backend planning document",
  "completed": false
}
```

## Successful Response (201 Created)

```json
{
  "id": 1,
  "title": "Finish API project",
  "description": "Complete the backend planning document",
  "completed": false
}
```

---

# 4. Get All Tasks

## Endpoint

`GET /tasks`

## Description

Returns a list of all tasks belonging to the authenticated user.

## Request Body

None.

## Successful Response (200 OK)

```json
[
  {
    "id": 1,
    "title": "Finish API project",
    "description": "Complete the backend planning document",
    "completed": false
  },
  {
    "id": 2,
    "title": "Study Express",
    "description": "Learn Express routing",
    "completed": true
  }
]
```

---

# 5. Update Task

## Endpoint

`PUT /tasks/:id`

## Description

Updates an existing task.

## Request Body

```json
{
  "title": "Finish API project",
  "description": "Complete the backend planning document",
  "completed": true
}
```

## Successful Response (200 OK)

```json
{
  "message": "Task updated successfully"
}
```

---

# 6. Delete Task

## Endpoint

`DELETE /tasks/:id`

## Description

Deletes an existing task.

## Request Body

None.

## Successful Response (200 OK)

```json
{
  "message": "Task deleted successfully"
}
```
