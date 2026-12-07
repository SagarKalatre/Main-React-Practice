import React from 'react'

export default function BankAccount(props) {
    // Create a BankAccount component that accepts accountHolder, accountNumber, and balance. Classify the balance as
    // High Balance (above ■50,000), Medium Balance (■10,000–■50,000), or Low Balance (below ■10,000). Display the
    // account details and classification.
    let status;

    if (props.balance > 50000) {
        status = "High Balance";
    } else if (props.balance >= 10000) {
        status = "Medium Balance";
    } else {
        status = "Low Balance";
    }

    return (
        <div>
            <h2>Bank Acount</h2>

            <p>Account Holder : {props.accountHolder}</p>
            <p>Account Number : {props.accountNumber}</p>
            <p>Balance : {props.balance}</p>
            <p>Classification : {status}</p>

        </div>
    );
}
