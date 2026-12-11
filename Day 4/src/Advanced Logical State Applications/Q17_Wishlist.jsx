import { useState } from "react";

function Q17_Wishlist() {
    const products = [
        "Laptop",
        "Mobile",
        "Headphones",
        "Keyboard",
        "Mouse"
    ];

    const [wishlist, setWishlist] = useState([]);

    function addToWishlist(product) {
        if (!wishlist.includes(product)) {
            setWishlist([...wishlist, product]);
        }
    }

    function removeFromWishlist(product) {
        setWishlist(wishlist.filter((item) => item !== product));
    }

    return (
        <div>
            <h2>17. E-commerce Wishlist</h2>

            <h3>Products</h3>

            {products.map((product) => (
                <div key={product}>
                    {product}

                    <button onClick={() => addToWishlist(product)}>
                        Add to Wishlist
                    </button>
                </div>
            ))}

            <h3>My Wishlist</h3>

            {wishlist.map((product) => (
                <div key={product}>
                    {product}

                    <button onClick={() => removeFromWishlist(product)}>
                        Remove
                    </button>
                </div>
            ))}
        </div>
    );
}

export default Q17_Wishlist;