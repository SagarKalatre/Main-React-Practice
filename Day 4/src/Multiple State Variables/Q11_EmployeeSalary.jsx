import React, { useState } from 'react'

export default function Q11_EmployeeSalary() {
    const [basic, setBasic] = useState(20000);

    const hra = basic * 0.20;
    const da = basic * 0.10;
    const gross = basic + hra + da;

    return (
        <div>
            <h2>11. Employee Salary</h2>

            <h3>Basic Salary: {basic}</h3>
            <h3>HRA (20%): {hra}</h3>
            <h3>DA (10%): {da}</h3>
            <h3>Gross Salary: {gross}</h3>

            <button onClick={() => setBasic(basic + 1000)}>
                Increase Salary
            </button>
            <button onClick={() => setBasic(Math.max(0, basic - 1000))}>
                Decrease Salary
            </button>
        </div>
    )
}
