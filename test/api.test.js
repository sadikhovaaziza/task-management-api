require("dotenv").config();

const mongoose = require("mongoose");
const request = require("supertest");

const app = require("../src/app");
const connectDB = require("../src/config/db");

let token;

beforeAll(async () => {
  await connectDB();
});

afterAll(async () => {
  await mongoose.connection.close();
});


describe("Task Management API", () => {

  test("GET / should return API message", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.body.message)
      .toBe("Task Management API is running!");
  });


  test("Register user", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: `test${Date.now()}@example.com`,
        password: "password123"
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.token).toBeDefined();

    token = response.body.token;
  });


  test("Create task without title should fail", async () => {
    const response = await request(app)
      .post("/api/tasks")
      .set(
        "Authorization",
        `Bearer ${token}`
      )
      .send({
        description: "Task without title"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.message)
      .toBe("Title is required");
  });


  test("Create task with title should work", async () => {
    const response = await request(app)
      .post("/api/tasks")
      .set(
        "Authorization",
        `Bearer ${token}`
      )
      .send({
        title: "Complete Job Simulation",
        description: "Finish backend API"
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.title)
      .toBe("Complete Job Simulation");
  });

});