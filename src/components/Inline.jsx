import React, { Component } from 'react'
const heading={
    fontSize:'72px',
    color:'blue'
}

export class Inline extends Component {
  render() {
    return (
      <div>
      <h1 className='error'>Error</h1>
      <h1 style={heading}>Inline</h1>
      </div>
    )
  }
}

export default Inline