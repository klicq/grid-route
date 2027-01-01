const {test} = require('node:test');
const assert = require('node:assert/strict');
const {route} = require('./route.js');
const {build} = require('./build-level.js');
const edition = require('./level.js');

test('published level is reproducible', () => {
  assert.deepEqual(build(edition.day), edition);
});
test('each challenge is solvable with a useful detour', () => {
  for (let day=1;day<=50;day++) {
    const {rows,width,start,goal,target} = build('test-' + day);
    const costs = rows.join('').split('').map(Number);
    const best = route(costs,width,start,goal);
    const fastest = route(costs.map(n => n ? 1 : 0),width,start,goal);
    assert.equal(target,best.cost);
    assert.ok(best.path.length > fastest.path.length);
  }
});
