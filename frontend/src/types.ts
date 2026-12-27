export type Page = "dashboard" | "products" | "orders";

export type DashboardStats = {
    totalOrders: number;
    pendingOrders: number;
    paidOrders: number;
    failedOrders: number;
    revenueInPaise: number;
};

export type Product = {
    _id: string;
    name: string;
    priceInPaise: number;
    stock: number;
};

export type Order = {
    _id: string;
    totalInPaise: number;
    status: "PENDING" | "PAID" | "FAILED";
};

export const formatPrice = (paise: number) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
    }).format(paise / 100);