import React from 'react';
import Node from './Node';

export default function Grid({
  grid,
  mouseIsPressed,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
  visualizedNodes,
  pathNodes,
  isDraggingStart,
  isDraggingEnd,
}) {
  return (
    <div className="grid-container">
      {grid.map((row, rowIdx) => (
        <div key={rowIdx} className="grid-row">
          {row.map((node, nodeIdx) => {
            const { row, col, isStart, isEnd, isWall, isWeight, isVisited } = node;
            const isInPath = pathNodes.has(`${row}-${col}`);
            const hasBeenVisited = visualizedNodes.has(`${row}-${col}`);
            const isDragging = (isStart && isDraggingStart) || (isEnd && isDraggingEnd);
            
            return (
              <Node
                key={nodeIdx}
                row={row}
                col={col}
                isStart={isStart}
                isEnd={isEnd}
                isWall={isWall}
                isWeight={isWeight}
                isVisited={hasBeenVisited}
                isPath={isInPath}
                isDragging={isDragging}
                onMouseDown={onMouseDown}
                onMouseEnter={onMouseEnter}
                onMouseUp={onMouseUp}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
