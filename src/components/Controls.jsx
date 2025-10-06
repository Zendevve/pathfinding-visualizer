import React, { useState } from 'react';
import { Play, RotateCcw, Trash2, Zap, Circle, Sparkles, Grid, ChevronDown, ChevronUp } from 'lucide-react';

export default function Controls({
  onVisualize,
  onClearPath,
  onClearBoard,
  isVisualizing,
  speed,
  onSpeedChange,
  drawMode,
  onDrawModeChange,
  algorithm,
  onAlgorithmChange,
  instantMode,
  onInstantModeChange,
  onGenerateMaze,
}) {
  const [showMazeMenu, setShowMazeMenu] = useState(false);
  const [expandedSection, setExpandedSection] = useState('main');
  const algorithmNames = {
    astar: 'A*',
    dijkstra: 'Dijkstra',
    bfs: 'BFS',
  };

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="controls-panel">
      {/* Main Controls - Always Visible */}
      <div className="controls-section">
        <select
          value={algorithm}
          onChange={(e) => onAlgorithmChange(e.target.value)}
          disabled={isVisualizing}
          className="algorithm-select-compact"
        >
          <option value="astar">A* Search</option>
          <option value="dijkstra">Dijkstra</option>
          <option value="bfs">BFS</option>
        </select>
      </div>

      <div className="controls-section">
        <button
          onClick={onVisualize}
          disabled={isVisualizing || instantMode}
          className="btn btn-primary"
          style={{ width: '100%' }}
        >
          <Play size={16} />
          Visualize {algorithmNames[algorithm]}
        </button>
      </div>

      <div className="controls-section">
        <button
          onClick={() => onInstantModeChange(!instantMode)}
          className={`btn ${instantMode ? 'btn-active' : 'btn-secondary'}`}
          style={{ width: '100%' }}
        >
          <Sparkles size={16} />
          {instantMode ? 'Live Mode' : 'Manual Mode'}
        </button>
      </div>

      {/* Collapsible: Maze Generation */}
      <div className="controls-section-collapsible">
        <button
          onClick={() => {
            console.log('Toggling maze section, current:', expandedSection);
            toggleSection('maze');
          }}
          className="section-header"
        >
          <span>Maze Generation</span>
          {expandedSection === 'maze' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        
        {expandedSection === 'maze' && (
          <div className="section-content">
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => {
                  console.log('Toggle maze menu, current:', showMazeMenu);
                  setShowMazeMenu(!showMazeMenu);
                }}
                disabled={isVisualizing}
                className="btn btn-secondary"
                style={{ width: '100%' }}
              >
                <Grid size={16} />
                Generate Maze
              </button>
              
              {showMazeMenu && (
                <div className="maze-menu">
                  <button onClick={() => { console.log('Clicked recursive'); onGenerateMaze('recursive'); setShowMazeMenu(false); }} className="maze-menu-item">Recursive Division</button>
                  <button onClick={() => { console.log('Clicked random'); onGenerateMaze('random'); setShowMazeMenu(false); }} className="maze-menu-item">Random</button>
                  <button onClick={() => { console.log('Clicked vertical'); onGenerateMaze('vertical'); setShowMazeMenu(false); }} className="maze-menu-item">Vertical</button>
                  <button onClick={() => { console.log('Clicked horizontal'); onGenerateMaze('horizontal'); setShowMazeMenu(false); }} className="maze-menu-item">Horizontal</button>
                  <button onClick={() => { console.log('Clicked stair'); onGenerateMaze('stair'); setShowMazeMenu(false); }} className="maze-menu-item">Stair</button>
                  <button onClick={() => { console.log('Clicked spiral'); onGenerateMaze('spiral'); setShowMazeMenu(false); }} className="maze-menu-item">Spiral</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Collapsible: Drawing Tools */}
      <div className="controls-section-collapsible">
        <button
          onClick={() => toggleSection('draw')}
          className="section-header"
        >
          <span>Drawing Tools</span>
          {expandedSection === 'draw' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        
        {expandedSection === 'draw' && (
          <div className="section-content">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <button
                onClick={() => onDrawModeChange('wall')}
                className={`btn ${drawMode === 'wall' ? 'btn-active' : 'btn-secondary'}`}
                style={{ width: '100%' }}
              >
                <Zap size={16} />
                Wall
              </button>
              <button
                onClick={() => onDrawModeChange('weight')}
                className={`btn ${drawMode === 'weight' ? 'btn-active' : 'btn-secondary'}`}
                style={{ width: '100%' }}
              >
                <Circle size={16} />
                Weight
              </button>
              <button
                onClick={onClearPath}
                disabled={isVisualizing}
                className="btn btn-secondary"
                style={{ width: '100%' }}
              >
                <RotateCcw size={16} />
                Clear Path
              </button>
              <button
                onClick={onClearBoard}
                disabled={isVisualizing}
                className="btn btn-danger"
                style={{ width: '100%' }}
              >
                <Trash2 size={16} />
                Clear Board
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Collapsible: Speed Control */}
      <div className="controls-section-collapsible">
        <button
          onClick={() => toggleSection('speed')}
          className="section-header"
        >
          <span>Speed: {speed <= 5 ? 'Fast' : speed <= 20 ? 'Medium' : 'Slow'}</span>
          {expandedSection === 'speed' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        
        {expandedSection === 'speed' && (
          <div className="section-content">
            <input
              type="range"
              min="1"
              max="50"
              value={speed}
              onChange={(e) => onSpeedChange(Number(e.target.value))}
              className="w-full"
              disabled={isVisualizing}
            />
          </div>
        )}
      </div>
    </div>
  );
}
