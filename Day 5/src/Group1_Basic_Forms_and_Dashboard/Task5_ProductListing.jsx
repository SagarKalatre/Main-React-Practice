import React, { useState } from 'react'

export default function Task5_ProductListing() {

    const [cart, setCart] = useState(0);
    const [wishlist, setWishlist] = useState([]);

    const products = [
        { id: 1, name: "Laptop", price: 55000, category: "Electronics" },
        { id: 2, name: "Headphones", price: 2500, category: "Audio" },
        { id: 3, name: "Smart Watch", price: 4000, category: "Accessories" },
        { id: 4, name: "Camera", price: 35000, category: "Electronics" },
        { id: 5, name: "Shoes", price: 3000, category: "Fashion" },
        { id: 6, name: "Backpack", price: 1800, category: "Accessories" },
        { id: 7, name: "Mobile", price: 22000, category: "Electronics" },
        { id: 8, name: "Sunglasses", price: 1500, category: "Fashion" }
    ];

    const addToWishlist = (id) => {
        if (wishlist.includes(id)) {
            setWishlist(wishlist.filter(item => item !== id));
        } else {
            setWishlist([...wishlist, id]);
        }
    };

    return (
        <div>
            <h1>Task 5. Product Listing</h1>

            <h3>Cart Items : {cart}</h3>

            {products.map(product => (
                <div key={product.id}>
                    <h3>{product.name}</h3>

                    <p>Price : ₹{product.price}</p>
                    <p>Category : {product.category}</p>

                    <button onClick={() => setCart(cart + 1)}>
                        Add to Cart
                    </button>

                    <button onClick={() => addToWishlist(product.id)}>
                        <i className={wishlist.includes(product.id) ? "bi bi-heart-fill" : "bi bi-heart"}></i>
                        Wishlist
                    </button>

                    <hr />
                </div>
            ))}
        </div>
    )
}