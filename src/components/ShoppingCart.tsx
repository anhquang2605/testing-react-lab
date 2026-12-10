'use client';

import { useState } from 'react';

interface Product {
    id: number;
    name: string;
    price: number;
}

const products: Product[] = [
    { id: 1, name: 'Gaming Mouse', price: 29.99 },
    { id: 2, name: 'Mechanical Keyboard', price: 79.99 },
    { id: 3, name: 'Gaming Headset', price: 59.99 },
];

export default function ShoppingCart() {
    const [cart, setCart] = useState<Product[]>([]);

    const addToCart = (product: Product) => {
        setCart((prev) => [...prev, product]);
    };

    const total = cart.reduce((sum, product) => sum + product.price, 0);

    return (
        <main>
            <h1>Pet Store Products</h1>

            <section>
                {products.map((product) => (
                    <div key={product.id}>
                        <h2>{product.name}</h2>
                        <p>${product.price.toFixed(2)}</p>
                        <button onClick={() => addToCart(product)}>
                            Add to Cart
                        </button>
                    </div>
                ))}
            </section>

            <section>
                <h2>Shopping Cart</h2>
                <p>Items in cart: {cart.length}</p>

                {cart.map((product, index) => (
                    <p key={`${product.id}-${index}`}>
                        {product.name} - ${product.price.toFixed(2)}
                    </p>
                ))}

                <p>Total: ${total.toFixed(2)}</p>
            </section>
        </main>
    );
}