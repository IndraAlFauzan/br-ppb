const { test } = require('node:test');
const assert = require('node:assert/strict');
const base = process.env.API_URL || 'http://localhost:3000';
async function request(path, method = 'GET', body) {
  const res = await fetch(base + path, { method, headers: { ...(body ? {'Content-Type': 'application/json'} : {}) }, ...(body ? {body: JSON.stringify(body)} : {}) });
  return {status: res.status, body: await res.json()};
}
test('product CRUD and validation', async () => {
  const health = await request('/up'); assert.equal(health.status, 200);
  const invalid = await request('/api/product', 'POST', {name:'abc', price:999999}); assert.equal(invalid.status, 422);
  const list = await request('/api/product'); assert.equal(list.status, 200); assert.equal(list.body.message, 'Daftar produk berhasil diambil.'); assert.equal(list.body.status, 200); assert.ok(Array.isArray(list.body.data));
  const created = await request('/api/product', 'POST', {name:'E2E Test Product', price:1000000}); assert.equal(created.status, 201);
  const id = created.body.data.id; const path = `/api/product/${id}`;
  try {
    assert.equal((await request(path)).body.data.price, 1000000);
    assert.equal((await request(path, 'PATCH', {price:1500000})).body.data.price, 1500000);
    assert.equal((await request(path, 'PATCH', {name:null})).status, 422);
    assert.equal((await request(path, 'PUT', {name:'E2E Updated', price:2000000})).body.data.name, 'E2E Updated');
    assert.equal((await request(path, 'DELETE')).status, 200);
    assert.equal((await request(path)).status, 404);
  } finally { await request(path, 'DELETE'); }
});
