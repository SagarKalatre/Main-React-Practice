import React from 'react'

export default function Students(props) {
    return (
        <div>
            <h2>Student Information</h2>

            <p>Name : {props.name}</p>
            <p>Roll No : {props.rollNumber}</p>
            <p>Percentage : {props.percentage}%</p>
        </div>
    );
}
