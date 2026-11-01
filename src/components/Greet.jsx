import React from "react";
const Greet=()=>{
    //with using jsx
    // return(
    //     <div>
    //         <h1>HELLO MANASA</h1>
    //     </div>
    // )

    //without using jsx
    return React.createElement('div',null,
        //{id:'hello',class:dummyClass},
        React.createElement('h1',null,'hello manasa')
    );

}
export default Greet