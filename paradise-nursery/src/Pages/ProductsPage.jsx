// src/pages/ProductsPage.jsx
import Header from "../components/Header";
import { plants } from "../data/plants";
import PlantCard from "../components/PlantCard";

export default function ProductsPage() {
  const categories = [...new Set(plants.map((p) => p.category))];

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f1f5f9" }}>
      <Header />
      <main style={{ padding: "2rem" }}>
        <h2>Shop Houseplants</h2>
        <p>Choose from our handpicked collection of indoor plants.</p>

        {categories.map((category) => (
          <section key={category} style={{ marginTop: "1.5rem" }}>
            <h3>{category}</h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "1rem",
                marginTop: "0.75rem",
              }}
            >
              {plants
                .filter((p) => p.category === category)
                .map((plant) => (
                  <PlantCard key={plant.id} plant={plant} />
                ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
