import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Bike, X, Home, Store, ClipboardList, ShoppingCart,
  SlidersHorizontal, Settings, CircleUser, RotateCcw,
} from "lucide-react";
import "./FilterSidebar.css";

const LINKS = [
  { to: "/", text: "Home", Icon: Home },
  { to: "/shop", text: "Shop", Icon: Store },
  { to: "/admin", text: "Admin", Icon: ClipboardList },
  { to: "/cart", text: "Cart", Icon: ShoppingCart },
];

function FilterSidebar({ categories, filters, update, toggle, onClear, menuOpen, onClose }) {
  const [open, setOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [message, setMessage] = useState("");
  const count = useSelector((s) =>
    s.cart.items.reduce((t, i) => t + i.quantity, 0)
  );

  const openFilters = () => {
    setShowFilters(!open || !showFilters);
    setOpen(true);
  };

  return (
    <aside className={`side ${open ? "open" : ""} ${menuOpen ? "show" : ""}`}>
      <div className="side-card">
        {/* Close button (mobile only) */}
        <button type="button" className="side-close" onClick={onClose} aria-label="Close menu">
          <X size={22} />
        </button>

        {/* Bike button (desktop only) */}
        <button type="button" className="side-menu" onClick={() => setOpen(!open)}
          aria-label="Widen or narrow side bar" aria-expanded={open}>
          {open ? <X size={22} /> : <Bike size={26} />}
        </button>

        {LINKS.map(({ to, text, Icon }) => (
          <NavLink key={to} to={to} end className="side-item" onClick={onClose}>
            <Icon size={20} />
            <span>{text}{text === "Cart" && count > 0 ? ` (${count})` : ""}</span>
          </NavLink>
        ))}

        <button type="button" className="side-item" onClick={openFilters}
          aria-expanded={open && showFilters}>
          <SlidersHorizontal size={20} />
          <span>Filters</span>
        </button>

        {/* Filters open right below the Filters button */}
        {open && showFilters && (
          <div className="side-panel">
            <h4>Category</h4>
            {categories.map((c) => (
              <label key={c}>
                <input type="checkbox" checked={filters.categories.includes(c)}
                  onChange={() => toggle(c)} />
                {c}
              </label>
            ))}

            <h4>Price range (₹)</h4>
            <div className="side-price">
              <input type="number" min="0" placeholder="Min" aria-label="Minimum price"
                value={filters.min} onChange={(e) => update("min", e.target.value)} />
              <input type="number" min="0" placeholder="Max" aria-label="Maximum price"
                value={filters.max} onChange={(e) => update("max", e.target.value)} />
            </div>

            <h4>Sort by</h4>
            <select aria-label="Sort by price" value={filters.sort}
              onChange={(e) => update("sort", e.target.value)}>
              <option value="">Default</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>

            <button type="button" className="side-clear" onClick={onClear}>
              <RotateCcw size={16} /> Clear filters
            </button>
          </div>
        )}

        <div className="side-bottom">
          <button type="button" className="side-item"
            onClick={() => setMessage("Settings coming soon")}>
            <Settings size={20} />
            <span>Settings</span>
          </button>

          <button type="button" className="side-item"
            onClick={() => setMessage("Account coming soon")}>
            <CircleUser size={20} />
            <span>Account</span>
          </button>

          {message && <p className="side-account">{message}</p>}
        </div>
      </div>
    </aside>
  );
}

export default FilterSidebar;