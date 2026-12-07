// import React, { Component } from 'react'

// export class Classcomp2 extends Component {
//     constructor() {
//         super();
//         this.state = {
//             sId : 101,
//             sName : "Sagar",
//             sAge : 22,
//             sNo : 1234567890
//         };
//     }

//     render() {
//     return (
//       <div>
//         <h2>Class Comp 2</h2>
//         {<ul>
//             <l1>Id : {this.state.sId}</l1><br />
//             <l1>Name : {this.state.sName}</l1><br />
//             <l1>Age : {this.state.sAge}</l1><br />
//             <l1>Mobile : {this.state.sNo}</l1><br />
//         </ul>}
//       </div>
//     )
//   }
// }

// export default Classcomp2


import React, { Component } from 'react'

export class Classcomp2 extends Component {
    constructor() {
        super();
        this.state = {
            sName : "Sagar Kalatre",
            sAge : 22,
            sCity : "Chhatrapati Sambhajinagar",
            sNo : 1234567890,
            sEmail : "sagar@example.com",
            sDegree : "Bachelor of Information Technology",
            sCollege : "Dr. G. Y. Pathrikar College",
            sCGPA : 8.05,
            sSkills : "Java, Spring Boot, React JS, MySQL",
            sProject : "Vehicle Service Center Management System",
            sCertification : "Java Backend Development Course"
        };
    }

    render() {
    return (
      <div>
        <h1>Class Comp 2</h1>
        <h2>My Resume</h2>
        <ul>
            <li>Name : {this.state.sName}</li><br />
            <li>Age : {this.state.sAge}</li><br />
            <li>City : {this.state.sCity}</li><br />
            <li>Mobile : {this.state.sNo}</li><br />
            <li>Email : {this.state.sEmail}</li><br />
            <li>Degree : {this.state.sDegree}</li><br />
            <li>College : {this.state.sCollege}</li><br />
            <li>CGPA : {this.state.sCGPA}</li><br />
            <li>Skills : {this.state.sSkills}</li><br />
            <li>Project : {this.state.sProject}</li><br />
            <li>Certification : {this.state.sCertification}</li><br />
        </ul>
      </div>
    )
  }
}

export default Classcomp2
