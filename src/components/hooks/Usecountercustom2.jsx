import {useState} from 'react'

function Usecountercustom2(initialcount=0,value) {
    const[count,setcount]=useState(0,10)

    const increment=()=>{
        setcount(prevcount=> prevcount+value)
    }
    const decrement=()=>{
        setcount(prevcount=> prevcount-1)
    }
    const reset=()=>{
        setcount(0)
    }
    //using array destructuring
  return [count,increment,decrement,reset]
}

export default Usecountercustom2