import React from 'react'

export default function FoodBill(props) {
    // Create a FoodBill component that accepts foodName, foodPrice quantity, and gstPercentage. Calculate the subtotal,
    // GST amount, and final bill amount.
    let subTotal = props.foodPrice * props.quantity;
    let gstAmount = subTotal * props.gstPercentage / 100;
    let finalBill = subTotal + gstAmount;

    return (
        <div>
            <h2>Restaurant Food Bill</h2>

            <p>Food Name : {props.foodName}</p>
            <p>Food Price : {props.foodPrice}</p>
            <p>Quantity : {props.quantity}</p>
            <p>SubTotal : {subTotal}</p>
            <p>GST : {props.gstPercentage}%</p>
            <p>GST Amount : {gstAmount}</p>
            <p>Final Bill : {finalBill}</p>
        </div>
    );
}
