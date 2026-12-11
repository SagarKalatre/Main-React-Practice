import React, { useState } from 'react'

export default function Q9_MobileRecharge() {
    const [balance, setBalance] = useState(0);
    
    return (
        <div>
            <h2>9. Mobile Reacharge</h2>

            <h3>Balance: {balance}</h3>

            <button onClick={() => setBalance(balance + 99)}>
                99
            </button>
            <button onClick={() => setBalance(balance + 199)}>
                199
            </button>
            <button onClick={() => setBalance(balance + 299)}>
                299
            </button>
            <button onClick={() => setBalance(balance + 499)}>
                499
            </button>
        </div>
    )
}
