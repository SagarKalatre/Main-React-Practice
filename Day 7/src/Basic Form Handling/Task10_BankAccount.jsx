
import React, { useState } from 'react'

export default function Task10_BankAccount() {

    const [name, setName] = useState("");
    const [accountType, setAccountType] = useState("");
    const [deposit, setDeposit] = useState("");
    const [message, setMessage] = useState("");
    const [account, setAccount] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (Number(deposit) <= 0) {
            setMessage("Initial deposit must be greater than zero!");
            setAccount(null);
        }
        else {
            setMessage("Account Created Successfully!");

            setAccount({
                name: name,
                accountType: accountType,
                deposit: deposit
            });
        }
    };

    return (
        <div className="container mt-5">
            <hr />
            <h2>Bank Account Opening Form</h2>

            <form onSubmit={handleSubmit}>
                <input className="form-control mb-3"
                    placeholder="Account Holder Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                /><br/>

                <select className="form-select mb-3"
                    value={accountType}
                    onChange={(e) => setAccountType(e.target.value)}
                    required
                >
                    <option value="">Select Account Type</option>
                    <option value="Savings">Savings Account</option>
                    <option value="Current">Current Account</option>
                </select><br/>

                <input className="form-control mb-3"
                    type="number"
                    placeholder="Initial Deposit"
                    value={deposit}
                    onChange={(e) => setDeposit(e.target.value)}
                    step="0.01"
                    required
                /><br/>

                <button className="btn btn-primary">Open Account</button>
            </form>

            {message && <h5 className="mt-3">{message}</h5>}

            {account && (
                <div className="card p-3 mt-3">
                    <h3>Account Details</h3>
                    <p>Account Holder: {account.name}</p>
                    <p>Account Type: {account.accountType}</p>
                    <p>Initial Deposit: ₹{account.deposit}</p>
                </div>
            )}
            <hr />
        </div>
    )
}
