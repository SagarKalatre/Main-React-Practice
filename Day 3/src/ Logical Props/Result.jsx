import React from 'react'

export default function Result(props) {
    let total = props.subject1 + props.subject2 + props.subject3;
    let percentage = total / 3;

    let result = 
            props.subject1 >= 35 &&
            props.subject2 >= 35 &&
            props.subject3 >= 35;

    return (
        <div>
            <h2>Student Result</h2>

            <p>Name : {props.studentName}</p>
            <p>Total Marks : {total} / 300</p>
            <p>Percentage : {percentage.toFixed(2)}</p>
            <p>Result : {result ? "Pass" : "Fail"}</p>
        </div>
    )
}
