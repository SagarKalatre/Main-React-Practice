import React, { useState } from 'react'

export default function Funccomp5() {
    const [name, setName] = useState("");
    return (
        <div>
            <h2>Func Comp 5</h2>

            Name : <input type="text" onChange={(e) => setName(e.target.value)}></input><br></br><br></br>

            <h2>Welcome : {name}</h2>
        </div>
    )
}
