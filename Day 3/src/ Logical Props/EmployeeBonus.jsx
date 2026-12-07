import React from 'react'

export default function EmployeeBonus(props) {
    // Create an EmployeeBonus component that accepts employeeName, salary, and experience. Apply a 20% bonus for
    // experience above 5 years, 10% for 3–5 years, and 5% for less than 3 years. Display the bonus and salary including
    // bonus.
    let bounsPercentage;

    if (props.experience > 5) {
        bounsPercentage = 20;
    } else if (props.experience >= 3) {
        bounsPercentage = 10;
    } else {
        bounsPercentage = 5;
    }

    let bouns = props.salary * bounsPercentage / 100;
    let totalSalary = props.salary + bouns;

    return (
        <div>
            <h2>Employee Bonus Details</h2>

            <p>Name : {props.employeeName}</p>
            <p>Salary : {props.salary}</p>
            <p>Experience : {props.experience} years</p>
            <p>Bonus : {bounsPercentage}</p>
            <p>Bonus Amount : {bouns}</p>
            <p>Salary Including Bonus : {totalSalary}</p>
        </div>
    )
}
