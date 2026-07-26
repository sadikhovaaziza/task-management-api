const mongoose = require("mongoose");
const request = require("supertest");
const app = require("../src/app");

const User = require("../src/models/User");

let token;
let adminToken;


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

    expect(response.body.token)
      .toBeDefined();

    token = response.body.token;
  });



  // Edge case: missing required registration data
  test("Register user without required fields should fail", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: `invalid${Date.now()}@example.com`
      });


    expect(response.statusCode).toBe(400);

    expect(response.body.message)
      .toBe("Please fill in all fields");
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



  test("Admin should access all tasks", async () => {

    const admin = await User.create({
      name: "Admin User",
      email: `admin${Date.now()}@example.com`,
      password: "password123",
      role: "admin"
    });



    const loginResponse = await request(app)
      .post("/api/auth/login")
      .send({
        email: admin.email,
        password: "password123"
      });


    adminToken = loginResponse.body.token;



    const response = await request(app)
      .get("/api/tasks/admin/all")
      .set(
        "Authorization",
        `Bearer ${adminToken}`
      );


    expect(response.statusCode).toBe(200);

    expect(Array.isArray(response.body))
      .toBe(true);

  });



  test("Normal user should not access admin route", async () => {

    const response = await request(app)
      .get("/api/tasks/admin/all")
      .set(
        "Authorization",
        `Bearer ${token}`
      );


    expect(response.statusCode).toBe(403);


    expect(response.body.message)
      .toBe("Access denied. Admins only.");

  });


});



afterAll(async () => {
  await mongoose.connection.close();
});