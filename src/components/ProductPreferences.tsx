
'use client';

import { useState } from 'react';

export interface Product {
    id: number;
    name: string;
    price: number;
    gaming: boolean;
    wireless: boolean;
}

export const products: Product[] = [
    { id: 1, name: 'Gaming Mouse', price: 29.99, gaming: true, wireless: true },
    { id: 2, name: 'Mechanical Keyboard', price: 79.99, gaming: true, wireless: false },
    { id: 3, name: 'Office Mouse', price: 19.99, gaming: false, wireless: true },
    { id: 4, name: 'USB Microphone', price: 49.99, gaming: false, wireless: false },
];

export default function ProductPreferences() {
    const [gaming, setGaming] = useState(false);
    const [wireless, setWireless] = useState(false);
    const [sort, setSort] = useState('default');

    const filteredProducts = products
        .filter((product) => !gaming || product.gaming)
        .filter((product) => !wireless || product.wireless)
        .sort((a, b) => {
            if (sort === 'price-low') return a.price - b.price;
            if (sort === 'price-high') return b.price - a.price;
            return a.id - b.id;
        });

    return (
        <main>
            <h1>Product Preferences</h1>

            <section>
                <h2>Filter by Features</h2>

                <label>
                    <input
                        type="checkbox"
                        checked={gaming}
                        onChange={(e) => setGaming(e.target.checked)}
                    />
                    Gaming
                </label>

                <label>
                    <input
                        type="checkbox"
                        checked={wireless}
                        onChange={(e) => setWireless(e.target.checked)}
                    />
                    Wireless
                </label>
            </section>

            <section>
                <h2>Sort by Price</h2>

                <label>
                    <input
                        type="radio"
                        name="sort"
                        value="default"
                        checked={sort === 'default'}
                        onChange={(e) => setSort(e.target.value)}
                    />
                    Default
                </label>

                <label>
                    <input
                        type="radio"
                        name="sort"
                        value="price-low"
                        checked={sort === 'price-low'}
                        onChange={(e) => setSort(e.target.value)}
                    />
                    Price: Low to High
                </label>

                <label>
                    <input
                        type="radio"
                        name="sort"
                        value="price-high"
                        checked={sort === 'price-high'}
                        onChange={(e) => setSort(e.target.value)}
                    />
                    Price: High to Low
                </label>
            </section>

            <section>
                <h2>Products</h2>

                <p>Showing {filteredProducts.length} products</p>

                <ul id="product-list">
                    {filteredProducts.map((product) => (
                        <li key={product.id}>
                            {product.name} - ${product.price.toFixed(2)}
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    );
}
