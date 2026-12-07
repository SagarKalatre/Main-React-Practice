import React from 'react'

export default function Greeting(props) {
    let message;

    if (props.time < 12) {
        message = "Good Morning";
    } else if (props.time < 16) {
        message = "Good Afternoon";
    } else {
        message = "Good Night";
    }

    return (
        <div>
            <h2>User Greeting</h2>

            <p>Username : {props.username}</p>
            <p>Time : {props.time}:00</p>
            <h3>{message}</h3>
        </div>
    );
}
