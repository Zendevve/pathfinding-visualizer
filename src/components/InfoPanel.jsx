import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const algorithmInfo = {
  astar: {
    name: 'A*',
    description: 'Uses heuristics to efficiently find the shortest path. Supports weighted nodes.',
    weighted: true,
    guaranteesPath: true,
  },
  dijkstra: {
    name: "Dijkstra",
    description: 'Guarantees shortest path but explores more nodes. Supports weighted nodes.',
    weighted: true,
    guaranteesPath: true,
  },
  bfs: {
    name: 'BFS',
    description: 'Explores level by level. Does NOT support weighted nodes - treats all passable cells equally.',
    weighted: false,
    guaranteesPath: true,
  },
};

export default function InfoPanel({ stats, algorithm }) {
  const [expandedSection, setExpandedSection] = useState(null);
  const info = algorithmInfo[algorithm] || algorithmInfo.astar;

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="info-panel">
      {/* Stats - Always Visible */}
      <div className="stats-compact">
        <div className="stat-compact">
          <span className="stat-compact-label">Visited</span>
          <span className="stat-compact-value">{stats.nodesVisited}</span>
        </div>
        <div className="stat-compact">
          <span className="stat-compact-label">Path</span>
          <span className="stat-compact-value">{stats.pathLength}</span>
        </div>
        <div className="stat-compact">
          <span className="stat-compact-label">Status</span>
          <span className="stat-compact-value">{stats.status}</span>
        </div>
      </div>

      {/* Collapsible: Algorithm Info */}
      <div className="controls-section-collapsible">
        <button
          onClick={() => toggleSection('info')}
          className="section-header"
        >
          <span>Algorithm Info</span>
          {expandedSection === 'info' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        
        {expandedSection === 'info' && (
          <div className="section-content">
            <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: '#cbd5e1', marginBottom: '0.5rem' }}>
              {info.name}
            </h3>
            <p style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.5rem' }}>
              {info.description}
            </p>
            <div className="flex gap-2">
              <span className={`badge ${info.weighted ? 'badge-success' : 'badge-neutral'}`}>
                {info.weighted ? 'Weighted' : 'Unweighted'}
              </span>
              <span className={`badge ${info.guaranteesPath ? 'badge-success' : 'badge-warning'}`}>
                Optimal
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Collapsible: Legend */}
      <div className="controls-section-collapsible">
        <button
          onClick={() => toggleSection('legend')}
          className="section-header"
        >
          <span>Legend</span>
          {expandedSection === 'legend' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        
        {expandedSection === 'legend' && (
          <div className="section-content">
            <div className="legend-items">
              <div className="legend-item">
                <div className="legend-box" style={{ backgroundColor: '#22c55e' }}></div>
                <span>Start Node</span>
              </div>
              <div className="legend-item">
                <div className="legend-box" style={{ backgroundColor: '#ef4444' }}></div>
                <span>End Node</span>
              </div>
              <div className="legend-item">
                <div className="legend-box" style={{ backgroundColor: '#334155' }}></div>
                <span>Wall - Blocks path</span>
              </div>
              <div className="legend-item">
                <div className="legend-box" style={{ backgroundColor: '#ea580c' }}></div>
                <span>Weight - 10x cost</span>
              </div>
              <div className="legend-item">
                <div className="legend-box" style={{ backgroundColor: '#60a5fa' }}></div>
                <span>Visited Node</span>
              </div>
              <div className="legend-item">
                <div className="legend-box" style={{ backgroundColor: '#fbbf24' }}></div>
                <span>Final Path</span>
              </div>
            </div>
            <div style={{ marginTop: '0.75rem', padding: '0.5rem', background: 'rgba(251, 191, 36, 0.1)', borderRadius: '0.375rem', border: '1px solid rgba(251, 191, 36, 0.2)' }}>
              <p style={{ fontSize: '0.6875rem', color: '#fbbf24', lineHeight: 1.4 }}>
                💡 <strong>Tip:</strong> Weights only work with A* and Dijkstra. BFS ignores them!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
