import { useState } from "react";

export default function Batsman() {
  let [runs, setRuns] = useState(0);
  const handleSingles = () => {
    const updateRuns = runs + 1;
    setRuns(updateRuns);
  };
  const handleSix = () => {
    const updatedRuns = runs + 6;
    setRuns(updatedRuns);
  };
  const handleFour = () => {
    const updatedRuns = runs + 4;
    setRuns(updatedRuns);
  };
  return (
    <div>
      <h3>Player: Bangladeshi Cricketer</h3>
      <h1>Score: {runs}</h1>
      <button onClick={handleSingles}>Singles</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}>Six</button>
    </div>
  );
}
