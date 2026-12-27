import type { Page } from "../types";

type Props = {
    page: Page;
    onNavigate: (page: Page) => void;
};

const links: { id: Page; label: string }[] = [
    { id: "dashboard", label: "Dashboard" },
    { id: "products", label: "Products" },
    { id: "orders", label: "Orders" },
];

export default function Sidebar({ page, onNavigate }: Props) {
    return (
        <aside className="sidebar">
            <div className="brand">
                <span className="brand-mark">C</span>
                Commerce<span className="accent">OS</span>
            </div>

            <nav aria-label="Main navigation">
                {links.map(({ id, label }) => (
                    <button
                        key={id}
                        className={`nav-link ${page === id ? "active" : ""}`}
                        aria-current={page === id ? "page" : undefined}
                        onClick={() => onNavigate(id)}
                    >
                        {label}
                    </button>
                ))}
            </nav>
        </aside>
    );
}