
import React, { useState } from 'react'

export default function Task1_StudentRegistration() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [address, setAddress] = useState("");

    const [student, setStudent] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        setStudent({
            name: name,
            email: email,
            mobile: mobile,
            address: address
        });
    };

    return (
        <div className="container mt-5">
            <hr />

            <h2>Student Registration Form</h2>

            <form onSubmit={handleSubmit}>

                <div className="mb-3">
                    <label>Student Name</label>
                    <input
                        type="text"
                        className="form-control"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Email</label>
                    <input
                        type="email"
                        className="form-control"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Mobile Number</label>
                    <input
                        type="tel"
                        className="form-control"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Address</label>
                    <textarea
                        className="form-control"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary">
                    Submit
                </button>

            </form>

            {student && (
                <div className="card mt-4 p-3">

                    <h3>Student Details</h3>

                    <p>Name: {student.name}</p>
                    <p>Email: {student.email}</p>
                    <p>Mobile: {student.mobile}</p>
                    <p>Address: {student.address}</p>

                </div>
            )}

        </div>
    )
}
