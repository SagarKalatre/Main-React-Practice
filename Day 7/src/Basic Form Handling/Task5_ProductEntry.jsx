
import React, { useState } from 'react'

export default function Task5_ProductEntry() {

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [quantity, setQuantity] = useState("");
    const [product, setProduct] = useState(null);

    const total = Number(price) * Number(quantity);

    const handleSubmit = (e) => {
        e.preventDefault();

        setProduct({
            name: name,
            price: price,
            quantity: quantity,
            total: total
        });
    };

    return (
        <div className="container mt-5">
            <hr />
            <h2>Product Entry Form</h2>

            <form onSubmit={handleSubmit}>
                <input className="form-control mb-3"
                    placeholder="Product Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                /><br/>

                <input className="form-control mb-3"
                    type="number"
                    placeholder="Product Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    min="0.01"
                    step="0.01"
                    required
                /><br/>

                <input className="form-control mb-3"
                    type="number"
                    placeholder="Quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    min="1"
                    required
                /><br/>

                <h5>Total Price: ₹{total.toFixed(2)}</h5>

                <button className="btn btn-primary mt-2">Submit</button>
            </form>

            {product && (
                <div className="card p-3 mt-4">
                    <h3>Product Details</h3>
                    <p>Name: {product.name}</p>
                    <p>Price: ₹{product.price}</p>
                    <p>Quantity: {product.quantity}</p>
                    <h5>Total Amount: ₹{product.total.toFixed(2)}</h5>
                </div>
            )}
        </div>
    );
}
