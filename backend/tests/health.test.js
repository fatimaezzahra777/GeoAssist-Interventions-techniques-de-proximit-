import request from "supertest";
import app from "../src/app.js";

test("GET /api/health répond avec l'état ok", async () => {
  const response = await request(app).get("/api/health");

  expect(response.statusCode).toBe(200);
  expect(response.body).toEqual({ status: "ok" });
});
