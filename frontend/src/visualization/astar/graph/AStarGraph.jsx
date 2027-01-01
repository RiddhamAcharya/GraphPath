
import { useEffect, useState } from "react";
import AStar from "../../../algorithms/astar.js";
import "./AStarGraph.css";

// Graph vertex positions.
const vertices = [
    { id: "A", x: 70, y: 210 },
    { id: "B", x: 220, y: 90 },
    { id: "C", x: 220, y: 330 },
    { id: "D", x: 390, y: 90 },
    { id: "E", x: 390, y: 330 },
    { id: "F", x: 560, y: 210 },
    { id: "G", x: 700, y: 210 },
];

// Weighted undirected edges.
const edges = [
    ["A", "B", 2.5],
    ["A", "C", 4],
    ["B", "C", 4],
    ["B", "D", 2],
    ["B", "E", 5],
    ["C", "D", 4],
    ["C", "E", 2],
    ["D", "E", 4],
    ["D", "F", 3],
    ["E", "F", 3],
    ["F", "G", 2],
    ["D", "G", 7],
    ["E", "G", 6],
];

// Build adjacency list.
const graph = {};

vertices.forEach(({ id }) => {
    graph[id] = [];
});

edges.forEach(([from, to, cost]) => {
    graph[from].push({ node: to, cost });
    graph[to].push({ node: from, cost });
});

const positions = Object.fromEntries(
    vertices.map(vertex => [vertex.id, vertex])
);

// Euclidean distance heuristic.
function heuristic(node, destination) {
    const current = positions[node];
    const target = positions[destination];

    const dx = current.x - target.x;
    const dy = current.y - target.y;

    return Math.sqrt(dx * dx + dy * dy) / 100;
}

function AStarGraph() {
    const START = "A";
    const END = "G";

    const [steps, setSteps] = useState([]);
    const [currentStep, setCurrentStep] = useState(0);

    const [isRunning, setIsRunning] = useState(false);
    const [speed, setSpeed] = useState(1000);

    const [result, setResult] = useState(null);

    // Run A*.
    const handleStart = () => {
        const searchResult = AStar(
            graph,
            START,
            END,
            heuristic
        );

        setSteps(searchResult.steps);
        setCurrentStep(0);
        setResult(searchResult);

        setIsRunning(searchResult.steps.length > 0);
    };

    // Animation controller.
    useEffect(() => {
        if (!isRunning) return;

        if (currentStep >= steps.length) {
            setIsRunning(false);
            return;
        }

        const timer = setTimeout(() => {
            setCurrentStep(previous => previous + 1);
        }, speed);

        return () => clearTimeout(timer);
    }, [isRunning, currentStep, steps, speed]);

    // Reset everything.
    const handleReset = () => {
        setIsRunning(false);
        setSteps([]);
        setCurrentStep(0);
        setResult(null);
    };

    const currentData = steps[currentStep] ?? steps[steps.length - 1] ?? null;

    const visited = currentData?.visited ?? [];
    const active = currentData?.current;

    const openSet = currentData?.openSet ?? [];
    const scores = currentData?.scores ?? {};

    // Identify final path vertices.
    const showFinalPath =
    result && !isRunning && currentStep >= steps.length;

    const finalPath = showFinalPath && result?.found ? result.path : [];

    const isPath = node => finalPath.includes(node);

    // Find edge traversal state.
    const isActiveEdge = (from, to) => {
        return (
            active === from &&
            currentData?.neighbors?.includes(to)
        ) || (
            active === to &&
            currentData?.neighbors?.includes(from)
        );
    };

    return (
        <main className="astar-graph-workspace">

            <header className="astar-graph-header">
                <div>
                    <span className="astar-eyebrow">
                        GRAPH ALGORITHM VISUALIZER
                    </span>

                    <h1>A* Search Algorithm</h1>

                    <p>
                        Explore how actual cost and estimated
                        cost guide the search toward the goal.
                    </p>
                </div>

                <span className="astar-badge">
                    WEIGHTED UNDIRECTED GRAPH
                </span>
            </header>

            <section className="astar-graph-panel">

                {/* Controls */}
                <div className="astar-toolbar">

                    <div className="astar-actions">

                        <button
                            className="astar-run"
                            onClick={handleStart}
                            disabled={isRunning}
                        >
                            {isRunning ? "Running..." : "Run A*"}
                        </button>

                        <button
                            className="astar-reset"
                            onClick={handleReset}
                        >
                            Reset
                        </button>

                    </div>

                    <label className="astar-speed">
                        Animation speed

                        <input
                            type="range"
                            min="200"
                            max="2000"
                            step="100"
                            value={speed}
                            onChange={event =>
                                setSpeed(Number(event.target.value))
                            }
                        />
                    </label>

                </div>

                {/* Graph */}
                <div className="astar-canvas">

                    <svg
                        viewBox="0 0 760 420"
                        role="img"
                        aria-label="Weighted graph showing A star search"
                    >

                        {/* Edges */}
                        {edges.map(([from, to, cost]) => {
                            const start = positions[from];
                            const end = positions[to];

                            const activeEdge =
                                isActiveEdge(from, to);

                            const pathEdge =
                                result?.found &&
                                finalPath.includes(from) &&
                                finalPath.includes(to) &&
                                finalPath.indexOf(to) ===
                                    finalPath.indexOf(from) + 1;

                            return (
                                <g key={`${from}-${to}`}>

                                    <line
                                        x1={start.x}
                                        y1={start.y}
                                        x2={end.x}
                                        y2={end.y}
                                        className={[
                                            "astar-edge",
                                            activeEdge && "active-edge",
                                            pathEdge && "path-edge",
                                        ].filter(Boolean).join(" ")}
                                    />

                                    <text
                                        x={(start.x + end.x) / 2}
                                        y={(start.y + end.y) / 2 - 9}
                                        className="astar-edge-weight"
                                    >
                                        {cost}
                                    </text>

                                </g>
                            );
                        })}

                        {/* Vertices */}
                        {vertices.map(({ id, x, y }) => {

                            const isVisited = visited.includes(id);
                            const isActive = active === id;
                            const isStart = id === START;
                            const isEnd = id === END;

                            return (
                                <g key={id}>

                                    <circle
                                        cx={x}
                                        cy={y}
                                        r="27"
                                        className={[
                                            "astar-node",
                                            isVisited && "visited",
                                            isActive && "active",
                                            isStart && "start-node",
                                            isEnd && "end-node",
                                            isPath(id) && "path-node",
                                        ].filter(Boolean).join(" ")}
                                    />

                                    <text
                                        x={x}
                                        y={y}
                                        dy="0.35em"
                                        className="astar-node-label"
                                    >
                                        {id}
                                    </text>

                                </g>
                            );
                        })}

                    </svg>

                </div>

                {/* Legend */}
                <div className="astar-legend">

                    <span>
                        <i className="legend-start" />
                        Start
                    </span>

                    <span>
                        <i className="legend-end" />
                        Destination
                    </span>

                    <span>
                        <i className="legend-visited" />
                        Visited
                    </span>

                    <span>
                        <i className="legend-active" />
                        Current
                    </span>

                    <span>
                        <i className="legend-path" />
                        Final path
                    </span>

                </div>

                {/* Algorithm information */}
                <div className="astar-information">

                    <div className="astar-info-card">
                        <span>Current vertex</span>
                        <strong>{active ?? "—"}</strong>
                    </div>

                    <div className="astar-info-card">
                        <span>g(n)</span>
                        <strong>
                            {active
                                ? scores[active]?.g?.toFixed(2)
                                : "—"}
                        </strong>
                    </div>

                    <div className="astar-info-card">
                        <span>h(n)</span>
                        <strong>
                            {active
                                ? scores[active]?.h?.toFixed(2)
                                : "—"}
                        </strong>
                    </div>

                    <div className="astar-info-card">
                        <span>f(n)</span>
                        <strong>
                            {active
                                ? scores[active]?.f?.toFixed(2)
                                : "—"}
                        </strong>
                    </div>

                </div>

                {/* Priority Queue */}
                <div className="astar-queue-section">

                    <h3>Open Set — Priority Queue</h3>

                    <p>
                        Vertices waiting to be explored,
                        ordered by their estimated total cost.
                    </p>

                    <div className="astar-table-wrapper">

                        <table className="astar-table">

                            <thead>
                                <tr>
                                    <th>Vertex</th>
                                    <th>g(n)</th>
                                    <th>h(n)</th>
                                    <th>f(n)</th>
                                </tr>
                            </thead>

                            <tbody>
                                {[...openSet]
                                    .sort((a, b) =>
                                        a.priority - b.priority
                                    )
                                    .map((item, index) => {

                                        const score = scores[item.node];

                                        return (
                                            <tr key={`${item.node}-${index}`}>
                                                <td>{item.node}</td>
                                                <td>{score?.g?.toFixed(2) ?? "—"}</td>
                                                <td>{score?.h?.toFixed(2) ?? "—"}</td>
                                                <td>{item.priority.toFixed(2)}</td>
                                            </tr>
                                        );
                                    })}

                                {openSet.length === 0 && (
                                    <tr>
                                        <td colSpan="4">
                                            No vertices waiting
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

                {/* Result */}
                {result && !isRunning && (
                    <div className="astar-result">

                        {result.found ? (
                            <>
                                <h3>Path found!</h3>

                                <p>
                                    {result.path.join(" → ")}
                                </p>

                                <strong>
                                    Total cost: {result.cost.toFixed(2)}
                                </strong>
                            </>
                        ) : (
                            <p>No path found.</p>
                        )}

                    </div>
                )}

                <div className="astar-progress">
                    {currentData
                        ? `Explored: ${visited.join(" → ")}`
                        : "Press Run A* to start exploring the graph."}
                </div>

            </section>

        </main>
    );
}

export default AStarGraph;
