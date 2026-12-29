
import React, { useState } from "react";
import "./TreeImplementation.css";

import BinaryTreeImplementation from "./tree/BinaryTreeImplementation";
import BinarySearchTree from "./tree/BinarySearchTree";

function TreeImplementation() {
  const [selectedType, setSelectedType] = useState("binary-tree");

  return (
    <div className="tree-page">
      <header className="tree-header">
        <h1>Tree Implementation</h1>

        <p>
          Explore tree terminologies and operations through interactive
          visualizations: root, parent, child, siblings, leaf and internal
          nodes, level, height, and traversals.
        </p>

        <div className="tree-selector">
          <label htmlFor="tree-type">Choose Implementation</label>

          <select
            id="tree-type"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="binary-tree">Binary Tree</option>
            <option value="binary-search-tree">Binary Search Tree</option>
          </select>
        </div>
      </header>

      {selectedType === "binary-tree" && <BinaryTreeImplementation />}

      {selectedType === "binary-search-tree" && <BinarySearchTree />}
    </div>
  );
}

export default TreeImplementation;
