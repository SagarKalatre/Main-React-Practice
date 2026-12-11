import React, { useState } from 'react'

export default function Q14_BankTransaction() {
    const [balance, setBalance] = useState(5000);
    const [amount, setAmount] = useState("");
    const [message, setMessage] = useState("");

    function deposit() {
        const value = Number(amount);

        if (amount === "" || value <= 0) {
            setMessage("Enter valid amount");
            return;
        }

        setBalance(balance + value);
        setMessage("Amount deposited successfully");
        setAmount("");
    }

    function withdraw() {
        const value = Number(amount);

        if (amount === "" || value <= 0) {
            setMessage("Enter valid amount");
        } else if (value > balance) {
            setMessage("Insufficient balance");
        } else {
            setBalance(balance - value);
            setMessage("Amount withdrow successfully");
            setAmount("");
        }
    }

    return (
        <div>
            <h2>14. Bank Transaction</h2>

            <h3>Balance: {balance}</h3>

            <input 
                type="number" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)} 
                placeholder='Enter Amount'
            />

            <button onClick={deposit}>Deposit</button>
            <button onClick={withdraw}>Withdrow</button>

            <p>{message}</p>
        </div>
    )
}
