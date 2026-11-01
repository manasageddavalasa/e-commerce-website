//complex method by using complex state and action as objects
import React,{useReducer} from 'react'

const initialState = {
    firstcounter:0,
    secondcounter:10
}
const reducer = (state,action)=>{
    switch(action.type){
        case 'increment':
            return {...state,firstcounter:state.firstcounter+action.value} 
        case 'decrement':
            return {...state,firstcounter:state.firstcounter-action.value}
        
            case 'increment2':
                return {...state,secondcounter:state.secondcounter+action.value} 
            case 'decrement2':
                return {...state,secondcounter:state.secondcounter-action.value}
                
        case 'reset':
            return initialState
        default:
            return state
    }

}

function Reducer2() {
    const[count,dispatch]=useReducer(reducer,initialState)
  return (
    <div>
        <div>firstcounter={count.firstcounter}</div>
        <div>secondcounter={count.secondcounter}</div>
        <button onClick={()=>dispatch({type:'increment',value:1})}>Increment</button>
        <button onClick={()=>dispatch({type:'decrement' , value:1})}>Decrement</button>
        <button onClick={()=>dispatch({type:'increment',value:5})}>Increment5</button>
        <button onClick={()=>dispatch({type:'decrement' , value:5})}>Decrement5</button>

        <div>
        <button onClick={()=>dispatch({type:'increment2',value:1})}>Increment counter2</button>
        <button onClick={()=>dispatch({type:'decrement2' , value:1})}>Decrement counter2</button>
        <button onClick={()=>dispatch({type:'reset'})}>Reset</button>
    </div>
    </div>
  )
}

export default Reducer2