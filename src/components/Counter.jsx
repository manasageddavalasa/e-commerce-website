import React, { Component } from 'react'

class Counter extends Component {
    constructor(props) {
      super(props)
      this.state = {
         count:0
      }
    }


    increment(){
        // this.setState({     //object
        //    count: this.state.count+1
        // },
        // ()=>{               //set state method
        //     console.log('callback value',this.state.count)
        // })

        this.setState(prevState=>({
            count:prevState.count+1
        }))
        console.log(this.state.count)
    }

    incrementfive(){
        this.increment()
        this.increment()
        this.increment()
        this.increment()
        this.increment()
    }

  render() {
    return (
        <div>
      <div>Count-{this.state.count}</div>
      <button onClick={()=>this.incrementfive()}>increment</button>
      </div>
    )
  }
}

export default Counter