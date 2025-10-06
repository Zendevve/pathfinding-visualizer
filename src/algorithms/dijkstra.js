// Dijkstra's Pathfinding Algorithm
// Guarantees shortest path but explores more nodes than A*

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
      if (this.heap[index].distance >= this.heap[parentIndex].distance) break;
      [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
      index = parentIndex;
    }
  }

  bubbleDown(index) {
    while (true) {
      let smallest = index;
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      if (left < this.heap.length && this.heap[left].distance < this.heap[smallest].distance) {
        smallest = left;
      }
      if (right < this.heap.length && this.heap[right].distance < this.heap[smallest].distance) {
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

export function dijkstra(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  
  // Initialize all nodes
  for (const row of grid) {
    for (const node of row) {
      node.distance = Infinity;
      node.previousNode = null;
    }
  }

  startNode.distance = 0;

  const unvisitedNodes = new MinHeap();
  unvisitedNodes.push(startNode);
  const inHeap = new Set();
  inHeap.add(`${startNode.row}-${startNode.col}`);

  while (!unvisitedNodes.isEmpty()) {
    const currentNode = unvisitedNodes.pop();
    const currentKey = `${currentNode.row}-${currentNode.col}`;
    inHeap.delete(currentKey);

    // Skip if it's a wall
    if (currentNode.isWall) continue;

    // If we reach a node with infinite distance, we're trapped
    if (currentNode.distance === Infinity) {
      return visitedNodesInOrder;
    }

    // Skip if already visited
    if (currentNode.isVisited) continue;

    // Mark as visited
    currentNode.isVisited = true;
    visitedNodesInOrder.push(currentNode);

    // Found the end node
    if (currentNode === endNode) {
      return visitedNodesInOrder;
    }

    // Update neighbors
    const neighbors = getNeighbors(currentNode, grid);
    for (const neighbor of neighbors) {
      if (neighbor.isWall || neighbor.isVisited) continue;

      const weight = neighbor.isWeight ? 10 : 1;
      const tentativeDistance = currentNode.distance + weight;

      if (tentativeDistance < neighbor.distance) {
        neighbor.distance = tentativeDistance;
        neighbor.previousNode = currentNode;

        const neighborKey = `${neighbor.row}-${neighbor.col}`;
        if (!inHeap.has(neighborKey)) {
          unvisitedNodes.push(neighbor);
          inHeap.add(neighborKey);
        }
      }
    }
  }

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
