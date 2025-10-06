// A* Pathfinding Algorithm
// Uses Manhattan distance as heuristic

class MinHeap {
  constructor() {
    this.heap = [];
  }

  push(node) {
    this.heap.push(node);
    this.bubbleUp(this.heap.length - 1);
  }

  pop() {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop();
    
    const min = this.heap[0];
    this.heap[0] = this.heap.pop();
    this.bubbleDown(0);
    return min;
  }

  bubbleUp(index) {
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      if (this.heap[index].f >= this.heap[parentIndex].f) break;
      [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
      index = parentIndex;
    }
  }

  bubbleDown(index) {
    while (true) {
      let smallest = index;
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      if (left < this.heap.length && this.heap[left].f < this.heap[smallest].f) {
        smallest = left;
      }
      if (right < this.heap.length && this.heap[right].f < this.heap[smallest].f) {
        smallest = right;
      }
      if (smallest === index) break;

      [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
      index = smallest;
    }
  }

  isEmpty() {
    return this.heap.length === 0;
  }
}

function manhattanDistance(node1, node2) {
  return Math.abs(node1.row - node2.row) + Math.abs(node1.col - node2.col);
}

function getNeighbors(node, grid) {
  const neighbors = [];
  const { row, col } = node;
  const rows = grid.length;
  const cols = grid[0].length;

  // Up, Right, Down, Left
  const directions = [
    [-1, 0],
    [0, 1],
    [1, 0],
    [0, -1],
  ];

  for (const [dx, dy] of directions) {
    const newRow = row + dx;
    const newCol = col + dy;

    if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols) {
      neighbors.push(grid[newRow][newCol]);
    }
  }

  return neighbors;
}

export function astar(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  
  // Initialize all nodes
  for (const row of grid) {
    for (const node of row) {
      node.distance = Infinity;
      node.f = Infinity;
      node.g = Infinity;
      node.h = 0;
      node.previousNode = null;
    }
  }

  startNode.distance = 0;
  startNode.g = 0;
  startNode.h = manhattanDistance(startNode, endNode);
  startNode.f = startNode.h;

  const openSet = new MinHeap();
  openSet.push(startNode);
  const inOpenSet = new Set();
  inOpenSet.add(`${startNode.row}-${startNode.col}`);

  while (!openSet.isEmpty()) {
    const currentNode = openSet.pop();
    const currentKey = `${currentNode.row}-${currentNode.col}`;
    inOpenSet.delete(currentKey);

    // Skip if it's a wall
    if (currentNode.isWall) continue;

    // Skip if already visited
    if (currentNode.isVisited) continue;

    // Mark as visited
    currentNode.isVisited = true;
    visitedNodesInOrder.push(currentNode);

    // Found the end node
    if (currentNode === endNode) {
      return visitedNodesInOrder;
    }

    // Check all neighbors
    const neighbors = getNeighbors(currentNode, grid);
    for (const neighbor of neighbors) {
      if (neighbor.isWall || neighbor.isVisited) continue;

      const tentativeG = currentNode.g + (neighbor.isWeight ? 10 : 1);

      if (tentativeG < neighbor.g) {
        neighbor.previousNode = currentNode;
        neighbor.g = tentativeG;
        neighbor.h = manhattanDistance(neighbor, endNode);
        neighbor.f = neighbor.g + neighbor.h;
        neighbor.distance = neighbor.f;

        const neighborKey = `${neighbor.row}-${neighbor.col}`;
        if (!inOpenSet.has(neighborKey)) {
          openSet.push(neighbor);
          inOpenSet.add(neighborKey);
        }
      }
    }
  }

  // No path found
  return visitedNodesInOrder;
}

export function getNodesInShortestPathOrder(endNode) {
  const nodesInShortestPathOrder = [];
  let currentNode = endNode;
  
  while (currentNode !== null) {
    nodesInShortestPathOrder.unshift(currentNode);
    currentNode = currentNode.previousNode;
  }
  
  return nodesInShortestPathOrder;
}
