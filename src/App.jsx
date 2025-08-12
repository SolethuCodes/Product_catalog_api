// App.js
import React, { useState, useEffect } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch products.");
        setLoading(false);
      });
  }, []);

  const handleSearch = (text) => {
    setSearchQuery(text);
    if (text.trim() === "") {
      setFilteredProducts(products);
    } else {
      const filteredProducts = products.filter((item) =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase())
      );

      setFilteredProducts(filtered);
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    setFilteredProducts(products);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Product Catalog</h1>
        <p>React product store</p>
      </header>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="search-input"
        />
        {searchQuery.length > 0 && (
          <button
            onClick={clearSearch}
            style={{
              marginLeft: "10px",
              padding: "12px 16px",
              backgroundColor: "#3498db",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            ×
          </button>
        )}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="no-results">No results found</div>
      ) : (
        <div className="product-list">
          {filteredProducts.map((item) => (
            <div className="product-card" key={item.id}>
              <img
                src={item.image}
                alt={item.title}
                className="product-image"
              />
              <h3 className="product-title">{item.title}</h3>
              <p className="product-category">{item.category}</p>
              <p className="product-rating">
                ⭐ {item.rating.rate} ({item.rating.count} reviews)
              </p>
              <p className="product-description">{item.description}</p>
              
              <p className="product-price">${item.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
