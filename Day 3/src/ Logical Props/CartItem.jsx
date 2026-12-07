import React from 'react'

export default function CartItem(props) {
    let totalPrice = props.itemPrice * props.quantity;
    return (
        <div>
            <h2>Shopping Cart</h2>
            <p>Item : {props.itemName}</p>
            <p>Price : {props.itemPrice}</p>
            <p>Quantity : {props.quantity}</p>
            <p>Total Price : {totalPrice}</p>
        </div>
    )
}
