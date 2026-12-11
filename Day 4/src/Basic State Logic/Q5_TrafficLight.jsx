import React, { useState } from 'react'

export default function Q5_TrafficLight() {
    const [signal, setSignal] = useState("Red");

    function changeSignal() {
        if (signal === "Red") {
            setSignal("Green");
        } else if (signal === "Green") {
            setSignal("Yellow");
        } else {
            setSignal("Red");
        }
    }

    const colors = {
        Red: "red",
        Green: "green",
        Yellow: "yellow",
    }

    return (
        <div>
            <h2>5. Traffic Light Controller</h2>

            <h3 style={{color: colors[signal] }}>
                {signal}
            </h3>

            <button onClick={changeSignal}>
                Next Signal
            </button>
        </div>
    )
}
