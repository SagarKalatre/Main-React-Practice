import React from 'react'
import Student from './Basic Props/Student';
import Employee from './Basic Props/Employee';
import Product from './Basic Props/Product';
import College from './Basic Props/College';
import UserProfile from './Basic Props/UserProfile';

function Task_01() {
    return (
        <div>

            <h2>Task 1 : Basic Props</h2>
            
            <hr />

            <Student
                studentName="Sagar"
                studentAge={22}
                studentCity="Chhatrapati Sambhajinagar"
            />

            <hr />

            <Employee
                empName="Rahul"
                empSalary={25000}
                empDepartment="IT"
            />

            <hr />

            <Product
                productName="Laptop"
                productPrice={50000}
                productBrand="Dell"
            />

            <hr />

            <College
                collegeName="MGM University"
                location="Chhatrapati Sambhajinagar"
                totalStudents={5000}
            />

            <hr />

            <UserProfile
                username="Sagar Kalatre"
                email="sagar@gmail.com"
                mobileNumber="1234567890"
                isActive={true}
            />

            <hr />
        </div>
    )
}


export default Task_01;
