import React from 'react'

export default function Vehicle(props) {
    // Create an App parent component and a reusable Vehicle child component. Pass different vehicle details:
    // vehicleName, company, price, and fuelType. Display information for three vehicles.
    
    return (
        <div>
            <h2>Vehicle Information</h2>

            <p>Vehicle Name : {props.vehicleName}</p>
            <p>Company : {props.company}</p>
            <p>Price : {props.price}</p>
            <p>Fuel Type : {props.fuelType}</p>
        </div>
    )
}
