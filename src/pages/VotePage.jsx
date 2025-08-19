import React, { useContext } from "react";
import { VoteContext } from "../context/VoteContext";
import "../styles.css";

const candidates = [
  { id: "sathik", name: "Sathik" },
  { id: "mottumari", name: "Mottumari" },
  { id: "saro", name: "Saro" },
  { id: "sundal", name: "Sundal" },
  { id: "samathanam", name: "Samathanam" },
];

export default function VotePage() {
  const { votes, addVote } = useContext(VoteContext);

  // find winner
  const maxVotes = Math.max(...Object.values(votes));
  const winners = Object.keys(votes).filter((key) => votes[key] === maxVotes);

  return (
    <div className="app-container">
      <h1 className="title">🗳️ Voting System</h1>

      <div className="candidates">
        {candidates.map((c) => (
          <div key={c.id} className="card">
            <h2>{c.name}</h2>
            <p>Votes: {votes[c.id]}</p>
            <button onClick={() => addVote(c.id)}>Vote</button>
          </div>
        ))}
      </div>

      <div className="results">
        <h2>📊 Live Results</h2>
        {candidates.map((c) => (
          <p key={c.id}>
            {c.name}: {votes[c.id]} votes
          </p>
        ))}

        <h3 className="winner">
          🏆 Winner:{" "}
          {maxVotes === 0
            ? "No votes yet"
            : winners.length > 1
            ? `Tie between ${winners.join(", ")}`
            : winners[0]}
        </h3>
      </div>
    </div>
  );
}
