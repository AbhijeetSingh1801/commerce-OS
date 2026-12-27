import { useState, type FormEvent } from "react";
import { formatPrice, type Order, type Product } from "../types";

type Props = {
    products: Product[];
    orders: Order[];
    onCreate: (productId: string, quantity: number) => Promise<void>;
    onStatus: (id: string, status: "PAID" | "FAILED") => Promise<void>;
};

export default function OrdersPage({
    products, orders, onCreate, onStatus,
}: Props) {
    const [productId, setProductId] = useState("");
    const [quantity, setQuantity] = useState("1");
    const [message, setMessage] = useState("");

    async function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        try {
            await onCreate(productId, Number(quantity));
            setProductId("");
            setQuantity("1");
            setMessage("Order created.");
        } catch {
            setMessage("Could not create order.");
        }
    }

    async function update(id: string, status: "PAID" | "FAILED") {
        try {
            await onStatus(id, status);
            setMessage("Order updated.");
        } catch {
            setMessage("Could not update order.");
        }
    }

    return (
        <>
            <header className="page-header">
                <h1>Orders</h1>
                <p className="muted">Create orders and manage their status.</p>
            </header>

            <form className="card form" onSubmit={submit}>
                <label>Product
                    <select value={productId} onChange={e => setProductId(e.target.value)} required>
                        <option value="">Select a product</option>
                        {products.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
                    </select>
                </label>
                <label>Quantity
                    <input type="number" min="1" step="1" value={quantity}
                        onChange={e => setQuantity(e.target.value)} required />
                </label>
                <button className="primary">Create order</button>
            </form>
            {message && <p role="status">{message}</p>}

            <h2>Recent orders</h2>
            {orders.length === 0 && <p className="muted">No orders yet.</p>}
            <div className="item-grid">
                {orders.map(order => (
                    <article className="card" key={order._id}>
                        <span className="status">{order.status}</span>
                        <h3>{formatPrice(order.totalInPaise)}</h3>
                        <p className="muted order-id">{order._id}</p>
                        {order.status === "PENDING" && (
                            <div className="actions">
                                <button className="primary" onClick={() => update(order._id, "PAID")}>Mark paid</button>
                                <button className="secondary" onClick={() => update(order._id, "FAILED")}>Mark failed</button>
                            </div>
                        )}
                    </article>
                ))}
            </div>
        </>
    );
}