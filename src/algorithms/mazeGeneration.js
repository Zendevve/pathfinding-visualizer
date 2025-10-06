// Recursive Division Maze Generation Algorithm

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getHorizontalWalls(startRow, endRow, startCol, endCol, grid, walls) {
  if (endRow - startRow < 2) return;

  // Choose a random row for the wall (must be even to maintain maze structure)
  const possibleRows = [];
  for (let row = startRow + 1; row < endRow; row += 2) {
    possibleRows.push(row);
  }
  
  if (possibleRows.length === 0) return;
  
  const wallRow = possibleRows[getRandomInt(0, possibleRows.length - 1)];
  
  // Choose a random column for the passage (must be odd)
  const possibleCols = [];
  for (let col = startCol; col <= endCol; col += 2) {
    possibleCols.push(col);
  }
  
  const passageCol = possibleCols[getRandomInt(0, possibleCols.length - 1)];

  // Add walls to all columns except the passage
  for (let col = startCol; col <= endCol; col++) {
    if (col !== passageCol) {
      const node = grid[wallRow][col];
      if (!node.isStart && !node.isEnd) {
        walls.push([wallRow, col]);
      }
    }
  }

  // Recursively divide the two sections
  getHorizontalWalls(startRow, wallRow - 1, startCol, endCol, grid, walls);
  getHorizontalWalls(wallRow + 1, endRow, startCol, endCol, grid, walls);
}

function getVerticalWalls(startRow, endRow, startCol, endCol, grid, walls) {
  if (endCol - startCol < 2) return;

  // Choose a random column for the wall (must be even)
  const possibleCols = [];
  for (let col = startCol + 1; col < endCol; col += 2) {
    possibleCols.push(col);
  }
  
  if (possibleCols.length === 0) return;
  
  const wallCol = possibleCols[getRandomInt(0, possibleCols.length - 1)];
  
  // Choose a random row for the passage (must be odd)
  const possibleRows = [];
  for (let row = startRow; row <= endRow; row += 2) {
    possibleRows.push(row);
  }
  
  const passageRow = possibleRows[getRandomInt(0, possibleRows.length - 1)];

  // Add walls to all rows except the passage
  for (let row = startRow; row <= endRow; row++) {
    if (row !== passageRow) {
      const node = grid[row][wallCol];
      if (!node.isStart && !node.isEnd) {
        walls.push([row, wallCol]);
      }
    }
  }

  // Recursively divide the two sections
  getVerticalWalls(startRow, endRow, startCol, wallCol - 1, grid, walls);
  getVerticalWalls(startRow, endRow, wallCol + 1, endCol, grid, walls);
}

function recursiveDivision(startRow, endRow, startCol, endCol, grid, walls, orientation) {
  if (endRow - startRow < 2 || endCol - startCol < 2) return;

  let horizontal;
  
  if (orientation === 'horizontal') {
    horizontal = true;
  } else if (orientation === 'vertical') {
    horizontal = false;
  } else {
    // Choose orientation based on dimensions
    horizontal = (endRow - startRow) > (endCol - startCol);
  }

  if (horizontal) {
    // Choose a random row for the wall
    const possibleRows = [];
    for (let row = startRow + 1; row < endRow; row++) {
      possibleRows.push(row);
    }
    
    if (possibleRows.length === 0) return;
    
    const wallRow = possibleRows[getRandomInt(0, possibleRows.length - 1)];
    
    // Choose a random column for the passage
    const passageCol = getRandomInt(startCol, endCol);

    // Add walls to all columns except the passage
    for (let col = startCol; col <= endCol; col++) {
      if (col !== passageCol) {
        const node = grid[wallRow][col];
        if (!node.isStart && !node.isEnd) {
          walls.push([wallRow, col]);
        }
      }
    }

    // Recursively divide the two sections
    recursiveDivision(startRow, wallRow - 1, startCol, endCol, grid, walls, 'horizontal');
    recursiveDivision(wallRow + 1, endRow, startCol, endCol, grid, walls, 'horizontal');
  } else {
    // Choose a random column for the wall
    const possibleCols = [];
    for (let col = startCol + 1; col < endCol; col++) {
      possibleCols.push(col);
    }
    
    if (possibleCols.length === 0) return;
    
    const wallCol = possibleCols[getRandomInt(0, possibleCols.length - 1)];
    
    // Choose a random row for the passage
    const passageRow = getRandomInt(startRow, endRow);

    // Add walls to all rows except the passage
    for (let row = startRow; row <= endRow; row++) {
      if (row !== passageRow) {
        const node = grid[row][wallCol];
        if (!node.isStart && !node.isEnd) {
          walls.push([row, wallCol]);
        }
      }
    }

    // Recursively divide the two sections
    recursiveDivision(startRow, endRow, startCol, wallCol - 1, grid, walls, 'vertical');
    recursiveDivision(startRow, endRow, wallCol + 1, endCol, grid, walls, 'vertical');
  }
}

export function generateRecursiveDivisionMaze(grid) {
  const walls = [];
  const rows = grid.length;
  const cols = grid[0].length;

  // Add border walls
  for (let row = 0; row < rows; row++) {
    const leftNode = grid[row][0];
    const rightNode = grid[row][cols - 1];
    
    if (!leftNode.isStart && !leftNode.isEnd) {
      walls.push([row, 0]);
    }
    if (!rightNode.isStart && !rightNode.isEnd) {
      walls.push([row, cols - 1]);
    }
  }

  for (let col = 0; col < cols; col++) {
    const topNode = grid[0][col];
    const bottomNode = grid[rows - 1][col];
    
    if (!topNode.isStart && !topNode.isEnd) {
      walls.push([0, col]);
    }
    if (!bottomNode.isStart && !bottomNode.isEnd) {
      walls.push([rows - 1, col]);
    }
  }

  // Generate maze using recursive division
  recursiveDivision(1, rows - 2, 1, cols - 2, grid, walls, null);

  return walls;
}

// Simple random maze - just random walls
export function generateRandomMaze(grid) {
  const walls = [];
  const rows = grid.length;
  const cols = grid[0].length;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const node = grid[row][col];
      
      // 30% chance of being a wall
      if (!node.isStart && !node.isEnd && Math.random() < 0.3) {
        walls.push([row, col]);
      }
    }
  }

  return walls;
}
