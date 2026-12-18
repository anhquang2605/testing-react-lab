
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
            {/* Filter product by category */}
            <div>
                <label htmlFor="search">Search Products:</label>
                <input
                    id="search"
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by product name..."
                />

                <label htmlFor="category">Filter by Category:</label>
                <select
                    id="category"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                >
                    <option value="all">All Categories</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Electronics">Electronics</option>
                </select>
            </div>

            <p>Total Products: {products.length}</p>
            <p>Showing {filteredProducts.length} products</p>
            <section aria-label="Product List">
                <h2>Products</h2>

                <ul>
                    {filteredProducts.map((product) => (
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
