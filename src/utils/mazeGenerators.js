// Maze generation algorithms

export function generateRecursiveDivision(grid, startRow, endRow, startCol, endCol, orientation) {
  if (endRow - startRow < 1 || endCol - startCol < 1) {
    return [];
  }

  const walls = [];
  const horizontal = orientation === 'horizontal';

  // Where will the wall be drawn? (use even numbers for better maze structure)
  let wallRow, wallCol;
  if (horizontal) {
    const possibleRows = [];
    for (let i = startRow + 1; i < endRow; i++) {
      possibleRows.push(i);
    }
    if (possibleRows.length === 0) return [];
    wallRow = possibleRows[Math.floor(Math.random() * possibleRows.length)];
  } else {
    const possibleCols = [];
    for (let i = startCol + 1; i < endCol; i++) {
      possibleCols.push(i);
    }
    if (possibleCols.length === 0) return [];
    wallCol = possibleCols[Math.floor(Math.random() * possibleCols.length)];
  }

  // Where will the passage through the wall be?
  const passageRow = horizontal
    ? wallRow
    : Math.floor(Math.random() * (endRow - startRow + 1)) + startRow;
  const passageCol = !horizontal
    ? wallCol
    : Math.floor(Math.random() * (endCol - startCol + 1)) + startCol;

  // Draw the wall with occasional gaps for more interesting mazes
  if (horizontal) {
    for (let col = startCol; col <= endCol; col++) {
      if (col !== passageCol && Math.random() > 0.1) { // 10% chance of extra gap
        const node = grid[wallRow][col];
        if (!node.isStart && !node.isEnd) {
          walls.push([wallRow, col]);
        }
      }
    }
  } else {
    for (let row = startRow; row <= endRow; row++) {
      if (row !== passageRow && Math.random() > 0.1) { // 10% chance of extra gap
        const node = grid[row][wallCol];
        if (!node.isStart && !node.isEnd) {
          walls.push([row, wallCol]);
        }
      }
    }
  }

  // Recursively divide the sub-chambers
  if (horizontal) {
    const nextOrientation = (endCol - startCol) > (wallRow - startRow) ? 'vertical' : 'horizontal';
    walls.push(...generateRecursiveDivision(grid, startRow, wallRow - 1, startCol, endCol, nextOrientation));
    walls.push(...generateRecursiveDivision(grid, wallRow + 1, endRow, startCol, endCol, nextOrientation));
  } else {
    const nextOrientation = (endRow - startRow) > (wallCol - startCol) ? 'horizontal' : 'vertical';
    walls.push(...generateRecursiveDivision(grid, startRow, endRow, startCol, wallCol - 1, nextOrientation));
    walls.push(...generateRecursiveDivision(grid, startRow, endRow, wallCol + 1, endCol, nextOrientation));
  }

  return walls;
}

export function generateRandomMaze(grid) {
  const walls = [];
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      const node = grid[row][col];
      if (!node.isStart && !node.isEnd && Math.random() < 0.3) {
        walls.push([row, col]);
      }
    }
  }
  return walls;
}

export function generateVerticalMaze(grid) {
  const walls = [];
  for (let col = 2; col < grid[0].length; col += 4) {
    for (let row = 0; row < grid.length; row++) {
      const node = grid[row][col];
      if (!node.isStart && !node.isEnd) {
        // Skip some cells to create passages
        if (Math.random() > 0.2) {
          walls.push([row, col]);
        }
      }
    }
  }
  return walls;
}

export function generateHorizontalMaze(grid) {
  const walls = [];
  for (let row = 2; row < grid.length; row += 4) {
    for (let col = 0; col < grid[row].length; col++) {
      const node = grid[row][col];
      if (!node.isStart && !node.isEnd) {
        // Skip some cells to create passages
        if (Math.random() > 0.2) {
          walls.push([row, col]);
        }
      }
    }
  }
  return walls;
}

export function generateStairPattern(grid) {
  const walls = [];
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      const node = grid[row][col];
      if (!node.isStart && !node.isEnd) {
        // Create diagonal stair pattern
        if ((row + col) % 4 === 0 || (row + col) % 4 === 1) {
          walls.push([row, col]);
        }
      }
    }
  }
  return walls;
}

export function generateSpiral(grid) {
  const walls = [];
  const rows = grid.length;
  const cols = grid[0].length;
  
  let top = 0, bottom = rows - 1;
  let left = 0, right = cols - 1;
  
  while (top <= bottom && left <= right) {
    // Top row
    for (let col = left; col <= right; col += 2) {
      const node = grid[top][col];
      if (!node.isStart && !node.isEnd) {
        walls.push([top, col]);
      }
    }
    top += 2;
    
    // Right column
    for (let row = top; row <= bottom; row += 2) {
      if (right < cols) {
        const node = grid[row][right];
        if (!node.isStart && !node.isEnd) {
          walls.push([row, right]);
        }
      }
    }
    right -= 2;
    
    // Bottom row
    if (top <= bottom) {
      for (let col = right; col >= left; col -= 2) {
        const node = grid[bottom][col];
        if (!node.isStart && !node.isEnd) {
          walls.push([bottom, col]);
        }
      }
      bottom -= 2;
    }
    
    // Left column
    if (left <= right) {
      for (let row = bottom; row >= top; row -= 2) {
        const node = grid[row][left];
        if (!node.isStart && !node.isEnd) {
          walls.push([row, left]);
        }
      }
      left += 2;
    }
  }
  
  return walls;
}
