import React, { Component } from 'react'

 class Clickcounter extends Component {


  render() {
    const{count,incrementCount}=this.props
    return <button onClick={incrementCount}>clicked {count} times</button>
    
  }
}

export default Clickcounter