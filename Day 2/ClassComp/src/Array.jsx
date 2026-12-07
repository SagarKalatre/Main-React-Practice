import React, { Component } from 'react'

export default class Array extends Component {
    constructor() {
        super();
        this.state = {
            name : ["Sagar", "Omkar", "Vishal", "Jeevan"]
        }
    }
  render() {
    return (
      <div><br />
        <h2>Array Component</h2>

        {
            this.state.name.map((ele, index) => {
                return <p>{ele}</p>
            })
        }
      </div>
    )
  }
}
