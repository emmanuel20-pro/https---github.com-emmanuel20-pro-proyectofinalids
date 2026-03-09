const request = require("supertest");
const mongoose = require("mongoose");
const app = require("./server");

describe("API Tests", () => {

  // 1️⃣ Login incorrecto
  test("Login incorrecto", async () => {

    const res = await request(app)
      .post("/admin/login")
      .send({
        email: "noexiste@test.com",
        password: "wrongpassword"
      });

    expect(res.statusCode).toBe(401);

  });


  //  Health check
  test("Health endpoint funciona", async () => {

    const res = await request(app)
      .get("/health");

    expect(res.statusCode).toBe(200);

  });


  // 3️⃣ Health detallado
  test("Health detailed endpoint funciona", async () => {

    const res = await request(app)
      .get("/health/detailed");

    expect(res.statusCode).toBe(200);

  });


  // 4️⃣ Ruta protegida sin token
  test("Acceso a cursos sin token debe fallar", async () => {

    const res = await request(app)
      .get("/api/courses");

    expect(res.statusCode).toBe(401);

  });

});


afterAll(async () => {
  await mongoose.connection.close();
});