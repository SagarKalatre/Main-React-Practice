
function Employee(props) {
    const annualSalary = props.empSalary * 12;

    return (
        <div>
            <h2>Employee Details</h2>
            <p>Name: {props.empName}</p>
            <p>Monthly Salary: ₹{props.empSalary}</p>
            <p>Department: {props.empDepartment}</p>
            <p>Annual Salary: ₹{annualSalary}</p>
        </div>
    );
}

export default Employee;
