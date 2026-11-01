import React,{useEffect,useRef} from 'react'

function FocusInput() {

    const inputRef=useRef(null)

    useEffect(()=>{
      //focus the input element by using ref hook
      //1. import useref
      //2. create a ref variable by calling useref and passing in the initial value
      //3. call the focus method on the input element

      inputRef.current.focus()
    },[])
  return (
    <div>
        <input ref={inputRef} type='text'/>
    </div>
  )
}

export default FocusInput