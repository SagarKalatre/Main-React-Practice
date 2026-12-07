
function College(props) {
    return (
        <div>
            <h2>College Information</h2>
            <p>College Name: {props.collegeName}</p>
            <p>Location: {props.location}</p>
            <p>Total Students: {props.totalStudents}</p>
        </div>
    );
}

export default College;

