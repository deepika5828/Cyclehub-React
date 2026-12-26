import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Search,
  ShoppingCart,
  Menu,
  X,
  Home,
  Store,
  ClipboardList,
  SlidersHorizontal,
  Settings,
  CircleUser,
} from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [term, setTerm] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const close = () => setMenuOpen(false);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(term.trim())}`);
    setTerm("");
  };

  if (pathname === "/shop") return null;

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        Cycle<span>Hub</span>
      </Link>

      <nav className="nav-links" aria-label="Main">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/shop">Shop</NavLink>
        <NavLink to="/admin">Admin</NavLink>
      </nav>

      <div className="nav-icons">
        <form className="nav-search" onSubmit={handleSearch}>
          <label>
            <Search size={22} />
            <input
              aria-label="Search products"
              placeholder="Search"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            />
          </label>
        </form>

        <NavLink
          to="/cart"
          className="cart-link"
          aria-label={`Cart, ${cartCount} items`}
        >
          <ShoppingCart size={24} />
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </NavLink>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="mobile-menu" aria-label="Mobile">
          <NavLink to="/" end onClick={close}>
            <Home size={20} />
            Home
          </NavLink>
          <NavLink to="/shop" onClick={close}>
            <Store size={20} />
            Shop
          </NavLink>
          <NavLink to="/admin" onClick={close}>
            <ClipboardList size={20} />
            Admin
          </NavLink>
          <Link to="/shop?filters=1" onClick={close}>
            <SlidersHorizontal size={20} />
            Filters
          </Link>
          <button
            type="button"
            className="menu-bottom"
            onClick={() => setMessage("Settings coming soon")}
          >
            <Settings size={20} />
            Settings
          </button>
          <button
            type="button"
            onClick={() => setMessage("Account coming soon")}
          >
            <CircleUser size={20} />
            Account
          </button>
          {message && <small>{message}</small>}
        </nav>
      )}
    </header>
  );
}

export default Navbar;
