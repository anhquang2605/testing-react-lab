
'use client';

import { useState } from 'react';

interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    stock: number;
}

const initialProducts: Product[] = [
    {
        id: 1,
        name: 'Gaming Mouse',
        category: 'Accessories',
        price: 29.99,
        stock: 15,
    },
    {
        id: 2,
        name: 'Mechanical Keyboard',
        category: 'Accessories',
        price: 79.99,
        stock: 8,
    },
    {
        id: 3,
        name: 'Gaming Headset',
        category: 'Electronics',
        price: 59.99,
        stock: 12,
    },
    {
        id: 4,
        name: 'USB Microphone',
        category: 'Electronics',
        price: 49.99,
        stock: 5,
    },
];

export default function ProductDashboard() {
    const [products, setProducts] = useState(initialProducts);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name
                          .toLowerCase()
                        .includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'all' ||
                                product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });
    return (
        <main>
            <h1>Product Management Dashboard</h1>

            <p>Total Products: {products.length}</p>

            <section aria-label="Product List">
                <h2>Products</h2>

                <ul>
                    {products.map((product) => (
                        <li key={product.id}>
                            <h3>{product.name}</h3>
                            <p>Category: {product.category}</p>
                            <p>Price: ${product.price.toFixed(2)}</p>
                            <p>Stock: {product.stock}</p>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    );
}
