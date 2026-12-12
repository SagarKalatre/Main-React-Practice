
import React, { useState } from 'react'

export default function Task7_Feedback() {

    const [feedback, setFeedback] = useState("");

    return (
        <div className="container mt-5">
            <hr />
            <h2>Feedback Form</h2>

            <textarea
                className="form-control"
                rows="5"
                placeholder="Enter your feedback..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                maxLength="200"
            /><br/>

            <h5 className="mt-3">
                Characters: {feedback.length}/200
            </h5>

            {feedback.length === 200 && (
                <p className="text-danger">
                    Maximum 200 characters allowed!
                </p>
            )}
        </div>
    )
}
