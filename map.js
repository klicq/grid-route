const width = 22, height = 12, grid = document.getElementById('grid');
const terrain = Array(width * height).fill(1);
const show = document.getElementById('visited');
let start, goal, tool = '0', drawing = false;

const tiles = terrain.map((_,i) => {
  const button = document.createElement('button');
  button.dataset.index = i;
  button.onclick = () => paint(i);
  grid.append(button);
  return button;
});

function draw() {
  const {path,cost,visited} = route(terrain,width,start,goal);
  const active = new Set(path);
  document.getElementById('stats').textContent = path.length ?
    (path.length - 1) + ' steps  /  Cost ' + cost : 'No route';
  for (const [i,tile] of tiles.entries()) {
    const letter = i === start ? 'A' : i === goal ? 'B' : '';
    const type = terrain[i] === 0 ? 'wall' : terrain[i] === 6 ? 'mud' : 'open';
    tile.className = letter ? 'end' : active.has(i) ? 'path' :
      show.checked && visited.has(i) && type === 'open' ? 'seen' : type;
    tile.textContent = letter || (active.has(i) && type === 'mud' ? '6' : '');
    tile.setAttribute('aria-label', 'Row ' + (Math.floor(i/width)+1) + ', column ' +
      (i%width+1) + ', ' + (letter || type) + (active.has(i) ? ', route' : ''));
  }
}

function paint(i) {
  if (i === start || i === goal || !tiles[i]) return;
  if (tool === 'a') start = i;
  else if (tool === 'b') goal = i;
  else terrain[i] = Number(tool);
  terrain[start] = terrain[goal] = 1;
  draw();
}

function example() {
  terrain.fill(1);
  start = width*7 + 1;
  goal = width*3 + 20;
  for (let row=0; row<height; row++) {
    if (row >= 3) terrain[row*width+6] = 0;
    if (row < 9) terrain[row*width+14] = 0;
    if (row > 2 && row < 8) terrain.fill(6,row*width+9,row*width+12);
    if (row > 4 && row < 10) terrain[row*width+18] = 0;
  }
  draw();
}

const tools = document.querySelectorAll('[data-tool]');
for (const btn of tools) btn.onclick = () => {
  tool = btn.dataset.tool;
  tools.forEach(t => t.setAttribute('aria-pressed', String(t === btn)));
};
grid.onpointerdown = e => {
  if (e.button !== 0) return;
  drawing = true;
  paint(Number(e.target.dataset.index));
};
grid.onpointermove = e => {
  if (!drawing || tool === 'a' || tool === 'b') return;
  const tile = document.elementFromPoint(e.clientX,e.clientY);
  const i = Number(tile?.dataset.index);
  if (tiles[i] && terrain[i] !== Number(tool)) paint(i);
};
window.onpointerup = window.onpointercancel = window.onblur = () => { drawing = false; };
document.getElementById('clear').onclick = () => { terrain.fill(1); draw(); };
document.getElementById('example').onclick = example;
show.onchange = draw;
example();
