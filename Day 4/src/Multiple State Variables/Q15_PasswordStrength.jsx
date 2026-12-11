import React, { useState } from 'react'

export default function Q15_PasswordStrength() {
    const [password, setPassword] = useState("");

    const length = password.length;

    let strength = "Not Entered";

    if (length > 0 && length < 5) {
        strength = "Week";
    } else if (length >= 5 && length <= 8) {
        strength = "Medium";
    } else if (length > 8) {
        strength = "Strong";
    }

    return (
        <div>
            <h2>15. Password Strength Checker</h2>

            <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder='Enter Password'
            />

            <h3>Length: {length}</h3>
            <h3>Strength: {strength}</h3>

            <button onClick={() => setPassword("")}>
                Clear
            </button>
        </div>
    )
}
