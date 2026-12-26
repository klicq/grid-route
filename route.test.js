const {test} = require('node:test');
const assert = require('node:assert/strict');
const {route} = require('./route.js');

test('detours around a costly cell', () => {
  const result = route([1,8,1,1,1,1],3,0,2);
  assert.equal(result.cost,4);
  assert.deepEqual(result.path,[0,3,4,5,2]);
});
test('never wraps between rows', () => {
  assert.equal(route([0,1,1,0],2,1,2).cost,Infinity);
  assert.equal(route([1,1,1],1,0,2).cost,2);
});
test('handles blocked endpoints and zero-length routes', () => {
  assert.equal(route([0,1],2,0,1).path.length,0);
  assert.equal(route([1],1,0,0).cost,0);
  assert.throws(() => route([-1],1,0,0));
});
