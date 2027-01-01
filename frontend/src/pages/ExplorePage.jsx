
import { useState } from "react";

import BFSGrid from "../visualization/bfs/grid/bfsgrid";
import DFSGrid from "../visualization/dfs/grid/dfsgrid";
import AStarVisualizer from "../visualization/astar/grid/AStarGrid";

import "./ExplorePage.css";

const algorithms = {
  bfs: {
    name: "Breadth-First Search",
    description:
      "Explores the grid level by level using a queue. BFS guarantees the shortest path when all movements have equal cost.",
    component: BFSGrid,
  },
  dfs: {
    name: "Depth-First Search",
    description:
      "Explores one branch as deeply as possible before backtracking. DFS uses a stack and does not guarantee the shortest path.",
    component: DFSGrid,
  },
  astar: {
    name: "A* Search",
    description:
      "Combines the actual cost travelled and estimated remaining cost to find an efficient path.",
    component: AStarVisualizer,
  },
};

function ExplorePage() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("bfs");

  const selected = algorithms[selectedAlgorithm];
  const SelectedVisualizer = selected.component;

  return (
    <main className="explore-page">

      <header className="explore-header">
        <h1>Explore Algorithms</h1>

        <p>
          Understand how different pathfinding algorithms explore
          a grid and discover paths between two points.
        </p>

        <div className="explore-selector">
          <label htmlFor="algorithm-select">
            Choose Algorithm
          </label>

          <select
            id="algorithm-select"
            value={selectedAlgorithm}
            onChange={(e) => setSelectedAlgorithm(e.target.value)}
          >
            <option value="bfs">Breadth-First Search (BFS)</option>
            <option value="dfs">Depth-First Search (DFS)</option>
            <option value="astar">A* Search</option>
          </select>
        </div>

        <div className="explore-description">
          <h2>{selected.name}</h2>
          <p>{selected.description}</p>
        </div>
      </header>

      <section className="explore-visualizer">
        <SelectedVisualizer key={selectedAlgorithm} />
      </section>

    </main>
  );
}

export default ExplorePage;
