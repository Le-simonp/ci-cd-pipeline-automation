const { test } = require("node:test");
const assert = require("node:assert");
const app = require("../src/app");

function withServer(fn) {
  return new Promise((resolve, reject) => {
    const server = app.listen(0, async () => {
      try {
        await fn(`http://127.0.0.1:${server.address().port}`);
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
  withServer(async (url) => {
    const res = await fetch(`${url}/health`);
    assert.strictEqual(res.status, 200);
    assert.deepStrictEqual(await res.json(), { status: "ok" });
  }));

test("GET / returns message", () =>
  withServer(async (url) => {
    const res = await fetch(url);
    const body = await res.json();
    assert.strictEqual(res.status, 200);
    assert.ok(body.message);
  }));
