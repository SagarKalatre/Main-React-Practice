
import React, { useState } from 'react'

export default function Task9_JobApplication() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [experience, setExperience] = useState("");
    const [skills, setSkills] = useState("");
    const [applicant, setApplicant] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        setApplicant({
            name: name,
            email: email,
            experience: experience,
            skills: skills
        });
    };

    return (
        <div className="container mt-5">
            <hr />
            <h2>Job Application Form</h2>

            <form onSubmit={handleSubmit}>
                <input className="form-control mb-3"
                    placeholder="Applicant Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                /><br/>

                <input className="form-control mb-3"
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                /><br/>

                <input className="form-control mb-3"
                    type="number"
                    placeholder="Experience in Years"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    min="0"
                    required
                /><br/>

                <textarea className="form-control mb-3"
                    placeholder="Enter Your Skills"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    required
                /><br/>

                <button className="btn btn-primary">Apply Now</button>
            </form>

            {applicant && (
                <div className="card p-3 mt-4">
                    <h3>Application Details</h3>
                    <p>Name: {applicant.name}</p>
                    <p>Email: {applicant.email}</p>
                    <p>Experience: {applicant.experience} Years</p>
                    <p>Skills: {applicant.skills}</p>
                </div>
            )}
        </div>
    )
}
