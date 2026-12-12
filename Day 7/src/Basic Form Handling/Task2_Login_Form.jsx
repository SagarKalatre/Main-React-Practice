import React from 'react'
import { useState } from 'react'

export default function Task2_Login_Form() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = (e) => {
        e.preventDefault()

        if (username === "" || password === "") {
            setMessage("Please enter unsername and password!");
        } else {
            setMessage("Login Seccessfully!");
        }
    };
    
    return (
        <div>
            <hr />
            <h2>Login Form</h2>

            <form onSubmit={handleLogin}>
                <div className='mb-3'>
                    <label>Username</label>
                    <input 
                        type='text'
                        className='form-control'
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>
                <div className='mg-3'>
                    <label>Password</label>
                    <input
                        type='text'
                        className='form-control'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button type='submit' className='btn btn-primary'>
                    Login    
                </button>
            </form>

            {message && (
                <h4 className='mt-3'>{message}</h4>
            )}
        </div>
    )
}
