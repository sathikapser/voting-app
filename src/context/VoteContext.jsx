import React, { createContext, useState } from "react";

export const VoteContext = createContext();

const initialVotes = {
  sathik: 0,
  mottumari: 0,
  saro: 0,
  sundal: 0,
  samathanam: 0,
};

export function VoteProvider({ children }) {
  const [votes, setVotes] = useState(initialVotes);

  const addVote = (id) => {
    setVotes((prevVotes) => ({
      ...prevVotes,
      [id]: prevVotes[id] + 1,
    }));
  };

  return (
    <VoteContext.Provider value={{ votes, addVote }}>
      {children}
    </VoteContext.Provider>
  );
}
