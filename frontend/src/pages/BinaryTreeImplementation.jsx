import { useState } from "react";
import "./BinaryTreeImplementation.css";

const sampleTree = {
  value: "A",
  left: {
    value: "B",
    left: { value: "D", left: null, right: null },
    right: { value: "E", left: null, right: null },
  },
  right: {
    value: "C",
    left: { value: "F", left: null, right: null },
    right: null,
  },
};

function findNode(node, value) {
  if (!node) return null;
  if (node.value === value) return node;

  return (
    findNode(node.left, value) ||
    findNode(node.right, value)
  );
}

function insertNode(node, parentValue, newValue, side) {
  if (!node) return node;

  if (node.value === parentValue) {
    if (node[side]) {
      return node;
    }

    return {
      ...node,
      [side]: { value: newValue, left: null, right: null },
    };
  }

  return {
    ...node,
    left: insertNode(node.left, parentValue, newValue, side),
    right: insertNode(node.right, parentValue, newValue, side),
  };
}

function removeNode(node, value) {
  if (!node) return null;
  if (node.value === value) return null;

  return {
    ...node,
    left: removeNode(node.left, value),
    right: removeNode(node.right, value),
  };
}

function countNodes(node) {
  if (!node) return 0;
  return 1 + countNodes(node.left) + countNodes(node.right);
}

function inorder(node, result = []) {
  if (!node) return result;
  inorder(node.left, result);
  result.push(node.value);
  inorder(node.right, result);
  return result;
}

function preorder(node, result = []) {
  if (!node) return result;
  result.push(node.value);
  preorder(node.left, result);
  preorder(node.right, result);
  return result;
}

function postorder(node, result = []) {
  if (!node) return result;
  postorder(node.left, result);
  postorder(node.right, result);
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

    if (current.left) queue.push(current.left);
    if (current.right) queue.push(current.right);
  }

  return result;
}

function BinaryTreeNode({ node, selectedNode }) {
  if (!node) {
    return <li className="binary-tree-item binary-empty-child" />;
  }

  return (
    <li className="binary-tree-item">
      <div
        className={`binary-tree-node ${
          selectedNode === node.value ? "binary-node-selected" : ""
        }`}
      >
        {node.value}
      </div>

      {(node.left || node.right) && (
        <ul className="binary-tree-children">
          <BinaryTreeNode
            node={node.left}
            selectedNode={selectedNode}
          />
          <BinaryTreeNode
            node={node.right}
            selectedNode={selectedNode}
          />
        </ul>
      )}
    </li>
  );
}

export default function BinaryTreeImplementation() {
  const [root, setRoot] = useState(sampleTree);
  const [parentValue, setParentValue] = useState("");
  const [newValue, setNewValue] = useState("");
  const [side, setSide] = useState("left");
  const [searchValue, setSearchValue] = useState("");
  const [selectedNode, setSelectedNode] = useState("");
  const [message, setMessage] = useState("");

  function handleAdd() {
    const parent = parentValue.trim();
    const value = newValue.trim();

    if (!parent || !value) {
      setMessage("Enter both parent and new node values.");
      return;
    }

    if (!findNode(root, parent)) {
      setMessage("Parent node was not found.");
      return;
    }

    if (findNode(root, value)) {
      setMessage("A node with that value already exists.");
      return;
    }

    const parentNode = findNode(root, parent);

    if (parentNode[side]) {
      setMessage(`The ${side} child position is already occupied.`);
      return;
    }

    setRoot(insertNode(root, parent, value, side));
    setMessage(`${value} inserted as the ${side} child of ${parent}.`);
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
      setSelectedNode("");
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
    setSelectedNode("");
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

    setRoot({ value, left: null, right: null });
    setNewValue("");
    setMessage(`Root ${value} created.`);
  }

  function clearTree() {
    setRoot(null);
    setSelectedNode("");
    setMessage("Tree cleared.");
  }

  return (
    <div className="binary-tree-page">
      <h1>Binary Tree Implementation</h1>
      <p className="binary-tree-description">
        A binary tree is a tree data structure in which each node can have
        at most two children: left and right.
      </p>

      <div className="binary-tree-controls">
        <div className="binary-control-card">
          <h3>Create Root / Insert Child</h3>

          {!root ? (
            <div className="binary-input-row">
              <input
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                placeholder="Root value"
              />
              <button onClick={createRoot}>Create Root</button>
            </div>
          ) : (
            <>
              <div className="binary-input-row">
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

              <div className="binary-input-row">
                <select
                  value={side}
                  onChange={(e) => setSide(e.target.value)}
                >
                  <option value="left">Left Child</option>
                  <option value="right">Right Child</option>
                </select>

                <button onClick={handleAdd}>Insert Child</button>
              </div>
            </>
          )}
        </div>

        <div className="binary-control-card">
          <h3>Search / Delete Node</h3>

          <div className="binary-input-row">
            <input
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Enter node value"
            />
          </div>

          <div className="binary-button-row">
            <button onClick={handleSearch}>Search</button>
            <button className="binary-delete-button" onClick={handleDelete}>
              Delete
            </button>
          </div>
        </div>
      </div>

      {message && <p className="binary-tree-message">{message}</p>}

      <section className="binary-visual-card">
        <div className="binary-section-heading">
          <h2>Binary Tree Visualization</h2>
          <button className="binary-clear-button" onClick={clearTree}>
            Clear Tree
          </button>
        </div>

        <div className="binary-tree-canvas">
          {root ? (
            <ul className="binary-tree-root">
              <BinaryTreeNode
                node={root}
                selectedNode={selectedNode}
              />
            </ul>
          ) : (
            <p className="binary-tree-empty">
              Tree is empty. Create a root node.
            </p>
          )}
        </div>

        <p className="binary-node-count">
          Total nodes: {countNodes(root)}
        </p>
      </section>

      <section className="binary-traversal-card">
        <h2>Binary Tree Traversals</h2>
        <p><strong>Inorder:</strong> {inorder(root).join(" → ") || "—"}</p>
        <p><strong>Preorder:</strong> {preorder(root).join(" → ") || "—"}</p>
        <p><strong>Postorder:</strong> {postorder(root).join(" → ") || "—"}</p>
        <p><strong>Level Order:</strong> {levelOrder(root).join(" → ") || "—"}</p>
      </section>
    </div>
  );
}