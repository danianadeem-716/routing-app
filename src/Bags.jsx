import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Bags.css";

function Bags({ addToCart }) {
  const [bags, setBags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchBags = async () => {
      try {
        const response = await axios.get(
          "https://dummyjson.com/products/category/womens-bags"
        );
        setBags(response.data.products);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching bags:", err);
        setError(true);
        setLoading(false);
      }
    };
    fetchBags();
  }, []);

  if (loading) return <p style={{ textAlign: "center", marginTop: "150px" }}>Loading Bags...</p>;
  if (error) return <p style={{ textAlign: "center", marginTop: "150px" }}>Something went wrong!</p>;

  return (
    <div className="bags">
      <h1>Our Bags Collection</h1>
      <div className="bags-grid">
        {bags.map((bag) => (
          <div className="bag-card" key={bag.id}>
            <img src={bag.thumbnail} alt={bag.title} />
            <h3>{bag.title}</h3>
            <p>${bag.price}</p>
            <button
              onClick={() => { addToCart(bag); alert(`${bag.title} has been added to your cart!`) }}
              style={{ background: "purple", color: "white", padding: "8px", cursor: "pointer" }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Bags;
