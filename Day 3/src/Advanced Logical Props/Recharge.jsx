import React from 'react'

export default function Recharge(props) {
    // Create a Recharge component that accepts customerName, rechargeAmount, validityDays, and dataPerDay. Classify
    // the plan as Premium (above ■500), Standard (■200–■500 inclusive), or Basic (below ■200). Calculate total data as
    // dataPerDay × validityDays.
    let plan;

    if (props.rechargeAmount > 500) {
        plan = "Premium";
    } else if (props.rechargeAmount >= 200) {
        plan = "Standard";
    } else {
        plan = "Basic";
    }

    let totalData = props.dataPerDay * props.validityDays;

    return (
        <div>
            <h2>Mobile Recharge Details</h2>

            <p>Customer : {props.customerName}</p>
            <p>Reacharge Amount : {props.rechargeAmount}</p>
            <p>Validity : {props.validityDays}</p>
            <p>Data Per Day : {props.dataPerDay}</p>
            <p>Total Data : {totalData} GB</p>
            <p>Plan : {plan}</p>
        </div>
    )
}
