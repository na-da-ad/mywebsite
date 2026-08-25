import { useState } from "react";
import {
  FaSearch,
  FaHeart,
  FaShoppingCart,
  FaMoon,
} from "react-icons/fa";
import "./Header.css";
import { useNavigate } from "react-router-dom";

function Header({ search, setSearch, cartCount, }) {
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);

    if (!darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  };

  return (
    <header className="header">
      <div className="logo">
        <h2>Carely</h2>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search ...."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <FaSearch />
      </div>

      <div className="icons">

        <div
          className="cart-icon"
          onClick={() => navigate("/cart")}
          style={{ cursor: "pointer" }}
        >
          <FaShoppingCart />
          <span className="cart-badge">{cartCount}</span>
        </div>

        <FaHeart />

        <FaMoon
          onClick={toggleDarkMode}
          style={{ cursor: "pointer" }}
        />

      </div>
    </header>
  );
}

export default Header;