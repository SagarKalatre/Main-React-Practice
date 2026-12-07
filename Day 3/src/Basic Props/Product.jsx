
function Product(props) {
    const discountPrice = props.productPrice -
                         (props.productPrice * 10 / 100);

    return (
        <div>
            <h2>Product Information</h2>
            <p>Name: {props.productName}</p>
            <p>Price: ₹{props.productPrice}</p>
            <p>Brand: {props.productBrand}</p>
            <p>Price After 10% Discount: ₹{discountPrice}</p>
        </div>
    );
}

export default Product;
