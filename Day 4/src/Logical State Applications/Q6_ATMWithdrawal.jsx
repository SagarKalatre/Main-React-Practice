import React, { useState } from 'react'

export default function Q6_ATMWithdrawal() {
  const [balance, setBalance] = useState(10000);
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  function withdrow() {
    const value = Number(amount);

    if (amount === "" || value <= 0) {
      setMessage("Enter a valid amount");
    } else if (value > balance) {
      setMessage("Insufficient Balance");
    } else {
      setBalance(balance - value);
      setMessage("WIthdrow Successfully");
      setAmount("");
    }
  }

  return (
    <div>
      <h2>6. ATM Withdrawal</h2>

      <h3>Balance: {balance}</h3>

      <input 
        type="number" 
        value={amount} 
        onChange={(e) => setAmount(e.target.value)}  
        placeholder='Enter Amount'
      />

      <button onClick={withdrow}>Withdrow</button>

      <p>{message}</p>
    </div>
  )
}
