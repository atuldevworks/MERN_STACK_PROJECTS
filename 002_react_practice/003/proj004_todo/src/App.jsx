// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import { useState } from "react";

import "./App.css";

import Mp from "./UiBtns";

import logo from "./assets/Logos/logo01.png";

// import {Button} from 'bootstrap'
import "bootstrap/dist/css/bootstrap.min.css";



// import axios from 'axios'

function App() {
  // const [count, setCount] = useState(0)

  const [cnt, fn01] = useState(0);

  function Inc() {
    fn01(cnt + 1);
  }

  function Desc() {
    if (cnt == 0) {
      return;
    } else {
      fn01(cnt - 1);
    }
  }

  function Rst() {
    fn01(0);
  }

  return (
    <>
      <h1>counter application</h1>
      <p>Count : {cnt}</p>
      <Mp func={Inc} txt="Incrase" cls="btn btn-primary col-2 m-2 w-5"></Mp>
      <Mp func={Desc} txt="Descrese" cls="btn btn-danger col-2 m-2 w-5"></Mp>
      <Mp func={Rst} txt="Reset" cls="btn btn-success col-2 m-2 w-5"></Mp>

      <br />
      <img src={logo} alt="" />
    </>
  );
}

export default App;
