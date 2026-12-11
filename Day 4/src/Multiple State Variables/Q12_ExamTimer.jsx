import React, { useState } from 'react'

export default function Q12_ExamTimer() {
    const [time, setTime] = useState(60);
    const [started, setStarted] = useState(false);

    function decreaseTime() {
        if (started && time > 0) {
            setTime(time - 1);
        }
    }

    function resrt() {
        setTime(60);
        setStarted(false);
    }

    return (
        <div>
            <h2>12. Online Exam Timer</h2>

            <h3>
                {time === 0 ? "Time Up!" : `Remaining Time : ${time} Minutes`}
            </h3>

            <button 
                onClick={() => setStarted(true)}
                disabled={started || time === 0}
            >
                Start
            </button>
            <button 
                onClick={decreaseTime}
                disabled={!started || time === 0}
            >
                Decrease 1 Minutes
            </button>

            <button onClick={resrt}>
                Reset
            </button>
        </div>
    )
}
