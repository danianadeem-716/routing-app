import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import logo from "./img/bag logo.jpg";
import Home from "./Home.jsx";
import Bags from "./Bags.jsx";
import About from "./About.jsx";
import Contact from "./Contact.jsx";
import Cart from "./Cart.jsx";
import "./App.css";


function App() {
  const [cart, setCart] = useState([]);
  const [navOpen, setNavOpen] = useState(false);

  const addToCart = (item) => {
    const exists = cart.find(x => x.id === item.id);
    if (exists) {
      setCart(cart.map(x => x.id === item.id ? { ...x, qty: x.qty + 1 } : x));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const increaseQty = (id) => {
    setCart(cart.map(x => x.id === id ? { ...x, qty: x.qty + 1 } : x));
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map(x => x.id === id ? { ...x, qty: x.qty - 1 } : x)
        .filter(x => x.qty > 0)
    );
  };

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <BrowserRouter>
      <div>
        {/* Navigation Links */}
        <nav className="navbar">
          <img className="logo" src={logo} width="60px" height="60px" />
          <h1>Bella Carry</h1>

          {/* Toggle button for mobile */}
          <div className="nav-toggle" onClick={() => setNavOpen(!navOpen)}>
            &#9776;
          </div>

          {/* Links */}
          <div className={`nav-links ${navOpen ? "active" : ""}`}>
            <Link to="/" onClick={() => setNavOpen(false)}>Home</Link>
            <Link to="/bags" onClick={() => setNavOpen(false)}>Bags</Link>
            <Link to="/about" onClick={() => setNavOpen(false)}>About</Link>
            <Link to="/contact" onClick={() => setNavOpen(false)}>Contact</Link>
            <Link to="/cart" className="cart1" onClick={() => setNavOpen(false)}>
              🛒Cart<span className="cart-count">{totalQty}</span>
            </Link>
          </div>
        </nav>

        {/* Page Routing */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bags" element={<Bags addToCart={addToCart} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                increaseQty={increaseQty}
                decreaseQty={decreaseQty}
              />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
