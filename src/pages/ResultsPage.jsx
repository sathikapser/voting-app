import { useContext } from "react";
import { VoteContext } from "../context/VoteContext";

const ResultsPage = () => {
  const { votes, getLeadingCandidate } = useContext(VoteContext);

  return (
    <div className="container">
      <h2>Results</h2>

      {Object.keys(votes).map((candidate) => (
        <div key={candidate} className="candidate-card">
          <h3>{candidate}</h3>
          <p>Total Votes: {votes[candidate]}</p>
        </div>
      ))}

      <p className="leading">
        Leading Candidate: {getLeadingCandidate()}
      </p>
    </div>
  );
};

export default ResultsPage;
