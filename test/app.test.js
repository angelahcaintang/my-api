const test = require('node:test');
const assert = require('node:assert');
const { app, add } = require('../app');

test('unit: add', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('integration: GET /health', async () => {
  const server = app.listen(0);
  try {
    const res = await fetch(`http://localhost:${server.address().port}/health`);
    assert.strictEqual(res.status, 200);
  } finally {
    server.close();
  }
});