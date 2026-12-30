import { useState } from "react";
import "./GeneralTreeImplementation.css";

const sampleTree = {
  value: "R",
  children: [
    {
      value: "A",
      children: [],
    },
    {
      value: "B",
      children: [
        {
          value: "D",
          children: [
            { value: "I", children: [] },
            { value: "J", children: [] },
          ],
        },
        { value: "E", children: [] },
      ],
    },
    {
      value: "C",
      children: [
        { value: "F", children: [] },
        { value: "G", children: [] },
      ],
    },
  ],
};

function findNode(node, value) {
  if (!node) return null;
  if (node.value === value) return node;

  for (const child of node.children) {
    const found = findNode(child, value);
    if (found) return found;
  }

  return null;
}

function findParent(node, value, parent = null) {
  if (!node) return null;
  if (node.value === value) return parent;

  for (const child of node.children) {
    const found = findParent(child, value, node);
    if (found) return found;
  }

  return null;
}

function findPath(node, value, path = []) {
  if (!node) return null;

  const currentPath = [...path, node.value];

  if (node.value === value) return currentPath;

  for (const child of node.children) {
    const found = findPath(child, value, currentPath);
    if (found) return found;
  }

  return null;
}

function insertChild(node, parentValue, newValue) {
  if (!node) return node;

  if (node.value === parentValue) {
    return {
      ...node,
      children: [...node.children, { value: newValue, children: [] }],
    };
  }

  return {
    ...node,
    children: node.children.map((child) =>
      insertChild(child, parentValue, newValue)
    ),
  };
}

function removeNode(node, value) {
  if (!node) return null;
  if (node.value === value) return null;

  return {
    ...node,
    children: node.children
      .map((child) => removeNode(child, value))
      .filter(Boolean),
  };
}

function countNodes(node) {
  if (!node) return 0;
  return (
    1 +
    node.children.reduce((total, child) => total + countNodes(child), 0)
  );
}

function treeHeight(node) {
  if (!node) return -1;
  if (node.children.length === 0) return 0;

  return 1 + Math.max(...node.children.map(treeHeight));
}

function leafNodes(node, result = []) {
  if (!node) return result;

  if (node.children.length === 0) {
    result.push(node.value);
    return result;
  }

  node.children.forEach((child) => leafNodes(child, result));
  return result;
}

function internalNodes(node, result = []) {
  if (!node) return result;

  if (node.children.length > 0) {
    result.push(node.value);
    node.children.forEach((child) => internalNodes(child, result));
  }

  return result;
}

function preorder(node, result = []) {
  if (!node) return result;

  result.push(node.value);
  node.children.forEach((child) => preorder(child, result));
  return result;
}

function postorder(node, result = []) {
  if (!node) return result;

  node.children.forEach((child) => postorder(child, result));
  result.push(node.value);
  return result;
}

function levelOrder(root) {
  if (!root) return [];

  const result = [];
  const queue = [root];

  while (queue.length > 0) {
    const current = queue.shift();
    result.push(current.value);
    queue.push(...current.children);
  }

  return result;
}

function GeneralTreeNode({ node, selectedNode, onSelect }) {
  return (
    <li className="general-tree-item">
      <button
        type="button"
        className={`general-tree-node ${
          selectedNode === node.value ? "general-node-selected" : ""
        }`}
        onClick={() => onSelect(node.value)}
      >
        {node.value}
      </button>

      {node.children.length > 0 && (
        <ul className="general-tree-children">
          {node.children.map((child) => (
            <GeneralTreeNode
              key={child.value}
              node={child}
              selectedNode={selectedNode}
              onSelect={onSelect}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function GeneralTreeImplementation() {
  const [root, setRoot] = useState(sampleTree);
  const [parentValue, setParentValue] = useState("");
  const [newValue, setNewValue] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [selectedNode, setSelectedNode] = useState("R");
  const [message, setMessage] = useState("");

  const selected = root ? findNode(root, selectedNode) : null;
  const parent = root && selected ? findParent(root, selected.value) : null;
  const path = root && selected ? findPath(root, selected.value) : null;
  const siblings =
    parent && selected
      ? parent.children
          .filter((child) => child.value !== selected.value)
          .map((child) => child.value)
      : [];

  function handleAdd() {
    const parentName = parentValue.trim();
    const value = newValue.trim();

    if (!parentName || !value) {
      setMessage("Enter both parent and new node values.");
      return;
    }

    if (!findNode(root, parentName)) {
      setMessage("Parent node was not found.");
      return;
    }

    if (findNode(root, value)) {
      setMessage("A node with that value already exists.");
      return;
    }

    setRoot(insertChild(root, parentName, value));
    setSelectedNode(value);
    setMessage(`${value} added as a child of ${parentName}.`);
    setParentValue("");
    setNewValue("");
  }

  function handleSearch() {
    const value = searchValue.trim();

    if (!value) {
      setMessage("Enter a value to search.");
      return;
    }

    if (findNode(root, value)) {
      setSelectedNode(value);
      setMessage(`Node ${value} was found.`);
    } else {
      setMessage(`Node ${value} was not found.`);
    }
  }

  function handleDelete() {
    const value = searchValue.trim();

    if (!value) {
      setMessage("Enter the value of the node to delete.");
      return;
    }

    if (!root || root.value === value) {
      setMessage("The root node cannot be deleted here.");
      return;
    }

    if (!findNode(root, value)) {
      setMessage("Node was not found.");
      return;
    }

    setRoot(removeNode(root, value));
    setSelectedNode(root.value);
    setSearchValue("");
    setMessage(`Node ${value} and its subtree were deleted.`);
  }

  function createRoot() {
    if (root) {
      setMessage("Clear the current tree before creating a new root.");
      return;
    }

    const value = newValue.trim();

    if (!value) {
      setMessage("Enter a value for the root.");
      return;
    }

    setRoot({ value, children: [] });
    setSelectedNode(value);
    setNewValue("");
    setMessage(`Root ${value} created.`);
  }

  function clearTree() {
    setRoot(null);
    setSelectedNode("");
    setMessage("Tree cleared.");
  }

  function resetTree() {
    setRoot(sampleTree);
    setSelectedNode("R");
    setMessage("Sample tree restored.");
  }

  return (
    <div className="general-tree-page">
      <h1>General Tree Implementation</h1>
      <p className="general-tree-description">
        A general tree is a hierarchical data structure where each node can
        have any number of children. Click any node to see its terminologies.
      </p>

      <div className="general-tree-controls">
        <div className="general-control-card">
          <h3>Create Root / Insert Child</h3>

          {!root ? (
            <div className="general-input-row">
              <input
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                placeholder="Root value"
              />
              <button onClick={createRoot}>Create Root</button>
            </div>
          ) : (
            <>
              <div className="general-input-row">
                <input
                  value={parentValue}
                  onChange={(e) => setParentValue(e.target.value)}
                  placeholder="Parent value"
                />
                <input
                  value={newValue}
                  onChange={(e) => setNewValue(e.target.value)}
                  placeholder="New node value"
                />
              </div>

              <button onClick={handleAdd}>Insert Child</button>
            </>
          )}
        </div>

        <div className="general-control-card">
          <h3>Search / Delete Node</h3>

          <div className="general-input-row">
            <input
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Enter node value"
            />
          </div>

          <div className="general-button-row">
            <button onClick={handleSearch}>Search</button>
            <button className="general-delete-button" onClick={handleDelete}>
              Delete
            </button>
          </div>
        </div>
      </div>

      {message && <p className="general-tree-message">{message}</p>}

      <section className="general-visual-card">
        <div className="general-section-heading">
          <h2>General Tree Visualization</h2>
          <div className="general-button-row">
            <button className="general-reset-button" onClick={resetTree}>
              Reset Sample
            </button>
            <button className="general-clear-button" onClick={clearTree}>
              Clear Tree
            </button>
          </div>
        </div>

        <div className="general-tree-canvas">
          {root ? (
            <ul className="general-tree-root">
              <GeneralTreeNode
                node={root}
                selectedNode={selectedNode}
                onSelect={setSelectedNode}
              />
            </ul>
          ) : (
            <p className="general-tree-empty">
              Tree is empty. Create a root node.
            </p>
          )}
        </div>

        <div className="general-tree-stats">
          <p><strong>Total nodes:</strong> {countNodes(root)}</p>
          <p>
            <strong>Total edges:</strong>{" "}
            {root ? countNodes(root) - 1 : 0}
          </p>
          <p><strong>Height of tree:</strong> {root ? treeHeight(root) : "—"}</p>
          <p>
            <strong>Leaf nodes:</strong>{" "}
            {leafNodes(root).join(", ") || "—"}
          </p>
          <p>
            <strong>Internal nodes:</strong>{" "}
            {internalNodes(root).join(", ") || "—"}
          </p>
        </div>
      </section>

      {selected && (
        <section className="general-terminology-card">
          <h2>Terminologies for Node {selected.value}</h2>

          <div className="general-terminology-grid">
            <p>
              <strong>Root:</strong> {root.value}
              {selected.value === root.value ? " (this node is the root)" : ""}
            </p>
            <p><strong>Parent:</strong> {parent ? parent.value : "None"}</p>
            <p>
              <strong>Children:</strong>{" "}
              {selected.children.map((child) => child.value).join(", ") ||
                "None"}
            </p>
            <p><strong>Siblings:</strong> {siblings.join(", ") || "None"}</p>
            <p>
              <strong>Node type:</strong>{" "}
              {selected.children.length === 0
                ? "Leaf node"
                : "Internal node"}
            </p>
            <p><strong>Level:</strong> {path ? path.length - 1 : "—"}</p>
            <p><strong>Height:</strong> {treeHeight(selected)}</p>
            <p>
              <strong>Ancestors:</strong>{" "}
              {path && path.length > 1
                ? path.slice(0, -1).join(" → ")
                : "None"}
            </p>
            <p>
              <strong>Path from root:</strong>{" "}
              {path ? path.join(" → ") : "—"}
            </p>
            <p>
              <strong>Subtree nodes:</strong>{" "}
              {preorder(selected).join(", ")}
            </p>
          </div>
        </section>
      )}

      <section className="general-traversal-card">
        <h2>General Tree Traversals</h2>
        <p><strong>Preorder:</strong> {preorder(root).join(" → ") || "—"}</p>
        <p><strong>Postorder:</strong> {postorder(root).join(" → ") || "—"}</p>
        <p>
          <strong>Level Order:</strong> {levelOrder(root).join(" → ") || "—"}
        </p>
      </section>
    </div>
  );
}
