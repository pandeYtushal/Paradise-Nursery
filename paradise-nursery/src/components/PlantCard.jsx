// src/components/PlantCard.jsx
import { useCart } from "../context/CartContext";

export default function PlantCard({ plant }) {
  const { addToCart } = useCart();

  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "0.75rem",
        padding: "1rem",
        backgroundColor: "white",
      }}
    >
      <img
        src={plant.image}
        alt={plant.name}
        style={{
          width: "100%",
          height: "140px",
          objectFit: "cover",
          borderRadius: "0.5rem",
          marginBottom: "0.5rem",
        }}
      />
      <h3 style={{ margin: "0.5rem 0" }}>{plant.name}</h3>
      <p style={{ margin: "0.2rem 0", fontSize: "0.9rem", color: "#6b7280" }}>
        Category: {plant.category}
      </p>
      <p style={{ margin: "0.2rem 0", fontWeight: "600" }}>
        ${plant.price.toFixed(2)}
      </p>
      <button
        onClick={() => addToCart(plant)}
        style={{
          marginTop: "0.5rem",
          width: "100%",
          padding: "0.5rem",
          borderRadius: "999px",
          border: "none",
          backgroundColor: "#22c55e",
          color: "#0f172a",
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}
