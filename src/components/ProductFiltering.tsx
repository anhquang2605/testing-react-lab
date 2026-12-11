
'use client';

import { useState } from 'react';

interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
}

const products: Product[] = [
    { id: 1, name: 'Gaming Mouse', category: 'accessories', price: 29.99 },
    { id: 2, name: 'Mechanical Keyboard', category: 'accessories', price: 79.99 },
    { id: 3, name: 'Gaming Headset', category: 'electronics', price: 59.99 },
    { id: 4, name: 'USB Microphone', category: 'electronics', price: 49.99 },
    { id: 5, name: 'Webcam', category: 'electronics', price: 89.99 },
];

export default function ProductFiltering() {
    const [category, setCategory] = useState('all');

    const filteredProducts =
        category === 'all'
            ? products
            : products.filter((product) => product.category === category);

    return (
        <main>
            <h1>Product Catalog</h1>

            <label htmlFor="category">Category</label>
            <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option value="all">All Categories</option>
                <option value="accessories">Accessories</option>
                <option value="electronics">Electronics</option>
            </select>

            <h2>Products</h2>

            <p>Showing {filteredProducts.length} products</p>

            <ul aria-label="product-list">
                {filteredProducts.map((product) => (
                    <li key={product.id}>
                        {product.name} - ${product.price.toFixed(2)}
                    </li>
                ))}
            </ul>
        </main>
    );
}
