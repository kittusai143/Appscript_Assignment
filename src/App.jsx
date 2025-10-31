import React, { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard.jsx";

export default function App() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch products.");
        setLoading(false);
      });
  }, []);

  // 🔹 Filter logic when category changes
  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setCategory(value);
    if (value === "All") {
      setFiltered(products);
    } else {
      setFiltered(products.filter((p) => p.category === value));
    }
  };

  return (
    <>
      <header className="topbar" role="banner">
        <div className="container">
          <h1 className="site-title">Shop — Product Listing</h1>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="#">Home</a> <span aria-hidden>›</span> <span>Products</span>
          </nav>
        </div>
      </header>

      <main className="container" role="main">
        <section className="hero">
          <h2>Featured Products</h2>
          <p className="lead">
            Responsive product listing with category filtering (React + Vite)
          </p>
        </section>

        <section className="filters">
          <label>
            <span className="small-label">Category</span>
            <select
              aria-label="Filter by category"
              value={category}
              onChange={handleCategoryChange}
            >
              <option value="All">All</option>
              <option value="men's clothing">Men's Clothing</option>
              <option value="women's clothing">Women's Clothing</option>
              <option value="jewelery">Jewelery</option>
              <option value="electronics">Electronics</option>
            </select>
          </label>
        </section>

        {loading && <div className="status">Loading products…</div>}
        {error && <div className="status error">{error}</div>}

        <section className="grid" aria-label="Product listing">
          {filtered.length > 0 ? (
            filtered.map((p) => <ProductCard key={p.id} product={p} />)
          ) : (
            <div className="status">No products found in this category.</div>
          )}
        </section>
      </main>

      <footer className="site-footer" role="contentinfo">
        <div className="container">
          <small>© {new Date().getFullYear()} Appscrip Task — YourName</small>
        </div>
      </footer>
    </>
  );
}
