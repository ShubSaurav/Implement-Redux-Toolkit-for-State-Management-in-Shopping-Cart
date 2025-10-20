import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css"; // importing external CSS

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get("https://bqatirttnjihytna-5173.bytexl.net/api/products")
      .then((response) => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch data");
        setLoading(false);
      });
  }, []);

  if (loading) return <h3 className="status-msg">Loading...</h3>;
  if (error) return <h3 className="status-msg error">{error}</h3>;

  return (
    <div className="container">
      <h2 className="title">Product List</h2>
      <div className="card-grid">
        {products.map((p) => (
          <div key={p.id} className="card">
            <h3>{p.name}</h3>
            <p className="price">${p.price}</p>
            <button className="btn">Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
