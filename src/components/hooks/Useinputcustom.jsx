import React, { useState } from 'react'
import Useinputcustom2 from './Useinputcustom2'
function Useinputcustom() {
 //   const [firstname, setfirstname] = useState("")
  //  const [lastname, setlastname] = useState("")

   const[firstname,bindfirstname,resetfirstname]= Useinputcustom2("")
   const[lastname,bindlastname,resetlastname]= Useinputcustom2("")

    const submithandler=e=>{
        //to stop the page refreshing we use preventdefault
    e.preventDefault()
    alert(`hello ${firstname} ${lastname}`)
    resetfirstname()
    resetlastname()
    }
    return (
        <div>
            <form onSubmit={submithandler}>
                <div>
                    <label>Firstname</label>
                    <input 
                    {...bindfirstname}
                    // value={firstname}
                    //  onChange={e => setfirstname(e.target.value)}
                      type="text" />
                </div>
                <div>
                    <label>Lastname</label>
                    <input
                    //  value={lastname}
                    //  onChange={e => setlastname(e.target.value)}
                    {...bindlastname}
                    type="text" />
                </div>
                <button>Submit</button>
            </form>
        </div>
    )
}

export default Useinputcustom