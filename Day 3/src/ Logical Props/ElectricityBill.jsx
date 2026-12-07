import React from 'react'

export default function ElectricityBill(props) {
    let rate;

    if (props.unitsConsumed <= 100) {
        rate = 5;
    } else if (props.unitsConsumed <= 200) {
        rate = 7;
    } else {
        rate = 10;
    }

    let bill = props.unitsConsumed * rate;

    return (
        <div>
            <h2>Electricity Bill</h2>

            <p>Customer : {props.customerName}</p>
            <p>Units Consumed : {props.unitsConsumed}</p>
            <p>Rate : {rate} per unit</p>
            <p>Total Bill : {bill}</p>
        </div>
    )
}
