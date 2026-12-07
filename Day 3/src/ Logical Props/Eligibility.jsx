import React from 'react'

export default function Eligibility(props) {
    let status = props.age >= 18
            ? "Eligiable for voting"
            : "Not eligiable";

    return (
        <div>
            <h2>Voting Eligibility</h2>

            <p>Name : {props.personName}</p>
            <p>Age : {props.age}</p>
            <p>Status : {status}</p>
        </div>
    )
}
