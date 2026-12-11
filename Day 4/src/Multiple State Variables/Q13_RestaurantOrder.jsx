import React, { useState } from 'react'

export default function Q13_RestaurantOrder() {
    const [pizza, setPizza] = useState(0);
    const [burger, setBurger] = useState(0);
    const [sandwich, setSandwich] = useState(0);

    const total = pizza * 200 + burger * 100 + sandwich * 80;

    return (
        <div>
            <h2>13. Restaurant Order</h2>

            <h3>Pizza 200 | Quantity: {pizza}</h3>
            <button onClick={() => setPizza(pizza + 1)}>Add Pizza</button>
            <button onClick={() => setPizza(Math.max(0, pizza - 1))}>Remove Pizza</button>
            
            <h3>Burger 100 | Quantity: {burger}</h3>
            <button onClick={() => setBurger(burger + 1)}>Add Burger</button>
            <button onClick={() => setBurger(Math.max(0, burger - 1))}>Remove Burger</button>
            
            <h3>Pizza 80 | Quantity: {sandwich}</h3>
            <button onClick={() => setSandwich(sandwich + 1)}>Add Sandwich</button>
            <button onClick={() => setSandwich(Math.max(0, sandwich - 1))}>Remove Sandwich</button>

            <h2>Total Bill: {total}</h2>
        </div>
    )
}
