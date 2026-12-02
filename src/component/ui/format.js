const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
});

/** Salaries are paid through Stripe in USD, so every amount is shown as USD. */
export const formatCurrency = (value) => {
    const n = Number(value);
    return Number.isFinite(n) ? currency.format(n) : "—";
};
