import React from 'react'

export default function UserProfile(props) {
    // Create a UserProfile component that accepts username, email, mobileNumber, and isActive. Display “Active User”
    // when isActive is true; otherwise display “Inactive User”.
    return (
        <div>
            <h2>Student Information</h2>
            <p>Name: {props.username}</p>
            <p>Email: {props.email}</p>
            <p>No: {props.mobileNumber}</p>
            <p>
                Status: {props.isActive ? "Active User" : "Inactive User"}
            </p>
        </div>
    );
}
