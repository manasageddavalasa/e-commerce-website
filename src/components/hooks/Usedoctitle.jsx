import React,{useEffect,useState} from 'react'
import Usedoctitle2 from './Usedoctitle2'

function Usedoctitle() {
    const[count,setcount]=useState(0)

    // use customhook by calling another file and then we dont want to include useeffect alsoo
    Usedoctitle2(count)

  return (
    <div>

        <button onClick={()=>setcount(count+1)}>Count - {count}</button>
    </div>
  )
}

export default Usedoctitle