
'use client';

import { useState } from 'react';

export default function ProductForm() {
    const [productName, setProductName] = useState('');
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!productName.trim()) {
            setMessage('Product name is required.');
            setMessageType('error');
            return;
        }

        setMessage(`Product "${productName}" added successfully.`);
        setMessageType('success');
        setProductName('');
    };

    return (
        <main>
            <h1>Add Product</h1>

            <form onSubmit={handleSubmit}>
                <label htmlFor="productName">Product Name</label>

                <input
                    id="productName"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                />

                <button type="submit">Add Product</button>
            </form>

            {message && (
                <p role={messageType === 'error' ? 'alert' : 'status'}>
                    {message}
                </p>
            )}
        </main>
    );
}
