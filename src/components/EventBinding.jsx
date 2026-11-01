import React, { Component } from 'react'

 class EventBinding extends Component {
    constructor(props) {
      super(props)
     
      this.state = {
         message:'hello'
      }
      this.clickHandler=this.clickHandler.bind(this)
    }

    clickHandler(){
        this.setState({
            message:'good bye'
        })


        console.log(this)
    }
  render() {
    return (             //diff approaches to binding event handlers
      <div>            
        <div>{this.state.message}</div>
        <button onClick={this.clickHandler.bind(this)}>click</button>
        <button onClick={this.clickHandler}>click</button>
        <button onClick={this.clickHandler}>click</button>

      </div>
    )
  }
}

export default EventBinding