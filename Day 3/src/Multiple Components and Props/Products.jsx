import React from 'react'

export default function Products(props) {
    return (
        <div>  
            <h2>Product Details</h2>

            <p>Product Name : {props.productName}</p>
            <p>Price : {props.price}</p>
        </div>
    )
}
