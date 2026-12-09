// import React, { useState } from 'react'

// export default function Funccomp6() {
//     const [name, setName] = useState(["Sagar", "Omkar", "Vishal", "Jeevan"]);
//     return (
//         <div>
//             <h2>Func Comp 6</h2>
//             {name.map((ele) => {
//                 return <h3>{ele}</h3>
//             })}
//         </div>
//     )
// }




import React, { useState } from 'react'

export default function Funccomp6() {
    const [name, setName] = useState(["Sagar", "Omkar", "Vishal", "Jeevan", "Ved"]);

    return (
        <div>
            <h2>Func Comp 6</h2>
            {name.map((ele, index) => {
                return <h3 key={index}>{ele}</h3>
            })}
        </div>
    )
}
