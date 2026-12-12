
import React, { useState } from 'react'

export default function Task4_ContactUs() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [thankYou, setThankYou] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        setThankYou("Thank you for contacting us!");

        setName("");
        setEmail("");
        setMessage("");
    };

    return (
        <div className="container mt-5">
            <hr />
            <h2>Contact Us</h2>

            <form onSubmit={handleSubmit}>
                <input className="form-control mb-3"
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                /><br/>

                <input className="form-control mb-3"
                    type="email"
                    placeholder="Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                /><br/>

                <textarea className="form-control mb-3"
                    placeholder="Your Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                /><br/>

                <button className="btn btn-primary">Submit</button>
            </form>

            {thankYou && (
                <h4 className="text-success mt-3">{thankYou}</h4>
            )}
        </div>
    )
}
