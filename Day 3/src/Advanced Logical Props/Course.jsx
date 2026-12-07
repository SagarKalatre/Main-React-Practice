import React from 'react'

export default function Course(props) {
    let discount = 0;

    if (props.courseStatus === "Active") {
        discount = props.courseFees * 15 / 100;
    }

    let finalFees = props.courseFees - discount;

    return (
        <div>
            <h2>Online Course Details</h2>

            <p>Course Name : {props.courseName}</p>
            <p>Duration : {props.courseDuration}</p>
            <p>Original Fees : {props.courseFees}</p>
            <p>Rating : {props.courseRating}</p>
            <p>Status : {props.courseStatus}</p>
            <p>Discount : {discount}</p>
            <p>Final Fees : {finalFees}</p>
        </div>
    )
}
