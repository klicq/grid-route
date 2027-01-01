const { route } = require('./route.js');
const { createHash } = require('node:crypto');

// Keep maps where a longer path beats a straight dash through the mud.
function build(day) {
  const width = 22, height = 12;
  for (let trial = 0; trial < 500; trial++) {
    const seed = day + '/' + trial + '/';
    const stream = Buffer.concat(Array.from({length:9}, (_,i) =>
      createHash('sha256').update(seed+i).digest()));
    const costs = Array.from(stream.slice(0,width*height), v => v < 51 ? 0 : v < 115 ? 6 : 1);
    const start = width*(stream[265]%height), goal = width*(stream[266]%height)+width-1;
    costs[start] = costs[goal] = 1;
    const best = route(costs,width,start,goal);
    if (!best.path.length) continue;
    const shortest = route(costs.map(c => c && 1),width,start,goal);
    if (best.path.length <= shortest.path.length || best.cost > 60) continue;
    return {day,width,start,goal,target:best.cost,walls:costs.filter(x => !x).length,
      rows:Array.from({length:height},(_,r) => costs.slice(r*width,(r+1)*width).join(''))};
  }
  throw new Error('Could not build a level with a useful detour');
}

if (require.main === module) console.log(JSON.stringify(build(process.argv[2])));
module.exports = {build};
