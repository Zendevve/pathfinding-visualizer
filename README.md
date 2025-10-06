# Pathfinding Visualizer 🗺️

A beautiful, interactive visualization tool for the A* pathfinding algorithm built with React.

## Features

- **A* Algorithm Visualization**: Watch the A* search algorithm find the shortest path in real-time
- **Interactive Grid**: Click and drag to draw walls or weighted nodes
- **Animated Path Finding**: See how the algorithm explores nodes and finds the optimal path
- **Adjustable Speed**: Control the visualization speed with a slider
- **Real-time Statistics**: Track nodes visited, path length, and search status
- **Modern UI**: Beautiful gradient design with smooth animations

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Building for Production

```bash
npm run build
```

The optimized build will be in the `dist` folder.

## How to Use

1. **Set Up the Grid**:
   - The green node is the start point
   - The red node is the end point
   - Click and drag to draw walls (dark blocks) or weighted nodes (orange with dots)
   - Switch between Wall and Weight mode using the buttons

2. **Visualize**:
   - Click "Visualize A*" to start the algorithm
   - Blue nodes show visited cells
   - Yellow nodes show the final shortest path

3. **Controls**:
   - **Clear Path**: Removes the visualization but keeps walls/weights
   - **Clear Board**: Resets everything to the initial state
   - **Speed Slider**: Adjust visualization speed

## About A* Algorithm

A* (A-star) is one of the most popular pathfinding algorithms used in:
- Video game AI
- Robot navigation
- GPS routing systems

**Key Features**:
- **Optimal**: Guarantees the shortest path (with admissible heuristic)
- **Efficient**: Uses heuristics to explore fewer nodes than Dijkstra's
- **Weighted**: Supports terrain with different costs (weighted nodes)

**How it works**:
- Uses the formula: `f(n) = g(n) + h(n)`
  - `g(n)`: Cost from start to node n
  - `h(n)`: Estimated cost from node n to goal (Manhattan distance)
  - `f(n)`: Total estimated cost

## Project Structure

```
src/
├── algorithms/
│   └── astar.js          # A* algorithm implementation
├── components/
│   ├── Grid.jsx          # Grid container component
│   ├── Node.jsx          # Individual node component
│   ├── Controls.jsx      # Control panel
│   └── InfoPanel.jsx     # Statistics and legend
├── utils/
│   └── gridUtils.js      # Grid manipulation utilities
├── App.jsx               # Main application component
├── App.css               # Styles
├── main.jsx              # Entry point
└── index.css             # Global styles
```

## Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Lucide React** - Icon library

## Future Enhancements (V2)

- [ ] Additional algorithms (Dijkstra, BFS, DFS, Greedy)
- [ ] Swarm algorithm variants
- [ ] Maze generation algorithms
- [ ] Save/load board configurations
- [ ] Tutorial mode
- [ ] Larger grid support
- [ ] Mobile touch controls

## License

MIT

## Acknowledgments

Inspired by Clement Mihailescu's Pathfinding Visualizer
