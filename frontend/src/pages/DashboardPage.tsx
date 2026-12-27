import { formatPrice, type DashboardStats } from "../types";

export default function DashboardPage({ stats }: { stats: DashboardStats }) {
    const cards = [
        { label: "Total orders", value: stats.totalOrders },
        { label: "Pending", value: stats.pendingOrders },
        { label: "Paid", value: stats.paidOrders },
        { label: "Failed", value: stats.failedOrders },
        { label: "Revenue", value: formatPrice(stats.revenueInPaise) },
    ];

    return (
        <>
            <header className="hero">
                <div className="hero-copy">
                    <p className="eyebrow">Store overview</p>
                    <h1>Commerce dashboard</h1>
                    <p>Track orders and revenue at a glance.</p>
                </div>
            </header>

            <div className="stats-grid">
                {cards.map(({ label, value }) => (
                    <article className="card stat" key={label}>
                        <p className="muted">{label}</p>
                        <strong>{value}</strong>
                    </article>
                ))}
            </div>
        </>
    );
}