import React, { Component } from 'react'

export class UserGreeting extends Component {
    constructor(props) {
      super(props)
    

      //1.if/else method


//       this.state = {
//          isLoggedIn:false
//       }
//     }
//   render() {
//     if(this.state.isLoggedIn){
//         return<div>welcome manasa</div>
//     }else{
//         return<div>welcome guest</div>
//     }
    // return (
    //   <div>welcome manasa</div>
    // )


    //2.element variables method
this.state={
    isLoggedIn:true
}
    }
    render() {
        // let message
        //     if(this.state.isLoggedIn){
        //        message= <div>welcome manasa</div>
        //     }else{
        //         message=<div>welcome guest</div>
        //     }
        //     return  <div>{message}</div>



        //3.ternary conditional operator
        // return(
        //     this.state.isLoggedIn?
        //     <div>welcome manasa</div>:
        //     <div>welcome guest</div>
        // )



        //4.short circuit approach
      return  this.state.isLoggedIn && <div>welcome manasa</div>
  }

}
export default UserGreeting