import React, { useState } from 'react'

export default function Q3_ShowHidePassword() {
    const [show, setShow] = useState(false);

    return (
        <div>
            <h2>3. Show and Hide Password</h2>

            <input 
                type={show ? "text" : "password"} 
                placeholder='Enter Password' 
            />

            <button onClick={() => setShow(!show)}>
                {show ? "Hide Password" : "Show Password"}
            </button>
        </div>
    )
}
