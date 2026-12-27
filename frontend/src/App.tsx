import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import DashboardPage from "./pages/DashboardPage";
import ProductsPage from "./pages/ProductsPage";
import OrdersPage from "./pages/OrdersPage";
import type { DashboardStats, Order, Page, Product } from "./types";
import "./App.css";

const API = "http://localhost:5001/api";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API}${path}`, options);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json() as Promise<T>;
}

function json(method: "POST" | "PATCH", body: unknown): RequestInit {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}

export default function App() {
  const [page, setPage] = useState<Page>("dashboard");
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      request<DashboardStats>("/dashboard"),
      request<Product[]>("/products"),
      request<Order[]>("/orders"),
    ]).then(([s, p, o]) => {
      if (cancelled) return;
      setStats(s);
      setProducts(p);
      setOrders(o);
    }).catch(() => {
      if (!cancelled) setError("Could not load data. Check the backend on port 5001.");
    });
    return () => { cancelled = true; };
  }, []);

  async function refreshStats() {
    try {
      setStats(await request<DashboardStats>("/dashboard"));
    } catch {
      setError("Could not refresh dashboard totals.");
    }
  }

  async function createProduct(data: Omit<Product, "_id">) {
    const product = await request<Product>("/products", json("POST", data));
    setProducts(prev => [product, ...prev]);
  }

  async function createOrder(productId: string, quantity: number) {
    const order = await request<Order>("/orders", json("POST", {
      items: [{ productId, quantity }],
    }));
    setOrders(prev => [order, ...prev]);
    void refreshStats();
  }

  async function changeStatus(id: string, status: "PAID" | "FAILED") {
    const order = await request<Order>(`/orders/${id}/status`, json("PATCH", { status }));
    setOrders(prev => prev.map(item => item._id === id ? order : item));
    void refreshStats();
  }

  return (
    <div className="admin-shell">
      <Sidebar page={page} onNavigate={setPage} />
      <main className="workspace">
        {error && <p role="alert">{error}</p>}
        {!stats && !error && <p>Loading…</p>}
        {stats && page === "dashboard" && <DashboardPage stats={stats} />}
        {stats && page === "products" && (
          <ProductsPage products={products} onCreate={createProduct} />
        )}
        {stats && page === "orders" && (
          <OrdersPage products={products} orders={orders}
            onCreate={createOrder} onStatus={changeStatus} />
        )}
      </main>
    </div>
  );
}