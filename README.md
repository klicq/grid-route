# Grid Route

Explore shortest paths by painting walls and weighted terrain on a grid.

![Example route](preview.png)

Open **index.html** directly. Drag a brush over the map or focus a tile and press
Space. Move the endpoints to compare different trips. Clear resets the terrain
and Example restores the initial layout.

Each horizontal or vertical move costs one point, or six when entering mud.
Walls are impassable. A route may use more steps to avoid a costly crossing.
Enable **Show explored tiles** to see where the search went before finding B.

## Challenge mode

Choose **Try challenge** to trace your own route from A to B. Match the target
cost using adjacent tiles. Undo, restart or reveal a solution at any time.
Returning to the editor restores your previous map. Each new [level](level.js)
has a cheaper detour than a minimum-step route. GitHub Actions publishes a new
tested map on selected days.

The standalone `route(costs, width, start, goal)` function accepts a flat array
in row order. Zero marks a wall. It returns the path, cost and visited set.
A linear frontier scan keeps the algorithm small for this 22 × 12 grid.

## Tests

Run `node --test` in the project directory with Node.js 20+.
