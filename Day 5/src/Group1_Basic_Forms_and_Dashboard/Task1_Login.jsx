import React, { useState } from 'react'

export default function Task1_Login() {
    const [showPassword, setShowPassword] = useState(false);
    
    // const [email, setEmail] = useState("");
    // const [password, setPassword] = useState("");
    
    // const handleLogin = (e) => {
    //     e.preventDefault();
    //     alert(`Login successfully!\nEmail: ${email}`);
    // };

    return (
        <div>   
            <h2>Task 1. Login Page</h2>

            <form>
                <label>Email : </label>
                <input type="email" placeholder='Enter Email'/><br /><br />

                <label>Password : </label>
                <input type={showPassword ? "text" : "password"} placeholder='Enter Password'/>

                <button type='button' onClick={() => 
                    setShowPassword(!showPassword)}>
                        <i className={showPassword ? "bi bi-eye-slash" : "bi bi-eye"}></i>
                </button><br /><br />

                <input type="checkbox"  />Remember Me
                <br /><br />

                <a href="#forgot">Forgot Password?</a><br /><br />
                
                <button type='submit'>Login</button>
                
            </form>
        </div>
    )
}
