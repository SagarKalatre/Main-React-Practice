import React, { useState } from 'react'

export default function Funccomp3() {
    const [name, setName] = useState("Sagar");
    const [age, setAge] = useState(21);
    const [city, setCity] = useState("Pune");
  return (
    <div>
      <h2>Func Comp 3</h2>
      <lu>
        <l1>Student Name : {name}</l1><br />
        <l1>Student Age : {age}</l1><br />
        <l1>Student City : {city}</l1><br />
      </lu>
    </div>
  )
}
