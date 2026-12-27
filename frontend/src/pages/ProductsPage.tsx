import { useState, type FormEvent } from "react";
import { formatPrice, type Product } from "../types";

type Props = {
    products: Product[];
    onCreate: (product: Omit<Product, "_id">) => Promise<void>;
};

export default function ProductsPage({ products, onCreate }: Props) {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [message, setMessage] = useState("");

    async function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        try {
            await onCreate({
                name: name.trim(),
                priceInPaise: Math.round(Number(price) * 100),
                stock: Number(stock),
            });
            setName("");
            setPrice("");
            setStock("");
            setMessage("Product added.");
        } catch {
            setMessage("Could not add product.");
        }
    }

    return (
        <>
            <header className="page-header">
                <h1>Products</h1>
                <p className="muted">Manage your catalog and stock.</p>
            </header>

            <form className="card form" onSubmit={submit}>
                <label>Product name
                    <input value={name} onChange={e => setName(e.target.value)} required />
                </label>
                <label>Price (₹)
                    <input type="number" min="0" step="0.01" value={price}
                        onChange={e => setPrice(e.target.value)} required />
                </label>
                <label>Stock
                    <input type="number" min="0" step="1" value={stock}
                        onChange={e => setStock(e.target.value)} required />
                </label>
                <button className="primary">Add product</button>
                {message && <p role="status">{message}</p>}
            </form>

            <div className="item-grid">
                {products.map(product => (
                    <article className="card" key={product._id}>
                        <h3>{product.name}</h3>
                        <p className="accent">{formatPrice(product.priceInPaise)}</p>
                        <p className="muted">Stock: {product.stock}</p>
                    </article>
                ))}
            </div>
        </>
    );
}