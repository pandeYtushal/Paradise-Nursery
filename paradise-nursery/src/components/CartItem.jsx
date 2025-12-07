import { useCart } from "../context/CartContext";

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  const { plant, quantity } = item;

  const handleDecrease = () => {
    updateQuantity(plant.id, quantity - 1);
  };

  const handleIncrease = () => {
    updateQuantity(plant.id, quantity + 1);
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "80px 1fr auto auto auto",
        gap: "1rem",
        alignItems: "center",
        padding: "1rem 0",
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <img
        src={plant.image}
        alt={plant.name}
        style={{ width: "80px", height: "80px", borderRadius: "0.5rem" }}
      />
      <div>
        <h4 style={{ margin: 0 }}>{plant.name}</h4>
        <p style={{ margin: 0, fontSize: "0.9rem", color: "#6b7280" }}>
          ${plant.price.toFixed(2)} each
        </p>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          justifyContent: "center",
        }}
      >
        <button onClick={handleDecrease}>-</button>
        <span>{quantity}</span>
        <button onClick={handleIncrease}>+</button>
      </div>

      <div style={{ fontWeight: 600 }}>
        ${(plant.price * quantity).toFixed(2)}
      </div>

      <button
        onClick={() => removeFromCart(plant.id)}
        style={{
          border: "none",
          backgroundColor: "#ef4444",
          color: "white",
          padding: "0.4rem 0.6rem",
          borderRadius: "0.4rem",
          cursor: "pointer",
        }}
      >
        Delete
      </button>
    </div>
  );
}
