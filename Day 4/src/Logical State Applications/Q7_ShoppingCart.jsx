import React, { useState } from 'react'

export default function Q7_ShoppingCart() {
    const [quantity, setQuantity] = useState(1);

    const price = 500;
    const total = price * quantity;

    return (
        <div>
            <h2>7. Shopping Cart</h2>

            <h3>Price: {price}</h3>
            <h3>Quantity: {quantity}</h3>
            <h3>Total: {total}</h3>

            {/* <button onClick={() => setQuantity(prev => prev + 1)}>
                Increase
            </button>
            <button onClick={() => setQuantity(prev => Math.max(1, prev - 1))}>
                Decrease
            </button> */}

            <button onClick={() => setQuantity(quantity + 1)}>
                Increase
            </button> 

            <button onClick={() => {setQuantity(Math.max(0, quantity - 1))}}>
                Decrease
            </button>

        </div>
    )
}
