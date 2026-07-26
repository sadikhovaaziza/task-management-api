# Task Management API

A RESTful Task Management Backend API built with Node.js, Express, MongoDB, and Mongoose.

This project provides user authentication and task management functionality using JWT-based authorization and role-based access control.

---

## Features

- User registration and login
- JWT authentication and authorization
- Secure password hashing with bcryptjs
- Full CRUD operations for tasks
- Protected user task routes
- Admin-only route for viewing all users' tasks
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

Create a `.env` file in the root directory.

Example:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

> Replace the values with your own configuration. For sharing or deployment, use `.env.example` instead of uploading your real `.env` file.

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

The server will run at: `http://localhost:3000`

---

## Authentication & Authorization

### How Login Works

This project uses JWT (JSON Web Token) to authenticate users.

1. **Registration:**  
   A user creates an account using:  
   `POST /api/auth/register`  
   The password is securely hashed using `bcryptjs` before being stored in MongoDB.

2. **Login:**  
   A user can log in using:  
   `POST /api/auth/login`  
   If the email and password are correct, the server generates a JWT token.

3. **Protected Requests:**  
   The user sends this token with protected requests using the `Authorization` header:  
   `Authorization: Bearer <your_jwt_token>`  
   The server verifies the token before allowing access to protected resources.

### Admin Route Protection

The API contains a protected admin-only route:  
`GET /api/tasks/admin/all`

This route allows viewing all users' tasks. Access is protected using two security checks:

1. **JWT Authentication Middleware:**  
   Checks whether the user is logged in and verifies the JWT token.
2. **Role-Based Authorization:**  
   Checks the user's role. Only users with the `admin` role can access this route. Regular users receive:  
   `403 Access denied. Admins only.`

---

## API Endpoints

### Authentication

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Login and receive JWT token |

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

> **Authorization Required:** Include the header `Authorization: Bearer <your_jwt_token>` in all task requests.

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/tasks` | Get user tasks |
| `GET` | `/api/tasks/:id` | Get a task by ID |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update a task |
| `DELETE` | `/api/tasks/:id` | Delete a task |
| `GET` | `/api/tasks/admin/all` | Get all users' tasks (Admin only) |

#### Example Create Task Payload:

```json
{
  "title": "Complete project",
  "description": "Finish backend API"
}
```

---

## Bug Hunt Report

During the debugging stage, three common backend issues were identified and fixed.

### Bug 1: Login Authentication Validation Issue

**Problem:**  
The login endpoint did not properly validate empty authentication fields. Requests without an email or password could continue processing.

**Cause:**  
The login controller attempted to find users before checking whether required login data was provided.

**Fix:**

*Before:*
```javascript
const { email, password } = req.body;

const user = await User.findOne({ email });
```

*After:*
```javascript
const { email, password } = req.body;

if (!email || !password) {
  return res.status(400).json({
    message: "Email and password are required",
  });
}
```

**Result:**  
Invalid login requests are rejected before database operations.

---

### Bug 2: Invalid Data Validation Issue

**Problem:**  
The User model accepted incorrectly formatted email addresses.  
Example:
```json
{
  "email": "invalid-email"
}
```
could be stored without validation.

**Cause:**  
The email field only checked that the value existed, but did not validate the email format.

**Fix:**  
Added Mongoose email format validation:
```javascript
email: {
  type: String,
  required: true,
  unique: true,
  lowercase: true,
  trim: true,
  match: [
    /^\S+@\S+\.\S+$/,
    "Please enter a valid email address",
  ],
}
```

**Result:**  
Users must provide a valid email address during registration.

---

### Bug 3: Async/Await Middleware Issue

**Problem:**  
Password hashing middleware caused errors because asynchronous execution was handled incorrectly.

**Cause:**  
The Mongoose `pre("save")` middleware used an incorrect callback pattern with `next()` while working with `async/await` promises.

**Fix:**

*Before:*
```javascript
userSchema.pre("save", async function(next) {
  ...
  next();
});
```

*After:*
```javascript
userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }

  this.password = await bcrypt.hash(this.password, 10);
});
```

**Result:**  
Password hashing now works correctly with `async/await` and user registration completes successfully.

---

## Test Report

Integration tests were created using Jest and Supertest.

Current test coverage includes:

- API health check
- User registration
- Registration validation (missing required fields)
- Task creation
- Task validation (missing title)
- Admin route authorization
- User access restriction for admin routes

Run:

```bash
npm test
```

All tests are passing successfully:

```text
PASS test/api.test.js

Tests: 7 passed, 7 total
```

![Tests Passed](screenshots/tests-passed.png)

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
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## License

This project is created for educational purposes.