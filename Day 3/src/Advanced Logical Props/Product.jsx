import React from 'react'

export default function Product(props) {
    let discountAmount = props.productPrice * props.discountPercentage / 100;

    let finalPrice = props.productPrice - discountAmount;

    let stockStatus;

    if (props.productStock > 0) {
        stockStatus = "In Stock";
    } else {
        stockStatus = "Out Of Stock";
    }

    let ratingStatus;

    if (props.productRating >= 4.5) {
        ratingStatus = "Excellent";
    } else if (props.productRating >= 3) {
        ratingStatus = "Good";
    } else {
        ratingStatus = "Average";
    }

    return (
        <div>
            <h2>Product Dashboard</h2>

            <p>Name : {props.productName}</p>
            <p>Category : {props.productCategory}</p>
            <p>Original Price : {props.productPrice}</p>
            <p>Stock : {props.productStock}</p>
            <p>Rating : {props.productRating}</p>

            <p>Discount : {props.discountPercentage}</p>
            <p>Discount Amount : {discountAmount}</p>
            <p>Final Price : {finalPrice}</p>

            <p>Stock Status : {stockStatus}</p>
            <p>Rating Classification : {ratingStatus}</p>
        </div>
    )
}
