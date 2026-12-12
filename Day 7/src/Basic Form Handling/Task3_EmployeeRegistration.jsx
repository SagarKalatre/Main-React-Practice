
import React, { useState } from 'react'

export default function Task3_EmployeeRegistration() {

    const [id, setId] = useState("");
    const [name, setName] = useState("");
    const [department, setDepartment] = useState("");
    const [salary, setSalary] = useState("");
    const [employee, setEmployee] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        setEmployee({
            id: id,
            name: name,
            department: department,
            salary: salary
        });
    };

    return (
        <div className="container mt-5">
            <hr />
            <h2>Employee Registration</h2>

            <form onSubmit={handleSubmit}>
                <input className="form-control mb-3"
                    placeholder="Employee ID"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                    required
                /><br/>
                

                <input className="form-control mb-3"
                    placeholder="Employee Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                /><br/>

                <input className="form-control mb-3"
                    placeholder="Department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    required
                /><br/>

                <input className="form-control mb-3"
                    type="number"
                    placeholder="Salary"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    required
                /><br/>

                <button className="btn btn-primary">Submit</button>
            </form>

            {employee && (
                <div className="card p-3 mt-4">
                    <h3>Employee Details</h3>
                    <p>ID: {employee.id}</p>
                    <p>Name: {employee.name}</p>
                    <p>Department: {employee.department}</p>
                    <p>Salary: ₹{employee.salary}</p>
                </div>
            )}
        </div>
    )
}
