
'use client';

import { useState } from 'react';

export default function DeleteProduct() {
    const [showModal, setShowModal] = useState(false);
    const [deleted, setDeleted] = useState(false);

    const handleDelete = () => {
        setDeleted(true);
        setShowModal(false);
    };

    return (
        <main>
            <h1>Product Management</h1>

            {!deleted && (
                <div>
                    <p>Gaming Mouse - $29.99</p>

                    <button onClick={() => setShowModal(true)}>
                        Delete Product
                    </button>
                </div>
            )}

            {deleted && (
                <p role="status">
                    Product deleted successfully.
                </p>
            )}

            {showModal && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="dialog-title"
                >
                    <h2 id="dialog-title">Confirm Deletion</h2>

                    <p>Are you sure you want to delete this product?</p>

                    <button onClick={handleDelete}>
                        Confirm Delete
                    </button>

                    <button onClick={() => setShowModal(false)}>
                        Cancel
                    </button>
                </div>
            )}
        </main>
    );
}
