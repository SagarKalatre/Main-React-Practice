import React, { useState } from 'react'

export default function Q4_LightDarkMode() {
    const [dark, setDark] = useState(false);

    const style ={
        backgroundColor: dark ? "#222" : "#fff",
        color: dark ? "#fff" : "#222",
        padding: "20px"
    };

    return (
        <div style={style}>
            <h2>4. Light and Dark Mode</h2>

            <h3>{dark ? "Dark Mode" : "Light Mode"}</h3>

            <button onClick={() => setDark(!dark)}>
                Change Theme
            </button>
        </div>
    )
}
