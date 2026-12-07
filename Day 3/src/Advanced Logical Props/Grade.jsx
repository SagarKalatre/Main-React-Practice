import React from 'react'

export default function Grade(props) {
    let grade;
    if (props.percentage < 0 || props.percentage > 100) {
        grade = "Invalid Percentage";
    } else if (props.percentage >= 90) {
        grade = "A+";
    } else if (props.percentage >= 80) {
        grade = "A";
    } else if (props.percentage >= 70) {
        grade = "B";
    } else if (props.percentage >= 60) {
        grade = "C";
    } else if (props.percentage >= 35) {
        grade = "D";
    } else {
        grade = "Fail";
    }

    return (
        <div>
            <h2>Student Grade</h2>

            <p>Name : {props.studentName}</p>
            <p>Percentage : {props.percentage}</p>
            <p>Grade : {grade}</p>
        </div>
    );
}
