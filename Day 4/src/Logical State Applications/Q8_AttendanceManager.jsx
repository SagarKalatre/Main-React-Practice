import React, { useState } from 'react'

export default function Q8_AttendanceManager() {
    const [present, setPresent] = useState(0);
    const [absent, setAbsent] = useState(0);

    const total = present + absent;

    const percentage = total === 0 ? 0 : (present / total) * 100;
    
    return (
        <div>
            <h2>8. Attendance Manager</h2>

            <h3>Present: {present}</h3>
            <h3>Absent: {absent}</h3>
            <h3>Total: {total}</h3>

            <h3>Attendance: {percentage.toFixed(2)}</h3>

            <button onClick={() => setPresent(present + 1)}>
                Present
            </button>
            <button onClick={() => setAbsent(absent + 1)}>
                Absent
            </button>
        </div>
    )
}
