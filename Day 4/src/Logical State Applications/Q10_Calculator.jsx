import React, { useState } from 'react'

export default function Q10_Calculator() {
    const [nums1, setNums1] = useState("");
    const [nums2, setNums2] = useState("");
    const [reuslt, setResult] = useState("");

    function calculate(operator) {
        const a = Number(nums1);
        const b = Number(nums2);

        if (nums1 === "" || nums2 === "") {
            setResult("Enter both numbers")
            return;
        }

        if (operator === "+") setResult(a + b);
        else if (operator === "-") setResult(a - b);
        else if (operator === "*") setResult(a * b);
        else if (operator === "/") {
            setResult(b === 0 ? "Cannot divide by zero " : a / b);
        }
    }
    
    return (
        <div>
            <h2>10. Simple Calculator</h2>

            <input 
                type="number" 
                value={nums1}    
                onChange={(e) => setNums1(e.target.value)}
                placeholder="First Number"
            />

            <input 
                type="number" 
                value={nums2}    
                onChange={(e) => setNums2(e.target.value)}
                placeholder="Second Number"
            />
            <br />

            <button onClick={() => calculate("+")}>Addition</button>
            <button onClick={() => calculate("-")}>Subtraction</button>
            <button onClick={() => calculate("*")}>Multiplication</button>
            <button onClick={() => calculate("/")}>Division</button>

            <h3>Result: {reuslt}</h3>
        </div>
    )
}
