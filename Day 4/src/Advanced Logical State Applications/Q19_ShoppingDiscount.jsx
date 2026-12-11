import { useState } from "react";

function Q19_ShoppingDiscount() {
    const products = [
        { name: "Laptop", price: 50000 },
        { name: "Mobile", price: 20000 },
        { name: "Headphones", price: 2000 },
        { name: "Keyboard", price: 1000 }
    ];

    const [cart, setCart] = useState([]);

    const total = cart.reduce(
        (sum, product) => sum + product.price,
        0
    );

    let discount = 0;

    if (total >= 5000 && total <= 20000) {
        discount = 5;
    } else if (total > 20000) {
        discount = 10;
    }

    const discountAmount = total * discount / 100;
    const payable = total - discountAmount;

    function addProduct(product) {
        setCart([...cart, product]);
    }

    return (
        <div>
            <h2>19. Shopping Discount System</h2>

            <h3>Products</h3>

            {products.map((product) => (
                <div key={product.name}>
                    {product.name} - ₹{product.price}

                    <button onClick={() => addProduct(product)}>
                        Add to Cart
                    </button>
                </div>
            ))}

            <h3>Cart Total: ₹{total}</h3>
            <h3>Discount: {discount}%</h3>
            <h3>Discount Amount: ₹{discountAmount}</h3>
            <h2>Final Payable: ₹{payable}</h2>
        </div>
    );
}

export default Q19_ShoppingDiscount;