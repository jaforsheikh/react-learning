import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import Counter from "./counter";
import Batsman from "./batsmas";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  function handleClicked() {
    alert("I am clicked");
  }

  const handleClicked2 = () => {
    alert("I am clicked three");
  };

  return (
    <>
      <h3>Vite + React </h3>
      <Batsman></Batsman>
      <Counter></Counter>
      <button onClick={handleClicked}>Click Me</button>
      <button className="text-white" onClick={handleClicked2}>
        I am here to discuss with you
      </button>
      <button onClick={() => alert("click 4")}>Click Now me</button>
      {/* <button onClick={}></button> */}
    </>
  );
}


export default App;
