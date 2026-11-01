import React,{useState} from 'react'
import Runeffonce from './Runeffonce'

function Mousecontainer() {
    const[display,setDisplay]=useState(true)
  return (
    <div>
        <button onClick={()=>setDisplay(!display)}>Toggle Display</button>
        {display && <Runeffonce/>}
    </div>
  )
}

export default Mousecontainer