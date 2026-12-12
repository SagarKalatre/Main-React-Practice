
import React, { useState } from 'react'

export default function Task8_MobileRecharge() {

    const [mobile, setMobile] = useState("");
    const [amount, setAmount] = useState("");
    const [message, setMessage] = useState("");
    const [recharge, setRecharge] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!/^[0-9]{10}$/.test(mobile)) {
            setMessage("Please enter a valid 10-digit mobile number!");
            setRecharge(null);
        }
        else {
            setMessage("Recharge Successful!");

            setRecharge({
                mobile: mobile,
                amount: amount
            });
        }
    };

    return (
        <div className="container mt-5">
            <hr />
            <h2>Mobile Recharge Form</h2>

            <form onSubmit={handleSubmit}>
                <input className="form-control mb-3"
                    type="text"
                    placeholder="Mobile Number"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    maxLength="10"
                    required
                /><br/>

                <input className="form-control mb-3"
                    type="number"
                    placeholder="Recharge Amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    min="1"
                    required
                /><br/>

                <button className="btn btn-primary">Recharge</button>
            </form>

            {message && <h5 className="mt-3">{message}</h5>}

            {recharge && (
                <div className="card p-3 mt-3">
                    <h3>Recharge Details</h3>
                    <p>Mobile: {recharge.mobile}</p>
                    <p>Amount: ₹{recharge.amount}</p>
                </div>
            )}
        </div>
    )
}
