// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import "./App.css";

function App() {
  const items = [1, 3, 4, 5, 6, 24];

  return (
    <>
      <ul
        style={{
          listStyle: "none",
          fontSize: "18pt",
          fontWeight: "bold",
          backgroundColor: "green",
          color: "black",
        }}
      >
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <br />
      <p>{items.length < 4 ? "hello" : "bye"}</p>
    </>
  );
}

export default App;
