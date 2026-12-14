
import React, { useState } from 'react';

export default function StudentCRUD() {

    const [students, setStudents] = useState([
        { id: 1, name: "Sagar", email: "sagar@gmail.com", city: "Pune" },
        { id: 2, name: "Rahul", email: "rahul@gmail.com", city: "Mumbai" }
    ]);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [city, setCity] = useState("");
    const [editId, setEditId] = useState(null);

    // CREATE + UPDATE
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name || !email || !city) {
            alert("Please fill all fields");
            return;
        }

        if (editId !== null) {

            const updatedStudents = students.map((student) =>
                student.id === editId
                    ? { ...student, name, email, city }
                    : student
            );

            setStudents(updatedStudents);
            setEditId(null);

        } else {

            const newStudent = {
                id: students.length > 0
                    ? Math.max(...students.map(student => student.id)) + 1
                    : 1,
                name,
                email,
                city
            };

            setStudents([...students, newStudent]);
        }

        setName("");
        setEmail("");
        setCity("");
    };

    // UPDATE - Load data into form
    const handleEdit = (student) => {
        setName(student.name);
        setEmail(student.email);
        setCity(student.city);
        setEditId(student.id);
    };

    // DELETE
    const handleDelete = (id) => {
        const filteredStudents = students.filter(
            (student) => student.id !== id
        );

        setStudents(filteredStudents);
    };

    return (
        <div style={{ padding: "30px" }}>

            <h2>Student Management System</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Enter City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />

                <button type="submit">
                    {editId !== null ? "Update Student" : "Add Student"}
                </button>

            </form>

            <hr />

            <h3>Student List</h3>

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>City</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>

                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                            <td>{student.city}</td>

                            <td>
                                <button onClick={() => handleEdit(student)}>
                                    Edit
                                </button>

                                <button onClick={() => handleDelete(student.id)}>
                                    Delete
                                </button>
                            </td>

                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
}
