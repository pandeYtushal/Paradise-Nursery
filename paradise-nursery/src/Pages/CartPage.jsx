import { Link } from "react-router-dom";
import Header from "../components/Header";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";


export default function CartPage() {
  const { items, totals } = useCart();
  const { totalItems, totalPrice } = totals;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f1f5f9" }}>
      <Header />
      <main style={{ padding: "2rem", maxWidth: "900px", margin: "0 auto" }}>
        <h2>Shopping Cart</h2>

        <p>
          Total plants in cart: <strong>{totalItems}</strong>
        </p>
        <p>
          Total cost: <strong>${totalPrice.toFixed(2)}</strong>
        </p>

        {items.length === 0 ? (
          <p>Your cart is empty. Start adding some plants!</p>
        ) : (
          <div style={{ marginTop: "1.5rem" }}>
            {items.map((item) => (
              <CartItem key={item.plant.id} item={item} />
            ))}
          </div>
        )}

        <div
          style={{
            marginTop: "2rem",
            display: "flex",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <Link
            to="/products"
            style={{
              padding: "0.75rem 1.5rem",
              borderRadius: "999px",
              textDecoration: "none",
              border: "1px solid #0f172a",
              color: "#0f172a",
              textAlign: "center",
            }}
          >
            Continue Shopping
          </Link>

          <button
            style={{
              padding: "0.75rem 1.5rem",
              borderRadius: "999px",
              border: "none",
              backgroundColor: "#22c55e",
              color: "#0f172a",
              fontWeight: "600",
              cursor: "pointer",
            }}
            onClick={() => alert("Checkout not implemented – front-end only 🙂")}
          >
            Checkout
          </button>
        </div>
      </main>
    </div>
  );
}
