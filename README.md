# Task Management API

A RESTful Task Management Backend API built with Node.js, Express, MongoDB, and Mongoose.

This project provides user authentication and task management functionality using JWT-based authorization.

---

## Features

- User registration & login
- JWT authentication & security
- Full CRUD operations for tasks (Create, Read, Update, Delete)
- Input validation
- Integration tests with Jest and Supertest

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB Atlas with Mongoose ORM
- **Authentication:** JSON Web Token (JWT) & bcryptjs
- **Testing:** Jest & Supertest
- **Configuration:** dotenv

---

## Project Setup

### 1. Clone the repository

```bash
git clone https://github.com/sadikhovaaziza/task-management-api.git
```

### 2. Navigate to the project directory

```bash
cd task-management-api
```

### 3. Install dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the root directory and add the following environment variables:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

> **Note:** Replace `your_mongodb_connection_string` with your actual MongoDB Atlas connection string and `your_secret_key` with a secure secret key.

---

## Running the Application

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will be running at: `http://localhost:3000`

---

## API Endpoints

### Authentication

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Log in and receive a JWT token |

#### Example Register Payload:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

---

### Tasks

> **Authorization Required:** Include the following header in all task requests:  
> `Authorization: Bearer <your_jwt_token>`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/tasks` | Get all user tasks |
| `GET` | `/api/tasks/:id` | Get a single task by ID |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update an existing task |
| `DELETE` | `/api/tasks/:id` | Delete a task |

#### Example Create Task Payload:
```json
{
  "title": "Complete project",
  "description": "Finish backend API"
}
```

---

## Running Tests

Run integration tests using Jest and Supertest:

```bash
npm test
```

---

## Project Structure

```text
task-management-api/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── app.js
│   └── server.js
├── test/
│   └── api.test.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

---

## License

This project is created for educational purposes.