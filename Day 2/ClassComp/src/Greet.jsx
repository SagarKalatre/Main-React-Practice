// import { useState } from "react";

// function Greet() {
//     let name1 ="Sagar";
//     const [name, setName] = useState("Omkar");
//     return (
//         <>
//             {/* <div>Greet {name}</div> */}
//             <h1>Student Name : {name}</h1>
//             <button onClick={()=>
//                 setName("Sagar")
//             }>Change Name</button>
//         </>
//     )
// }

// export default Greet;



import { useState } from "react";

function Greet() {

    const [name, setName] = useState("Sagar Kalatre");
    const [city, setCity] = useState("Chhatrapati Sambhajinagar");

    return (
        <>
            <h2>My Resume</h2>

            <h3>Personal Information</h3>
            <h4>Name : {name}</h4>
            <h4>Age : 22</h4>
            <h4>City : {city}</h4>
            <h4>Mobile : 1234567890</h4>

            <h3>Education</h3>
            <h4>Degree : Bachelor of Information Technology</h4>
            <h4>College : Dr. G. Y. Pathrikar College</h4>
            <h4>CGPA : 8.05</h4>

            <h3>Technical Skills</h3>
            <h4>Java, Spring Boot, React JS, MySQL</h4>

            <h3>Projects</h3>
            <h4>Vehicle Service Center Management System</h4>
            <h4>Smart Campus Management System</h4>

            <button onClick={() => setName("Rahul")}>
                Change Name
            </button>

            <button onClick={() => setCity("Pune")}>
                Change City
            </button>
        </>
    )
}

export default Greet;
