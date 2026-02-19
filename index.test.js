const request = require("supertest");
const app = require("./index-optimized");

describe("Express Server with Worker Threads", () => {
  // Increase timeout for heavy computation tests
  jest.setTimeout(30000);

  test("GET /non-blocking should return 200 and success message", async () => {
    const response = await request(app).get("/non-blocking");
    expect(response.statusCode).toBe(200);
    expect(response.text).toBe("This page is non-blocking.");
  });

  test("GET /blocking should return 200 and the correct computation result", async () => {
    const response = await request(app).get("/blocking");
    expect(response.statusCode).toBe(200);
    // 10000000000 / 4 * 4 = 10000000000
    // However, the current code has THREAD_COUNT = 4 and splits it.
    // Let's verify the exact string format.
    expect(response.text).toBe("Result is 10000000000");
  });
});
