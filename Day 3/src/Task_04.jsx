import React from 'react'
import Grade from './Advanced Logical Props/Grade';
import Greeting from './Advanced Logical Props/Greeting';
import Course from './Advanced Logical Props/Course';
import Recharge from './Advanced Logical Props/Recharge';
import Product from './Advanced Logical Props/Product';

function Task_04() {
    return (
        <div>
            <hr />
            <h2>Task 4 : Advanced Logical Props</h2>

            <hr />

            <Grade
                studentName = "Sagar"
                percentage = {92}
            />

            <hr />

            <Greeting
                username = "Sagar"  
                time = {13}
            />

            <hr />

            <Course
                courseName = "Vishal"
                courseDuration = "6 Months"
                courseFees = {45000}
                courseRating = {4.5}
                courseStatus = "Active"
            />

            <hr />

            <Recharge
                customerName = "Jeevan"
                rechargeAmount = {599}
                validityDays = {84}
                dataPerDay = {2}
            />

            <hr />

            <Product
                productName = "Laptop"
                productCategory = "Electronics"
                productPrice = {67000}
                productStock = {10}
                productRating = {4.7}
                discountPercentage = {10}

            />
        </div>
    )
}

export default Task_04;