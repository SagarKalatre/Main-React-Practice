import React, { useState } from 'react'

export default function Q1_DigitalCounter() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h1>Task 1. Digital Counter</h1>

            <h3>Count : {count}</h3>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
            <button onClick={() => setCount(0)}>
                Reset
            </button>
            <button onClick={() => setCount(Math.max(0, count - 1))}>
                Decrement
            </button>
        </div>
    )
}
