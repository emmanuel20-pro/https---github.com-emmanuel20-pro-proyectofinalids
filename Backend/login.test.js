const request = require("supertest");
const app = require("./server");

describe("API Tests", () => {

  // LOGIN INCORRECTO
  test("Login incorrecto", async () => {
    const res = await request(app)
      .post("/admin/login")
      .send({
        username: "admin",
        password: "incorrecto"
      });

    expect(res.statusCode).toBe(401);
  });


  // HEALTH
  test("Health endpoint funciona", async () => {
    const res = await request(app).get("/health");

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("OK");
  });


  // HEALTH DETALLADO
  test("Health detailed endpoint funciona", async () => {
    const res = await request(app).get("/health/detailed");

    expect(res.statusCode).toBe(200);
  });


  // COURSES SIN TOKEN
  test("Acceso a cursos sin token debe fallar", async () => {
    const res = await request(app).get("/api/courses");

    expect(res.statusCode).toBe(401);
  });


  // STUDENTS SIN TOKEN
  test("Acceso a students sin token debe fallar", async () => {
    const res = await request(app).get("/api/students");

    expect(res.statusCode).toBe(401);
  });


  // DASHBOARD SIN TOKEN
  test("Acceso a dashboard sin token debe fallar", async () => {
    const res = await request(app).get("/api/dashboard/stats");

    expect(res.statusCode).toBe(401);
  });


  // BUSCAR ESTUDIANTES SIN TOKEN
  test("Buscar estudiantes sin token debe fallar", async () => {
    const res = await request(app).get("/api/students/search?q=test");

    expect(res.statusCode).toBe(401);
  });

});