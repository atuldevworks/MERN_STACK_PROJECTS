

import { useState } from 'react'
import './App.css'

import Nao from './Parent'

function App() {

  let x=2

  const [xx,fun1]=useState(1)

  function  incrementTest(){
    x++;
    fun1(xx+3)
    console.log(x)
  }
  
  return (
    <>
      <Nao name="atul kumar" roll={2238}></Nao>

      <br />
        <button onClick={incrementTest}>Click to increase x</button>
      <br />

      {x}
      <br />
      {xx}

      

    </>
  )
}

export default App
