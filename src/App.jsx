import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import VotePage from "./pages/VotePage";
import ResultsPage from "./pages/ResultsPage";
import { VoteProvider } from "./context/VoteContext";

export default function App() {
  return (
    <VoteProvider>
      <NavBar />
      <div className="container">
        <Routes>
          <Route path="/" element={<VotePage />} />
          <Route path="/results" element={<ResultsPage />} />
        </Routes>
      </div>
    </VoteProvider>
  );
}
