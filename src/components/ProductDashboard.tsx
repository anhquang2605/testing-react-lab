
'use client';

import { useEffect, useState } from 'react';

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
    const [formError, setFormError] = useState('');
    const [formSuccess, setFormSuccess] = useState('');
    const [newProduct, setNewProduct] = useState({
        name: '',
        category: 'Accessories',
        price: '',
        stock: '',
    });
    const [editingProductId, setEditingProductId] = useState<number | null>(null);
    const [editProduct, setEditProduct] = useState({
        name: '',
        category: 'Accessories',
        price: '',
        stock: '',
    });
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [isDeleting, setIsDeleting] = useState<boolean>(false);
    const [isDeleteConfirmed, setIsDeleteConfirmed] = useState<boolean>(false);
    const [message, setMessage] = useState<string>('');

    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name
                          .toLowerCase()
                        .includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'all' ||
                                product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });
    const handleEditProduct = (product:Product) => {
        setEditingProductId(product.id);

        setEditProduct({
            name: product.name,
            category: product.category,
            price: String(product.price),
            stock: String(product.stock),
        });
    }
    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();
        setFormError('');
        setFormSuccess('');

        if (!newProduct.name.trim()) {
            setFormError('Product name is required.');
            return;
        }

        if (newProduct.price === '' || Number(newProduct.price) < 0) {
            setFormError('Please enter a valid price.');
            return;
        }

        if (
            newProduct.stock === '' ||
            !Number.isInteger(Number(newProduct.stock)) ||
            Number(newProduct.stock) < 0
        ) {
            setFormError('Please enter a valid stock quantity.');
            return;
        }

        const product = {
            id: Date.now(),
            name: newProduct.name.trim(),
            category: newProduct.category,
            price: Number(newProduct.price),
            stock: Number(newProduct.stock),
        };

        setProducts((prev) => [...prev, product]);

        setFormSuccess(`${product.name} was added successfully.`);

        setNewProduct({
            name: '',
            category: 'Accessories',
            price: '',
            stock: '',
        });
    }
    const toggleDeleteForm = (id:number) => {//turn on the form
        setIsDeleting(true);
        setDeletingId(id);
    }
    const handleDeletion = () => {
        if(deletingId !== null){
            const list = [...products];
            const newList = list.filter((value:Product) => {
                return value.id !== deletingId
            })
            const product = getProductById(deletingId);
            if(product !== undefined) {
                setMessage(`${product.name} Deleted successfully`)
            }

            setIsDeleteConfirmed(false);
            setIsDeleting(false);
            setDeletingId(null);
            setProducts(newList);
        }
    }
    const getProductById = (id: number) => {
        const daProduct = products.find((v:Product) => {
           return v.id === id
        })
        console.log(daProduct);
        return daProduct;
    }
    
    return (
        <main>
            <h1>Product Management Dashboard</h1>
            <form
                onSubmit={handleSubmit}
                noValidate
            >
                <h2>Add New Product</h2>

                <label htmlFor="product-name">Product Name:</label>
                <input
                    id="product-name"
                    value={newProduct.name}
                    onChange={(e) =>
                        setNewProduct({ ...newProduct, name: e.target.value })
                    }
                />

                <label htmlFor="product-category">Category:</label>
                <select
                    id="product-category"
                    value={newProduct.category}
                    onChange={(e) =>
                        setNewProduct({ ...newProduct, category: e.target.value })
                    }
                >
                    <option value="Accessories">Accessories</option>
                    <option value="Electronics">Electronics</option>
                </select>

                <label htmlFor="product-price">Price:</label>
                <input
                    id="product-price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={newProduct.price}
                    onChange={(e) =>
                        setNewProduct({ ...newProduct, price: e.target.value })
                    }
                />

                <label htmlFor="product-stock">Stock:</label>
                <input
                    id="product-stock"
                    type="number"
                    min="0"
                    step="1"
                    value={newProduct.stock}
                    onChange={(e) =>
                        setNewProduct({ ...newProduct, stock: e.target.value })
                    }
                />

                <button type="submit">Add Product</button>
                {formError && (
                    <p role="alert" id="alert-m">{formError}</p>
                )}

                {formSuccess && (
                    <p role="status">{formSuccess}</p>
                )}
            </form>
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
                    <option value="Electr0onics">Electronics</option>
                </select>
            </div>

            <p id="total-product-no">Total Products: {products.length}</p>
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
                            <button onClick={()=>{
                                handleEditProduct(product)
                            }}>Edit</button>
                            <button onClick={()=>{
                                toggleDeleteForm(product.id);
                            }}>
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            </section>
            {editingProductId !== null && (
            <form
                id = "edit-product-form"
                onSubmit={(e) => {
                    e.preventDefault();

                    if (!editProduct.name.trim()) return;

                    setProducts((prev) =>
                        prev.map((product) =>
                            product.id === editingProductId
                                ? {
                                    ...product,
                                    name: editProduct.name.trim(),
                                    category: editProduct.category,
                                    price: Number(editProduct.price),
                                    stock: Number(editProduct.stock),
                                }
                                : product
                        )
                    );

                    setEditingProductId(null);
                }}
            >
                <h2>Edit Product</h2>

                <label htmlFor="edit-name">Product Name:</label>
                <input
                    id="edit-name"
                    value={editProduct.name}
                    onChange={(e) =>
                        setEditProduct({
                            ...editProduct,
                            name: e.target.value,
                        })
                    }
                />

                <label htmlFor="edit-category">Category:</label>
                <select
                    id="edit-category"
                    value={editProduct.category}
                    onChange={(e) =>
                        setEditProduct({
                            ...editProduct,
                            category: e.target.value,
                        })
                    }
                >
                    <option value="Accessories">Accessories</option>
                    <option value="Electronics">Electronics</option>
                </select>

                <label htmlFor="edit-price">Price:</label>
                <input
                    id="edit-price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={editProduct.price}
                    onChange={(e) =>
                        setEditProduct({
                            ...editProduct,
                            price: e.target.value,
                        })
                    }
                />

                <label htmlFor="edit-stock">Stock:</label>
                <input
                    id="edit-stock"
                    type="number"
                    min="0"
                    step="1"
                    value={editProduct.stock}
                    onChange={(e) =>
                        setEditProduct({
                            ...editProduct,
                            stock: e.target.value,
                        })
                    }
                />

                <button type="submit">Save Changes</button>

                <button
                    type="button"
                    onClick={() => setEditingProductId(null)}
                >
                    Cancel
                </button>
            </form>
        )}
        {
            isDeleting && deletingId !== null && 
            <div>
                <p>
                    {
                        `would you like to delete product ${getProductById(deletingId)?.name}?`
                    }
                </p>
                <button onClick={()=>{
                   handleDeletion()
                }}>
                    Confirm Delete
                </button>
                <button onClick={()=>{
                    setIsDeleting(false);
                    setDeletingId(null);
                }}>
                    Cancel Delete
                </button>
            </div>
        }
        {
            <div id="message-displayer">
                {message}
            </div>
        }
        </main>
    );
}
