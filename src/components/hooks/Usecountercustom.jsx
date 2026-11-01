import React ,{useState}from 'react'
import Usecountercustom2 from './Usecountercustom2'
//custom hook
function Usecountercustom() {
   const[count,increment,decrement,reset]=Usecountercustom2(0,10)
  return (
    <div>
          <h2>Count={count}</h2>
          <button onClick={increment}>Increment</button>
          <button onClick={decrement}>Decrement</button>
          <button onClick={reset}>Reset</button>
    </div>
  )
}

export default Usecountercustom