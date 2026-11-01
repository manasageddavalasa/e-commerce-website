import React, { Component, useRef,useEffect } from 'react'

class ClassTimer extends Component {
    //point to the interval timer
    
    constructor(props) {
      super(props)
    
      this.state = {
         timer:0
      }
    }
    
//to set and clear intervaltimer we use componentdidmount and component willunmount

componentDidMount(){
    this.interval=setInterval(()=>{
    this.setState(prevState=>({timer:prevState.timer+1}))
    },1000)
}

componentWillUnmount(){
    clearInterval(this.interval)
}
  render() {
    return (
      <div>
         class timer - {this.state.timer}
         <button onClick={()=>clearInterval(this.interval)}>clear timer</button>
      </div>
    )
  }
}

 export default ClassTimer



// /////-----BY USING FUNCTION----//////
// import React, {useEffect,useState,useRef } from 'react'

// function HookTimer(){

//  const[timer,setTimer]=useState(0)
// const intervalRef=useRef()
//  useEffect(()=>{
//       intervalRef.current=setInterval(()=>{
//          setTimer(prevTimer=>prevTimer+1)
//      },1000)
//      return()=>{
//          clearInterval(intervalRef.current)
//      };
//  },[])

//  return(
//      <div>
//          hook timer - {timer}
//            <button onClick={()=>clearInterval(intervalRef.current)}>clear hook timer</button>
//      </div>
//  )
//  }
//  export default HookTimer