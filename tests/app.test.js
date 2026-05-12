const request = require("supertest");
const app = require("../src/app");

describe("DevOps Portfolio API", () => {
  test("GET / should return API name", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.text).toBe("DevOps Portfolio API");
  });

  test("GET /health should return ok status", async () => {
    const response = await request(app).get("/health");

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      status: "ok"
    });
  });

  test("GET /version should return version", async () => {
    const response = await request(app).get("/version");

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      version: "1.0.0"
    });
  });
});