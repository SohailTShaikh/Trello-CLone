import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import BoardsPage from "./pages/BoardsPage";
import BoardDetailsPage from "./pages/BoardDetailsPage";

function App() {
  return (
    <div className="min-h-screen bg-[#1d2125]">
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/boards" />} />
        <Route path="/boards" element={<BoardsPage />} />
        <Route path="/boards/:boardId" element={<BoardDetailsPage />} />
      </Routes>
    </div>
  );
}

export default App;