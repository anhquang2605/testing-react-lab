
'use client';

import { useState } from 'react';

interface Product {
  id: number;
  name: string;
  category: string;
}

export default function ProductSearch() {
  const [error, setError] = useState('');
  const [category, setCategory] = useState('all');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    setError('');

    try {
      const params = new URLSearchParams({
        category,
        sort: 'price',
      });

      const response = await fetch(
        `/api/products2?${params.toString()}`
      );

      if (!response.ok) {
        throw new Error('Unable to fetch products');
      }

      const data = await response.json();
      setProducts(data.products);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Product Search</h1>

      <label htmlFor="category">Category</label>

      <select
        id="category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="all">All</option>
        <option value="electronics">Electronics</option>
        <option value="clothing">Clothing</option>
      </select>

      <button onClick={handleSearch}>Search</button>

      {loading && <p>Loading products...</p>}

      {error && <p role="alert">{error}</p>}

      <ul>
        {products.length >= 1 ? products.map((product) => (
          <li key={product.id}>{product.name}</li>
        )) : <p>No products found.</p>}
      </ul>
    </div>
  );
}
