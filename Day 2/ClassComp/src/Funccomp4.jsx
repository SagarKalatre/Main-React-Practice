import React, { useState } from 'react'

const Funccomp4 = () => {
    let [count, setCount] = useState(0);
    return (
        <div>
            <h2>Func Comp 4</h2>
            <button>Count : {count}</button><br />
            <button onClick={() => {
                setCount(count + 1)
            }}>Increment</button><br />

            <button onClick={() => {
                setCount(count - 1)
            }}>Decrement</button><br />

            <button onClick={() => {
                setCount(count = 0)
            }}>Initial State</button><br />
        </div>
    )
}

export default Funccomp4
