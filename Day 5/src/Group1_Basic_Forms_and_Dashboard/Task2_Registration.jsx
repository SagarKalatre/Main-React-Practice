import React from 'react'

export default function Task2_Registration() {

    return (
        <div>
            <hr />
            <h2>Task 2. Registraction Page</h2>

            <form>
                Full Name<input type='text' placeholder='Enter Full Name' required/><br /><br />
                Email<input type='email' placeholder='Enter Email' required/><br /><br />
                Mobile No<input type='number' placeholder='Enter Mobile No.' required/><br /><br />
                Password<input type='password' placeholder='Enter Password' required/><br /><br />

                <label>Gender :</label>
                <input type='radio' name='gender' /> Male 
                <input type='radio' name='gender' /> Female
                {/* Gender :<input type='radio' name='gender' /> Other */}
                <br /><br />

                <lable>City :</lable>
                <select>
                    <option>Select City</option>
                    <option>Pune</option>
                    <option>Mumbai</option>
                    <option>Nashik</option>
                    <option>Sillod</option>
                    <option>Samabhajinagar</option>
                    <option>Ladsavgi</option>
                </select>
                <br /><br />

                <input type="checkbox" /> Accept Terms and Conditions 
                <br /><br />

                <button type='submit'>Register</button>
                <button type='reset'>Reset</button>
            </form>
        </div>
    )
}
