
function Student(props) {
    return (
        <div>
            <h2>Student Information</h2>
            <p>Name: {props.studentName}</p>
            <p>Age: {props.studentAge}</p>
            <p>City: {props.studentCity}</p>
        </div>
    );
}

export default Student;
