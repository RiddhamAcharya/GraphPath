
import { useState } from "react";
import "./BinarySearchTree.css";

const createSampleTree = () => ({
  value: 50,
  left: {
    value: 30,
    left: { value: 20, left: null, right: null },
    right: { value: 40, left: null, right: null },
  },
  right: {
    value: 70,
    left: { value: 60, left: null, right: null },
    right: { value: 80, left: null, right: null },
  },
});

function insertNode(root, value) {
  if (!root) {
    return { value, left: null, right: null };
  }

  if (value < root.value) {
    root.left = insertNode(root.left, value);
  } else if (value > root.value) {
    root.right = insertNode(root.right, value);
  }

  return root;
}

function searchNode(root, value) {
  if (!root) return false;
  if (root.value === value) return true;

  if (value < root.value) {
    return searchNode(root.left, value);
  }

  return searchNode(root.right, value);
}

function findMinimum(root) {
  while (root.left) {
    root = root.left;
  }
  return root;
}

function deleteNode(root, value) {
  if (!root) return null;

  if (value < root.value) {
    root.left = deleteNode(root.left, value);
  } else if (value > root.value) {
    root.right = deleteNode(root.right, value);
  } else {
    // Case 1: No child
    if (!root.left && !root.right) {
      return null;
    }

    // Case 2: Only one child
    if (!root.left) return root.right;
    if (!root.right) return root.left;

    // Case 3: Two children
    const successor = findMinimum(root.right);
    root.value = successor.value;
    root.right = deleteNode(root.right, successor.value);
  }

  return root;
}

function inorder(root, result = []) {
  if (root) {
    inorder(root.left, result);
    result.push(root.value);
    inorder(root.right, result);
  }
  return result;
}

function preorder(root, result = []) {
  if (root) {
    result.push(root.value);
    preorder(root.left, result);
    preorder(root.right, result);
  }
  return result;
}

function postorder(root, result = []) {
  if (root) {
    postorder(root.left, result);
    postorder(root.right, result);
    result.push(root.value);
  }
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

function cloneTree(root) {
  if (!root) return null;

  return {
    value: root.value,
    left: cloneTree(root.left),
    right: cloneTree(root.right),
  };
}

function TreeNode({ node, highlighted }) {
  if (!node) {
    return <li className="bst-empty-node" />;
  }

  return (
    <li className="bst-node">
      <div
        className={`bst-circle ${
          highlighted === node.value ? "bst-highlight" : ""
        }`}
      >
        {node.value}
      </div>

      {(node.left || node.right) && (
        <ul className="bst-children">
          <TreeNode node={node.left} highlighted={highlighted} />
          <TreeNode node={node.right} highlighted={highlighted} />
        </ul>
      )}
    </li>
  );
}

function BinarySearchTree() {
  const [tree, setTree] = useState(createSampleTree);
  const [value, setValue] = useState("");
  const [highlighted, setHighlighted] = useState(null);
  const [message, setMessage] = useState(
    "Sample Binary Search Tree loaded."
  );
  const [traversalResult, setTraversalResult] = useState(null);

  const getNumber = () => {
    if (value.trim() === "") {
      setMessage("Please enter a number.");
      return null;
    }

    const number = Number(value);

    if (!Number.isFinite(number)) {
      setMessage("Please enter a valid number.");
      return null;
    }

    return number;
  };

  const handleInsert = () => {
    const number = getNumber();
    if (number === null) return;

    if (searchNode(tree, number)) {
      setMessage(`${number} already exists in the BST.`);
      return;
    }

    const updatedTree = cloneTree(tree);
    setTree(insertNode(updatedTree, number));
    setHighlighted(number);
    setMessage(`${number} inserted successfully.`);
    setTraversalResult(null);
    setValue("");
  };

  const handleSearch = () => {
    const number = getNumber();
    if (number === null) return;

    const found = searchNode(tree, number);

    setHighlighted(found ? number : null);
    setMessage(
      found
        ? `${number} was found in the BST.`
        : `${number} was not found in the BST.`
    );
  };

  const handleDelete = () => {
    const number = getNumber();
    if (number === null) return;

    if (!searchNode(tree, number)) {
      setMessage(`${number} does not exist in the BST.`);
      return;
    }

    const updatedTree = cloneTree(tree);
    setTree(deleteNode(updatedTree, number));
    setHighlighted(null);
    setMessage(`${number} deleted successfully.`);
    setTraversalResult(null);
    setValue("");
  };

  const handleTraversal = (type) => {
    let result = [];

    if (type === "Inorder") result = inorder(tree);
    if (type === "Preorder") result = preorder(tree);
    if (type === "Postorder") result = postorder(tree);
    if (type === "Level Order") result = levelOrder(tree);

    setTraversalResult({ type, result });
    setHighlighted(null);
  };

  const handleClear = () => {
    setTree(null);
    setHighlighted(null);
    setTraversalResult(null);
    setMessage("Tree cleared. Create a root by inserting a number.");
  };

  const handleReset = () => {
    setTree(createSampleTree());
    setHighlighted(null);
    setTraversalResult(null);
    setValue("");
    setMessage("Sample Binary Search Tree restored.");
  };

  return (
    <div className="bst-page">
      <div className="bst-header">
        <h1>Binary Search Tree</h1>
        <p>
          A Binary Search Tree is a binary tree where smaller values
          are placed on the left and greater values are placed on the right.
        </p>
      </div>

      <div className="bst-rule">
        <div>
          <strong>Left Child</strong>
          <span>Smaller value</span>
        </div>
        <div>
          <strong>Root</strong>
          <span>Current node</span>
        </div>
        <div>
          <strong>Right Child</strong>
          <span>Greater value</span>
        </div>
      </div>

      <div className="bst-controls">
        <h2>BST Operations</h2>

        <input
          type="number"
          placeholder="Enter a number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />

        <div className="bst-buttons">
          <button onClick={handleInsert}>Insert</button>
          <button onClick={handleSearch}>Search</button>
          <button onClick={handleDelete}>Delete</button>
          <button className="bst-clear" onClick={handleClear}>
            Clear Tree
          </button>
          <button className="bst-reset" onClick={handleReset}>
            Reset Sample
          </button>
        </div>

        <p className="bst-message">{message}</p>
      </div>

      <div className="bst-visualization">
        <h2>Tree Visualization</h2>

        {tree ? (
          <div className="bst-tree-container">
            <ul className="bst-root">
              <TreeNode node={tree} highlighted={highlighted} />
            </ul>
          </div>
        ) : (
          <p className="bst-empty-message">
            The tree is empty. Insert a number to create the root.
          </p>
        )}
      </div>

      <div className="bst-traversals">
        <h2>Tree Traversals</h2>

        <div className="bst-buttons">
          <button onClick={() => handleTraversal("Inorder")}>
            Inorder
          </button>
          <button onClick={() => handleTraversal("Preorder")}>
            Preorder
          </button>
          <button onClick={() => handleTraversal("Postorder")}>
            Postorder
          </button>
          <button onClick={() => handleTraversal("Level Order")}>
            Level Order
          </button>
        </div>

        {traversalResult && (
          <div className="bst-result">
            <strong>{traversalResult.type} Traversal:</strong>
            <p>{traversalResult.result.join(" → ") || "Empty tree"}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default BinarySearchTree;
