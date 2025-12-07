import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { totals } = useCart();
  const { totalItems } = totals;
  const location = useLocation();

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        backgroundColor: "#0f172a",
        color: "white",
      }}
    >
      <h1 style={{ margin: 0 }}>Paradise Nursery</h1>

      <nav style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        {location.pathname !== "/" && (
          <Link style={{ color: "white" }} to="/">
            Home
          </Link>
        )}
        {location.pathname !== "/products" && (
          <Link style={{ color: "white" }} to="/products">
            Products
          </Link>
        )}
        {location.pathname !== "/cart" && (
          <Link style={{ color: "white" }} to="/cart">
            Cart
          </Link>
        )}

        <Link
          to="/cart"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.3rem",
            marginLeft: "1rem",
            textDecoration: "none",
            color: "white",
          }}
        >
          <span style={{ fontSize: "1.3rem" }}>🛒</span>
          <span
            style={{
              background: "#22c55e",
              borderRadius: "50%",
              width: "24px",
              height: "24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.8rem",
            }}
          >
            {totalItems}
          </span>
        </Link>
      </nav>
    </header>
  );
}
