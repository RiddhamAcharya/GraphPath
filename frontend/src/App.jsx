
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import StackImplementation from "./pages/stackimplementation";
import LinkedListImplementation from "./pages/LinkedListImplementation";
import QueueImplementation from "./pages/QueueImplementation";
import ExplorePage from "./pages/ExplorePage";
import BFSGrid from "./visualization/bfs/grid/bfsgrid";
import DFSGrid from "./visualization/dfs/grid/dfsgrid";
import DFSVisualizer from "./visualization/dfs/graph/dfsvisualizer";
import BFSVisualizer from "./visualization/bfs/graph/bfsvistualizer";
import AStarGraph from "./visualization/astar/graph/AStarGraph";
import TreeImplementation from "./pages/tree/TreeImplementation";
import GeneralTreeImplementation from "./pages/tree/GeneralTreeImplementation";
import BinaryTreeImplementation from "./pages/tree/BinaryTreeImplementation";
import BinarySearchTree from "./pages/tree/BinarySearchTree";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stack" element={<StackImplementation />} />
        <Route path="/linked-list" element={<LinkedListImplementation />} />
        <Route path="/queue" element={<QueueImplementation />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/astarGraph" element={<AStarGraph />} />
        <Route path="/grid" element={<BFSGrid/>}/>
        <Route path="/grid-dfs" element={<DFSGrid/>}/>
        <Route path="/dfs" element={<DFSVisualizer />} />
        <Route path="/bfsGraph" element = {<BFSVisualizer/>}/>
        <Route path="/tree" element={<TreeImplementation />} />
        <Route path="/general-tree" element={<GeneralTreeImplementation />} />
        <Route path="/binary-tree" element={<BinaryTreeImplementation />} />
        <Route path="/binary-search-tree" element={<BinarySearchTree />} />
      </Routes>
    </BrowserRouter>
  );
}
