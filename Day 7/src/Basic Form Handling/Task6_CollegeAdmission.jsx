
import React, { useState } from 'react'

export default function Task6_CollegeAdmission() {

    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("");
    const [course, setCourse] = useState("");
    const [percentage, setPercentage] = useState("");
    const [student, setStudent] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        setStudent({
            name: name,
            age: age,
            gender: gender,
            course: course,
            percentage: percentage
        });
    };

    return (
        <div className="container mt-5">
            <hr />
            <h2>College Admission Form</h2>

            <form onSubmit={handleSubmit}>
                <input className="form-control mb-3"
                    placeholder="Student Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                /><br/>

                <input className="form-control mb-3"
                    type="number"
                    placeholder="Age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    min="1"
                    required
                /><br/>

                <select className="form-select mb-3"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    required
                >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>

                <select className="form-select mb-3"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    required
                >
                    <option value="">Select Course</option>
                    <option value="BCA">BCA</option>
                    <option value="BSc">BSc</option>
                    <option value="BTech">BTech</option>
                    <option value="MCA">MCA</option>
                </select><br/>

                <input className="form-control mb-3"
                    type="number"
                    placeholder="Percentage"
                    value={percentage}
                    onChange={(e) => setPercentage(e.target.value)}
                    min="0"
                    max="100"
                    step="0.01"
                    required
                /><br/>

                <button className="btn btn-primary">Submit</button>
            </form>

            {student && (
                <div className="card p-3 mt-4">
                    <h3>Admission Details</h3>
                    <p>Name: {student.name}</p>
                    <p>Age: {student.age}</p>
                    <p>Gender: {student.gender}</p>
                    <p>Course: {student.course}</p>
                    <p>Percentage: {student.percentage}%</p>
                </div>
            )}
        </div>
    )
}
