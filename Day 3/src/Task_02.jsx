import React from 'react'
import Result from './ Logical Props/Result';
import ElectricityBill from './ Logical Props/ElectricityBill';
import CartItem from './ Logical Props/CartItem';
import Eligibility from './ Logical Props/Eligibility';
import EmployeeBonus from './ Logical Props/EmployeeBonus';

function Task_02() {
    return (
        <div>

            <h2>Task 2 : Logical Props</h2>
            
            <hr />
            
            <Result
                studentName="Vishal"
                subject1={75}
                subject2={65}
                subject3={80}
            />

            <hr />

            <ElectricityBill
                customerName="Rahul"
                unitsConsumed={150}
            />

            <hr />

            <CartItem
                itemName="Laptop"
                itemPrice={55090}
                quantity={10}
            />

            <hr />

            <Eligibility
                personName="Jeevan"
                age={23}
            />

            <hr />

            <EmployeeBonus
                employeeName="Sagar"
                salary={134000}
                experience={1}
            />

            <hr />
        </div>
    )
}


export default Task_02;
