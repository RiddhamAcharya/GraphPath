
import MinHeap from "../datastructure/minHeap.js";

/*
    A* SEARCH ALGORITHM

    f(n) = g(n) + h(n)

    graph: Weighted adjacency list
    start: Starting vertex
    end: Destination vertex
    heuristic: Estimated remaining cost
*/

function AStar(graph, start, end, heuristic = () => 0) {
    const openSet = new MinHeap();

    const gScore = new Map();
    const previous = {};

    const visited = new Set();
    const traversal = [];
    const steps = [];

    gScore.set(start, 0);
    previous[start] = null;

    openSet.insert(start, heuristic(start, end));

    let found = false;

    // Capture scores for visualization.
    const getScores = () => {
        const scores = {};

        for (const [node, g] of gScore) {
            const h = heuristic(node, end);

            scores[node] = {
                g,
                h,
                f: g + h,
            };
        }

        return scores;
    };

    while (!openSet.isEmpty()) {
        const entry = openSet.extractMin();
        const current = entry.value;

        const currentF =
            gScore.get(current) + heuristic(current, end);

        // Ignore outdated heap entries.
        if (entry.priority > currentF) {
            continue;
        }

        visited.add(current);
        traversal.push(current);

        const neighbors = graph[current] ?? [];

        if (current === end) {
            found = true;

            steps.push({
                current,
                neighbors: [],
                visited: [...visited],
                openSet: openSet.heap.map(item => ({
                    node: item.value,
                    priority: item.priority,
                })),
                scores: getScores(),
            });

            break;
        }

        for (const neighbor of neighbors) {
            const next = neighbor.node;
            const cost = neighbor.cost;

            const tentativeG =
                gScore.get(current) + cost;

            if (tentativeG < (gScore.get(next) ?? Infinity)) {
                previous[next] = current;
                gScore.set(next, tentativeG);

                const fScore =
                    tentativeG + heuristic(next, end);

                openSet.insert(next, fScore);
            }
        }

        steps.push({
            current,
            neighbors: neighbors.map(n => n.node),
            visited: [...visited],
            openSet: openSet.heap.map(item => ({
                node: item.value,
                priority: item.priority,
            })),
            scores: getScores(),
        });
    }

    // Reconstruct final path.
    const path = [];

    if (found) {
        let current = end;

        while (current !== null) {
            path.unshift(current);
            current = previous[current];
        }
    }

    return {
        traversal,
        steps,
        previous,
        path,
        found,
        cost: found ? gScore.get(end) : Infinity,
    };
}

export default AStar;
