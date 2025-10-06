import React, { useState, useEffect } from 'react';
import Grid from './components/Grid';
import Controls from './components/Controls';
import InfoPanel from './components/InfoPanel';
import KeyboardShortcuts from './components/KeyboardShortcuts';
import { astar, getNodesInShortestPathOrder as astarGetPath } from './algorithms/astar';
import { dijkstra, getNodesInShortestPathOrder as dijkstraGetPath } from './algorithms/dijkstra';
import { bfs, getNodesInShortestPathOrder as bfsGetPath } from './algorithms/bfs';
import {
  createGrid,
  getNewGridWithWallToggled,
  getNewGridWithWeightToggled,
  clearPath,
  clearBoard,
  NODE_START_ROW,
  NODE_START_COL,
  NODE_END_ROW,
  NODE_END_COL,
} from './utils/gridUtils';
import {
  generateRecursiveDivision,
  generateRandomMaze,
  generateVerticalMaze,
  generateHorizontalMaze,
  generateStairPattern,
  generateSpiral,
} from './utils/mazeGenerators';
import './App.css';

const GRID_ROWS = 20;
const GRID_COLS = 50;

function App() {
  const [grid, setGrid] = useState([]);
  const [mouseIsPressed, setMouseIsPressed] = useState(false);
  const [isVisualizing, setIsVisualizing] = useState(false);
  const [visualizedNodes, setVisualizedNodes] = useState(new Set());
  const [pathNodes, setPathNodes] = useState(new Set());
  const [speed, setSpeed] = useState(10);
  const [drawMode, setDrawMode] = useState('wall'); // 'wall' or 'weight'
  const [algorithm, setAlgorithm] = useState('astar'); // 'astar', 'dijkstra', 'bfs'
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isDraggingStart, setIsDraggingStart] = useState(false);
  const [isDraggingEnd, setIsDraggingEnd] = useState(false);
  const [instantMode, setInstantMode] = useState(false);
  const [instantVisualizeTimeout, setInstantVisualizeTimeout] = useState(null);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [notification, setNotification] = useState(null);
  const [stats, setStats] = useState({
    nodesVisited: 0,
    pathLength: 0,
    status: 'Ready',
  });

  // Show notification helper
  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  useEffect(() => {
    const initialGrid = createGrid(GRID_ROWS, GRID_COLS);
    setGrid(initialGrid);
  }, []);

  // Debounced instant visualization
  const triggerInstantVisualization = () => {
    if (!instantMode) return;
    
    // Clear existing timeout
    if (instantVisualizeTimeout) {
      clearTimeout(instantVisualizeTimeout);
    }
    
    // Set new timeout for debounced execution
    const timeoutId = setTimeout(() => {
      visualizeAlgorithm(false);
    }, 50); // 50ms debounce
    
    setInstantVisualizeTimeout(timeoutId);
  };

  const handleMouseDown = (row, col) => {
    if (isVisualizing) return;
    
    const node = grid[row][col];
    
    // Check if clicking on start or end node to drag them
    if (node.isStart) {
      setIsDraggingStart(true);
      setMouseIsPressed(true);
      return;
    }
    
    if (node.isEnd) {
      setIsDraggingEnd(true);
      setMouseIsPressed(true);
      return;
    }
    
    // Regular wall/weight drawing
    const shouldAdd = drawMode === 'wall' ? !node.isWall : !node.isWeight;
    setIsDrawing(shouldAdd);
    
    setGrid((prevGrid) => {
      const newGrid = prevGrid.map((r) => [...r]);
      const newNode = {
        ...newGrid[row][col],
        isWall: drawMode === 'wall' ? shouldAdd : false,
        isWeight: drawMode === 'weight' ? shouldAdd : false,
      };
      newGrid[row][col] = newNode;
      return newGrid;
    });
    setMouseIsPressed(true);
  };

  const handleMouseEnter = (row, col) => {
    if (!mouseIsPressed || isVisualizing) return;
    
    // Handle dragging start node
    if (isDraggingStart) {
      setGrid((prevGrid) => {
        const newGrid = prevGrid.map((r) => [...r]);
        
        // Find and clear old start position
        for (let r = 0; r < newGrid.length; r++) {
          for (let c = 0; c < newGrid[r].length; c++) {
            if (newGrid[r][c].isStart) {
              newGrid[r][c] = { ...newGrid[r][c], isStart: false };
            }
          }
        }
        
        // Set new start position (clear wall/weight if present)
        newGrid[row][col] = {
          ...newGrid[row][col],
          isStart: true,
          isWall: false,
          isWeight: false,
        };
        
        return newGrid;
      });
      
      // Trigger instant visualization if enabled
      triggerInstantVisualization();
      return;
    }
    
    // Handle dragging end node
    if (isDraggingEnd) {
      setGrid((prevGrid) => {
        const newGrid = prevGrid.map((r) => [...r]);
        
        // Find and clear old end position
        for (let r = 0; r < newGrid.length; r++) {
          for (let c = 0; c < newGrid[r].length; c++) {
            if (newGrid[r][c].isEnd) {
              newGrid[r][c] = { ...newGrid[r][c], isEnd: false };
            }
          }
        }
        
        // Set new end position (clear wall/weight if present)
        newGrid[row][col] = {
          ...newGrid[row][col],
          isEnd: true,
          isWall: false,
          isWeight: false,
        };
        
        return newGrid;
      });
      
      // Trigger instant visualization if enabled
      triggerInstantVisualization();
      return;
    }
    
    // Regular wall/weight drawing
    setGrid((prevGrid) => {
      const node = prevGrid[row][col];
      if (node.isStart || node.isEnd) return prevGrid;
      
      const newGrid = prevGrid.map((r) => [...r]);
      const newNode = {
        ...newGrid[row][col],
        isWall: drawMode === 'wall' ? isDrawing : false,
        isWeight: drawMode === 'weight' ? isDrawing : false,
      };
      newGrid[row][col] = newNode;
      return newGrid;
    });
  };

  const handleMouseUp = () => {
    setMouseIsPressed(false);
    setIsDraggingStart(false);
    setIsDraggingEnd(false);
  };

  // Add global mouse up listener to handle mouse release outside grid
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      setMouseIsPressed(false);
      setIsDraggingStart(false);
      setIsDraggingEnd(false);
    };

    document.addEventListener('mouseup', handleGlobalMouseUp);
    return () => {
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, []);

  // Cleanup timeout on unmount or when instant mode is disabled
  useEffect(() => {
    return () => {
      if (instantVisualizeTimeout) {
        clearTimeout(instantVisualizeTimeout);
      }
    };
  }, [instantVisualizeTimeout]);

  useEffect(() => {
    if (!instantMode && instantVisualizeTimeout) {
      clearTimeout(instantVisualizeTimeout);
      setInstantVisualizeTimeout(null);
    }
  }, [instantMode]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Ignore if typing in an input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;

      switch (e.key.toLowerCase()) {
        case 'v':
          // Visualize
          if (!isVisualizing && !instantMode) {
            visualizeAlgorithm();
          }
          break;
        case 'c':
          // Clear path
          if (!isVisualizing) {
            handleClearPath();
          }
          break;
        case 'x':
          // Clear board
          if (!isVisualizing) {
            handleClearBoard();
          }
          break;
        case 'w':
          // Switch to wall mode
          setDrawMode('wall');
          showNotification('Wall mode activated', 'info');
          break;
        case 'e':
          // Switch to weight mode
          setDrawMode('weight');
          showNotification('Weight mode activated', 'info');
          break;
        case 'i':
          // Toggle instant mode
          setInstantMode(!instantMode);
          showNotification(instantMode ? 'Manual mode' : 'Live mode activated', 'info');
          break;
        case 's':
          // Toggle sidebar
          setSidebarOpen(!sidebarOpen);
          break;
        case '1':
          // Switch to A*
          setAlgorithm('astar');
          showNotification('A* algorithm selected', 'info');
          break;
        case '2':
          // Switch to Dijkstra
          setAlgorithm('dijkstra');
          showNotification('Dijkstra algorithm selected', 'info');
          break;
        case '3':
          // Switch to BFS
          setAlgorithm('bfs');
          showNotification('BFS algorithm selected', 'info');
          break;
        case 'r':
          // Generate random maze
          if (!isVisualizing) {
            generateMaze('random');
          }
          break;
        case '?':
          // Show keyboard shortcuts
          setShowShortcuts(!showShortcuts);
          break;
        case 'escape':
          // Close shortcuts panel
          if (showShortcuts) {
            setShowShortcuts(false);
          }
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [isVisualizing, instantMode, sidebarOpen, drawMode]);

  const animateAlgorithm = (visitedNodesInOrder, nodesInShortestPathOrder) => {
    const visited = new Set();
    const path = new Set();

    for (let i = 0; i <= visitedNodesInOrder.length; i++) {
      if (i === visitedNodesInOrder.length) {
        setTimeout(() => {
          animatePath(nodesInShortestPathOrder, visited, path);
        }, speed * i);
        return;
      }

      setTimeout(() => {
        const node = visitedNodesInOrder[i];
        visited.add(`${node.row}-${node.col}`);
        setVisualizedNodes(new Set(visited));
        setStats((prev) => ({ ...prev, nodesVisited: i + 1 }));
      }, speed * i);
    }
  };

  const animatePath = (nodesInShortestPathOrder, visited, path) => {
    for (let i = 0; i < nodesInShortestPathOrder.length; i++) {
      setTimeout(() => {
        const node = nodesInShortestPathOrder[i];
        path.add(`${node.row}-${node.col}`);
        setPathNodes(new Set(path));

        if (i === nodesInShortestPathOrder.length - 1) {
          setIsVisualizing(false);
          const pathLength = nodesInShortestPathOrder.length - 1;
          setStats((prev) => ({
            ...prev,
            pathLength,
            status: pathLength > 0 ? 'Path Found!' : 'No Path Found',
          }));
        }
      }, 50 * i);
    }
  };

  const visualizeAlgorithm = (animate = true) => {
    if (isVisualizing && animate) return;

    if (animate) {
      setIsVisualizing(true);
      setStats({ nodesVisited: 0, pathLength: 0, status: 'Searching...' });
    }

    const newGrid = clearPath(grid);
    if (animate) setGrid(newGrid);

    // Find start and end nodes dynamically
    let startNode = null;
    let endNode = null;
    
    for (let row = 0; row < newGrid.length; row++) {
      for (let col = 0; col < newGrid[row].length; col++) {
        if (newGrid[row][col].isStart) startNode = newGrid[row][col];
        if (newGrid[row][col].isEnd) endNode = newGrid[row][col];
      }
    }

    if (!startNode || !endNode) {
      if (animate) setIsVisualizing(false);
      setVisualizedNodes(new Set());
      setPathNodes(new Set());
      setStats({ nodesVisited: 0, pathLength: 0, status: 'Ready' });
      return;
    }

    let visitedNodesInOrder;
    let nodesInShortestPathOrder;

    switch (algorithm) {
      case 'dijkstra':
        visitedNodesInOrder = dijkstra(newGrid, startNode, endNode);
        nodesInShortestPathOrder = dijkstraGetPath(endNode);
        break;
      case 'bfs':
        visitedNodesInOrder = bfs(newGrid, startNode, endNode);
        nodesInShortestPathOrder = bfsGetPath(endNode);
        break;
      case 'astar':
      default:
        visitedNodesInOrder = astar(newGrid, startNode, endNode);
        nodesInShortestPathOrder = astarGetPath(endNode);
        break;
    }

    if (animate) {
      animateAlgorithm(visitedNodesInOrder, nodesInShortestPathOrder);
    } else {
      // Instant mode - show results immediately
      const visited = new Set();
      visitedNodesInOrder.forEach(node => {
        visited.add(`${node.row}-${node.col}`);
      });
      setVisualizedNodes(visited);

      const path = new Set();
      nodesInShortestPathOrder.forEach(node => {
        path.add(`${node.row}-${node.col}`);
      });
      setPathNodes(path);

      const pathLength = nodesInShortestPathOrder.length - 1;
      setStats({
        nodesVisited: visitedNodesInOrder.length,
        pathLength,
        status: pathLength > 0 ? 'Path Found!' : 'No Path Found',
      });
    }
  };

  const handleClearPath = () => {
    if (isVisualizing) return;
    const newGrid = clearPath(grid);
    setGrid(newGrid);
    setVisualizedNodes(new Set());
    setPathNodes(new Set());
    setStats({ nodesVisited: 0, pathLength: 0, status: 'Ready' });
    showNotification('Path cleared', 'success');
  };

  const handleClearBoard = () => {
    if (isVisualizing) return;
    const newGrid = clearBoard(GRID_ROWS, GRID_COLS);
    setGrid(newGrid);
    setVisualizedNodes(new Set());
    setPathNodes(new Set());
    setStats({ nodesVisited: 0, pathLength: 0, status: 'Ready' });
    showNotification('Board cleared', 'success');
  };

  const generateMaze = (mazeType) => {
    if (isVisualizing) return;

    const mazeNames = {
      recursive: 'Recursive Division',
      random: 'Random',
      vertical: 'Vertical',
      horizontal: 'Horizontal',
      stair: 'Stair',
      spiral: 'Spiral'
    };
    showNotification(`Generating ${mazeNames[mazeType]} maze...`, 'info');

    console.log('Generating maze:', mazeType);

    // Clear existing walls and paths first
    const clearedGrid = clearBoard(GRID_ROWS, GRID_COLS);
    setGrid(clearedGrid);
    setVisualizedNodes(new Set());
    setPathNodes(new Set());
    setStats({ nodesVisited: 0, pathLength: 0, status: 'Ready' });

    // Use requestAnimationFrame to ensure state is updated
    requestAnimationFrame(() => {
      setTimeout(() => {
        let walls = [];
        
        switch (mazeType) {
          case 'recursive':
            const orientation = GRID_COLS > GRID_ROWS ? 'horizontal' : 'vertical';
            walls = generateRecursiveDivision(clearedGrid, 0, GRID_ROWS - 1, 0, GRID_COLS - 1, orientation);
            break;
          case 'random':
            walls = generateRandomMaze(clearedGrid);
            break;
          case 'vertical':
            walls = generateVerticalMaze(clearedGrid);
            break;
          case 'horizontal':
            walls = generateHorizontalMaze(clearedGrid);
            break;
          case 'stair':
            walls = generateStairPattern(clearedGrid);
            break;
          case 'spiral':
            walls = generateSpiral(clearedGrid);
            break;
          default:
            return;
        }

        console.log('Generated walls:', walls.length);

        // Animate wall placement
        if (walls.length > 0) {
          animateWalls(walls);
        }
      }, 50);
    });
  };

  const animateWalls = (walls) => {
    const newGrid = grid.slice();
    
    for (let i = 0; i < walls.length; i++) {
      setTimeout(() => {
        const [row, col] = walls[i];
        setGrid((prevGrid) => {
          const updatedGrid = prevGrid.map((r) => [...r]);
          updatedGrid[row][col] = {
            ...updatedGrid[row][col],
            isWall: true,
            isWeight: false,
          };
          return updatedGrid;
        });
      }, i * 10); // 10ms delay between each wall
    }
  };

  // Don't render until grid is initialized
  if (grid.length === 0) {
    return (
      <div className="app">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', color: 'white' }}>
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      {showShortcuts && <KeyboardShortcuts onClose={() => setShowShortcuts(false)} />}
      
      {/* Notification Toast */}
      {notification && (
        <div className={`notification notification-${notification.type}`}>
          {notification.message}
        </div>
      )}
      
      <header className="header">
        <h1 className="title">
          Pathfinding Visualizer
          {instantMode && <span className="instant-badge">⚡ Live</span>}
        </h1>
        <p className="subtitle">
          {instantMode 
            ? 'Move nodes or draw obstacles to see the path update in real-time!'
            : drawMode === 'wall'
            ? 'Drag start/end nodes to move them. Click and drag to draw walls (blocks path completely).'
            : 'Drag start/end nodes to move them. Click and drag to add weights (10x movement cost). Note: BFS ignores weights!'
          }
        </p>
        <button 
          className="shortcuts-hint"
          onClick={() => setShowShortcuts(true)}
          title="Keyboard shortcuts"
        >
          Press <kbd>?</kbd> for shortcuts
        </button>
      </header>

      {/* Visualizing Indicator */}
      {isVisualizing && (
        <div className="visualizing-indicator">
          <div className="spinner"></div>
          <span>Visualizing...</span>
        </div>
      )}

      {/* Sidebar Toggle Button */}
      <button 
        className="sidebar-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
        title={sidebarOpen ? 'Hide sidebar (S)' : 'Show sidebar (S)'}
      >
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          style={{ transform: sidebarOpen ? 'rotate(0deg)' : 'rotate(180deg)', transition: 'transform 0.3s' }}
        >
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>

      {/* Collapsible Sidebar */}
      <div className={`sidebar ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <Controls
          onVisualize={visualizeAlgorithm}
          onClearPath={handleClearPath}
          onClearBoard={handleClearBoard}
          isVisualizing={isVisualizing}
          speed={speed}
          onSpeedChange={setSpeed}
          drawMode={drawMode}
          onDrawModeChange={setDrawMode}
          algorithm={algorithm}
          onAlgorithmChange={setAlgorithm}
          instantMode={instantMode}
          onInstantModeChange={setInstantMode}
          onGenerateMaze={generateMaze}
        />
        <InfoPanel stats={stats} algorithm={algorithm} />
      </div>

      <div className={`main-content ${sidebarOpen ? 'content-shifted' : ''}`}>
        <div className="grid-wrapper">
          <Grid
            grid={grid}
            mouseIsPressed={mouseIsPressed}
            onMouseDown={handleMouseDown}
            onMouseEnter={handleMouseEnter}
            onMouseUp={handleMouseUp}
            visualizedNodes={visualizedNodes}
            pathNodes={pathNodes}
            isDraggingStart={isDraggingStart}
            isDraggingEnd={isDraggingEnd}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
