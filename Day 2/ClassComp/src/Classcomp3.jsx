import React, { Component } from 'react'

export class Classcomp3 extends Component {
    constructor() {
        super();
        this.state = {
            count : 0
        };
    }

    render() {
    return (
      <div>
        <h2>Class Comp 3</h2>
            <button>Count : {this.state.count}</button><br />
            <button onClick={
                () =>{
                    this.setState({count : this.state.count + 1})
                }
            }>Increment</button><br />
            <button onClick={
                () => {
                    this.setState({count : this.state.count - 1})
                }
            }>Decrement</button><br />
        
      </div>
    )
  }
}

export default Classcomp3
