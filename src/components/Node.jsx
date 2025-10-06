import React from 'react';

export default function Node({
  row,
  col,
  isStart,
  isEnd,
  isWall,
  isWeight,
  isVisited,
  isPath,
  isDragging,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
}) {
  const extraClassName = isEnd
    ? 'node-end'
    : isStart
    ? 'node-start'
    : isPath
    ? 'node-path'
    : isWall
    ? 'node-wall'
    : isWeight
    ? 'node-weight'
    : isVisited
    ? 'node-visited'
    : '';

  const draggingClass = isDragging ? 'node-dragging' : '';

  return (
    <div
      id={`node-${row}-${col}`}
      className={`node ${extraClassName} ${draggingClass}`}
      onMouseDown={(e) => {
        e.preventDefault();
        onMouseDown(row, col);
      }}
      onMouseEnter={() => onMouseEnter(row, col)}
      onMouseUp={() => onMouseUp()}
      onDragStart={(e) => e.preventDefault()}
    ></div>
  );
}
