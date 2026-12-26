'use strict';

/** Dijkstra on a flat grid. Zero means blocked. Entering a tile pays its cost. */
function route(costs, width, start, goal) {
  if (!Number.isInteger(width) || width < 1 || costs.length % width ||
      ![start,goal].every(i => Number.isInteger(i) && i >= 0 && i < costs.length) ||
      !costs.every(v => Number.isSafeInteger(v) && v >= 0)) {
    throw new RangeError('Invalid grid or endpoint');
  }
  const distance = Array(costs.length).fill(Infinity);
  const previous = Array(costs.length).fill(-1);
  const frontier = new Set([start]), visited = new Set();
  if (costs[start]) distance[start] = 0;
  while (frontier.size) {
    let current;
    for (const i of frontier) {
      if (current === undefined || distance[i] < distance[current]) current = i;
    }
    frontier.delete(current);
    if (distance[current] === Infinity) break;
    visited.add(current);
    if (current === goal) {
      const path = [];
      for (let i = current; i !== -1; i = previous[i]) path.push(i);
      return {path:path.reverse(), cost:distance[goal], visited};
    }
    for (const next of [current-width,current+width,current-1,current+1]) {
      if (!costs[next] || visited.has(next)) continue;
      if (Math.abs(next % width - current % width) > 1) continue;
      if (Math.abs(next-current) === 1 && width !== 1 &&
          Math.floor(current/width) !== Math.floor(next/width)) continue;
      const value = distance[current] + costs[next];
      if (value < distance[next]) {
        distance[next] = value;
        previous[next] = current;
        frontier.add(next);
      }
    }
  }
  return {path:[], cost:Infinity, visited};
}

if (typeof module !== 'undefined') module.exports = {route};
