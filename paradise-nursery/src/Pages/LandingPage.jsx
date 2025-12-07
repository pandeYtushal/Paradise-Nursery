import { Link } from "react-router-dom";

export default function LandingPage() {
  const backgroundUrl =
    "https://images.pexels.com/photos/5699665/pexels-photo-5699665.jpeg";

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `url(${backgroundUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          backgroundColor: "rgba(15,23,42,0.8)",
          color: "white",
          padding: "2rem",
          borderRadius: "1rem",
        }}
      >
        <h1>Welcome to Paradise Nursery</h1>
        <p>
          Paradise Nursery brings lush greenery to your home with carefully
          curated indoor plants. From low-maintenance succulents to statement
          tropicals, we help you build your personal urban jungle.
        </p>
        <p>
          Browse our collection, add your favorite houseplants to the cart, and
          get ready for greener, fresher spaces.
        </p>
        <Link
          to="/products"
          style={{
            display: "inline-block",
            marginTop: "1rem",
            padding: "0.75rem 1.5rem",
            backgroundColor: "#22c55e",
            color: "#0f172a",
            borderRadius: "999px",
            textDecoration: "none",
            fontWeight: "600",
          }}
        >
          Get Started
        </Link>
      </div>
    </div>
  );
}
