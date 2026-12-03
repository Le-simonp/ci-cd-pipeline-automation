const { test } = require("node:test");
const assert = require("node:assert");
const http = require("node:http");
const app = require("../src/app");

function get(port, path) {
  return new Promise((resolve, reject) => {
    http
      .get({ host: "127.0.0.1", port, path }, (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () =>
          resolve({ status: res.statusCode, body: JSON.parse(data) })
        );
      })
      .on("error", reject);
  });
}

function withServer(fn) {
  return new Promise((resolve, reject) => {
    const server = app.listen(0, async () => {
      try {
        await fn(server.address().port);
        resolve();
      } catch (e) {
        reject(e);
      } finally {
        server.close();
      }
    });
  });
}

test("GET /health returns ok", () =>
  withServer(async (port) => {
    const res = await get(port, "/health");
    assert.strictEqual(res.status, 200);
    assert.deepStrictEqual(res.body, { status: "ok" });
  }));

test("GET / returns message", () =>
  withServer(async (port) => {
    const res = await get(port, "/");
    assert.strictEqual(res.status, 200);
    assert.ok(res.body.message);
  }));
