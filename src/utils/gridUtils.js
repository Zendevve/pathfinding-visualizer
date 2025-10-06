// Grid utility functions

export const NODE_START_ROW = 10;
export const NODE_START_COL = 5;
export const NODE_END_ROW = 10;
export const NODE_END_COL = 45;

export function createNode(row, col) {
  return {
    row,
    col,
    isStart: row === NODE_START_ROW && col === NODE_START_COL,
    isEnd: row === NODE_END_ROW && col === NODE_END_COL,
    isWall: false,
    isWeight: false,
    isVisited: false,
    distance: Infinity,
    previousNode: null,
    f: Infinity,
    g: Infinity,
    h: 0,
  };
}

export function createGrid(rows, cols) {
  const grid = [];
  for (let row = 0; row < rows; row++) {
    const currentRow = [];
    for (let col = 0; col < cols; col++) {
      currentRow.push(createNode(row, col));
    }
    grid.push(currentRow);
  }
  return grid;
}

export function getNewGridWithWallToggled(grid, row, col) {
  const newGrid = grid.slice();
  const node = newGrid[row][col];
  
  // Don't allow toggling start or end nodes
  if (node.isStart || node.isEnd) return newGrid;
  
  const newNode = {
    ...node,
    isWall: !node.isWall,
    isWeight: false, // Remove weight if adding wall
  };
  newGrid[row][col] = newNode;
  return newGrid;
}

export function getNewGridWithWeightToggled(grid, row, col) {
  const newGrid = grid.slice();
  const node = newGrid[row][col];
  
  // Don't allow toggling start or end nodes
  if (node.isStart || node.isEnd) return newGrid;
  
  const newNode = {
    ...node,
    isWeight: !node.isWeight,
    isWall: false, // Remove wall if adding weight
  };
  newGrid[row][col] = newNode;
  return newGrid;
}

export function clearPath(grid) {
  const newGrid = grid.slice();
  for (let row = 0; row < newGrid.length; row++) {
    for (let col = 0; col < newGrid[row].length; col++) {
      const node = newGrid[row][col];
      newGrid[row][col] = {
        ...node,
        isVisited: false,
        distance: Infinity,
        previousNode: null,
        f: Infinity,
        g: Infinity,
        h: 0,
      };
    }
  }
  return newGrid;
}

export function clearBoard(rows, cols) {
  return createGrid(rows, cols);
}
