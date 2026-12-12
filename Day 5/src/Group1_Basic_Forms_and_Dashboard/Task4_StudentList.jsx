
import React, { useState } from 'react'

export default function Task4_StudentList() {

    const [search, setSearch] = useState("");

    const [students, setStudents] = useState([
        { id: 1, name: "Sagar", email: "sagar@gmail.com", city: "Pune", course: "Java" },
        { id: 2, name: "Priya", email: "priya@gmail.com", city: "Mumbai", course: "React" },
        { id: 3, name: "Amit", email: "amit@gmail.com", city: "Nashik", course: "Python" },
        { id: 4, name: "Sneha", email: "sneha@gmail.com", city: "Pune", course: "Java" }
    ]);

    const deleteStudent = (id) => {
        setStudents(students.filter(student => student.id !== id));
    };

    const addStudent = () => {
        setStudents([...students, {
            id: students.length + 1,
            name: "New Student",
            email: "new@gmail.com",
            city: "Pune",
            course: "Java"
        }]);
    };

    const editStudent = (id) => {
        const name = prompt("Enter New Name");

        if (name && name.trim()) {
            setStudents(students.map(student =>
                student.id === id
                    ? { ...student, name: name.trim() }
                    : student
            ));
        }
    };

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <hr />

            <h2>Task 4. Student List</h2>

            <button onClick={addStudent}>
                <i className="bi bi-plus-circle"></i> Add Student
            </button>

            <br /><br />

            <input
                type="text"
                placeholder="Search Student by Name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <br /><br />

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>City</th>
                        <th>Course</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredStudents.length > 0 ? (
                        filteredStudents.map(student => (
                            <tr key={student.id}>
                                <td>{student.id}</td>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.city}</td>
                                <td>{student.course}</td>

                                <td>
                                    <button onClick={() => editStudent(student.id)}>
                                        <i className="bi bi-pencil-square"></i> Edit
                                    </button>

                                    <button onClick={() => deleteStudent(student.id)}>
                                        <i className="bi bi-trash"></i> Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6">No Students Found!</td>
                        </tr>
                    )}
                </tbody>

            </table>

            <br />

            <button disabled>Previous</button>
            <button>1</button>
            <button>2</button>
            <button>Next</button>

        </div>
    )
}
