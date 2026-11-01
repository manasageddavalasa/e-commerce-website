import React ,{useEffect,useState}from 'react'

function Runeffonce() {
    const [x,setX]=useState(0)
    const[y,setY]=useState(0)

    const logmouseposition=e=>{
        console.log('mouse event')
        setX(e.clientX)
        setY(e.clientY)
    }
    
    useEffect(()=>{
     console.log('useeffect called')
     window.addEventListener('mouseover',logmouseposition)
    },[] )
  return (
    <div>
        Hooks X - {x} Y - {y}
    </div>
  )
}

export default Runeffonce