import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Loader from "../components/Loader";
import {
  Menu,
  Search,
  ShoppingCart,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import useProducts from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import FilterSidebar from "../components/FilterSidebar";
import HeroSlider from "../components/HeroSlider";
import "./Shop.css";

const EMPTY = { search: "", categories: [], min: "", max: "", sort: "" };
const CATEGORIES = ["Cycles", "Kids", "Accessories"];
const PER_PAGE = 6;

function Shop() {
  const { data = [], loading, error } = useProducts();
  const products = data;
  const [params] = useSearchParams();
  const [filters, setFilters] = useState({
    ...EMPTY,
    search: params.get("q") || "",
  });
  const [menuOpen, setMenuOpen] = useState(params.get("filters") === "1");
  const [page, setPage] = useState(1);
  const count = useSelector((s) =>
    s.cart.items.reduce((t, i) => t + i.quantity, 0),
  );
  const { search, categories, min, max, sort } = filters;

  const changeFilters = (next) => {
    setFilters(next);
    setPage(1);
  };
  const update = (key, value) => changeFilters({ ...filters, [key]: value });
  const toggle = (c) =>
    update(
      "categories",
      categories.includes(c)
        ? categories.filter((x) => x !== c)
        : [...categories, c],
    );

  const shown = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (categories.length === 0 || categories.includes(p.category)) &&
      (min === "" || Number(p.price) >= Number(min)) &&
      (max === "" || Number(p.price) <= Number(max)),
  );
  if (sort === "low") shown.sort((a, b) => a.price - b.price);
  if (sort === "high") shown.sort((a, b) => b.price - a.price);

  const totalPages = Math.max(1, Math.ceil(shown.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const pageItems = shown.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  const suggestions = products
    .filter(
      (p, index) =>
        !pageItems.some((item) => item.name === p.name) &&
        products.findIndex((x) => x.name === p.name) === index,
    )
    .slice(-3);

  const goTo = (number) => {
    setPage(number);
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="shop-page">
      <FilterSidebar
        categories={CATEGORIES}
        filters={filters}
        update={update}
        toggle={toggle}
        onClear={() => changeFilters(EMPTY)}
        menuOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      {menuOpen && (
        <button
          type="button"
          className="backdrop"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main className="shop-main">
        <header className="shop-top">
          <Link to="/" className="shop-logo">
            Cycle<span className="accent">Hub</span>
          </Link>
          <label className="shop-search">
            <Search size={18} />
            <input
              aria-label="Search by cycle name"
              placeholder="Search by cycle name"
              value={search}
              onChange={(e) => update("search", e.target.value)}
            />
          </label>
          <div className="shop-actions">
            <Link
              to="/cart"
              className="shop-cart"
              aria-label={`Cart, ${count} items`}
            >
              <ShoppingCart size={24} />
              {count > 0 && <span className="shop-cart-count">{count}</span>}
            </Link>
            <button
              type="button"
              className="shop-menu"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={26} />
            </button>
          </div>
        </header>

        <HeroSlider products={products} />

        {loading && <Loader />}
        {error && <p>{error}</p>}
        {!loading && !error && (
          <>
            <div className="shop-section-heading">
              <h2>
                Shop by <span>Category</span>
              </h2>
              <div className="shop-heading-line"></div>
            </div>
            <div className="shop-categories">
              {CATEGORIES.map((c) => {
                const items = products.filter((p) => p.category === c);
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggle(c)}
                    className={categories.includes(c) ? "cat active" : "cat"}
                  >
                    {items[0] && <img src={items[0].image} alt="" />}
                    <span>
                      <strong>{c}</strong>
                      <small>{items.length} items</small>
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="collection-heading" id="products">
              <h2>
                Explore Our <span>Collection</span>
              </h2>
             <p>Showing {shown.length} of {products.length} products</p>
            </div>

            {shown.length === 0 && (
              <p>No rides match. Clear filters and try again.</p>
            )}
            <div className="product-grid">
              {pageItems.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>

            {totalPages > 1 && (
              <nav className="pages" aria-label="Product pages">
                <button
                  type="button"
                  disabled={current === 1}
                  onClick={() => goTo(current - 1)}
                >
                  <ArrowLeft size={15} /> Previous
                </button>
                <div>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (n) => (
                      <button
                        key={n}
                        type="button"
                        className={n === current ? "on" : ""}
                        onClick={() => goTo(n)}
                      >
                        {n}
                      </button>
                    ),
                  )}
                </div>
                <button
                  type="button"
                  disabled={current === totalPages}
                  onClick={() => goTo(current + 1)}
                >
                  Next <ArrowRight size={15} />
                </button>
              </nav>
            )}

            <h2>You may also like</h2>
            <div className="product-grid">
              {suggestions.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default Shop;
