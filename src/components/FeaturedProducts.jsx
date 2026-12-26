import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingCart,
  Star,
} from "lucide-react";
import useProducts from "../hooks/useProducts";
import { addToCart } from "../store/cartSlice";
import "./FeaturedProducts.css";

const TAGS = ["New", "Best Seller", "Popular"];
const SIDES = ["main", "right", "left"];

function FeaturedProducts() {
  const { data, loading, error } = useProducts();
  const [active, setActive] = useState(1);
  const [liked, setLiked] = useState([]);
  const dispatch = useDispatch();

  const items = data.filter((p) => p.category === "Cycles").slice(0, 3);

  // change to the next card every 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => setActive((a) => (a + 1) % 3), 3000);
    return () => clearTimeout(timer);
  }, [active]);

  const toggleLike = (id) =>
    setLiked(
      liked.includes(id) ? liked.filter((x) => x !== id) : [...liked, id],
    );

  if (loading) return <p className="fp">Loading products...</p>;
  if (error) return <p className="fp">{error}</p>;

  return (
    <section className="fp">
      <div className="fp-heading">
        <span className="fp-label">
          <i></i>
          RIDE YOUR WAY
          <i></i>
        </span>

        <h2>
          Featured <span>Products.</span>
        </h2>

        <p>Explore our most popular rides loved by cyclists</p>

        <div className="fp-heading-line"></div>
      </div>

      <div
        className="fp-row"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <button
          type="button"
          className="fp-arrow prev"
          aria-label="Previous"
          onClick={() => setActive((active + 2) % 3)}
        >
          <ChevronLeft size={20} />
        </button>

        {items.map((p, index) => {
          const position = (index - active + 3) % 3;
          const main = position === 0;
          const soldOut = Number(p.stock) === 0;
          return (
            <article
              key={p.id}
              className={`fp-card ${SIDES[position]}`}
              onClick={() => setActive(index)}
            >
              <span className="fp-tag">{TAGS[index]}</span>

              <button
                type="button"
                className={liked.includes(p.id) ? "fp-heart on" : "fp-heart"}
                onClick={() => toggleLike(p.id)}
                aria-label={`Wishlist ${p.name}`}
                aria-pressed={liked.includes(p.id)}
              >
                <Heart size={20} />
              </button>

              <img src={p.image} alt={p.name} />
              <div className="fp-mini" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <i key={i} className={i === index ? "on" : ""} />
                ))}
              </div>

              <h3>{p.name}</h3>
              <p>
                {p.description || "Comfortable and reliable for every ride."}
              </p>
              <div className="fp-rating">
                <Star size={14} /> {p.rating || 4.5}{" "}
                <span>({p.reviews || 90})</span>
              </div>
              {Number(p.stock) < 5 && (
                <small>
                  {soldOut ? "Out of stock" : `Only ${p.stock} left`}
                </small>
              )}

              <div className="fp-bottom">
                <strong>₹{Number(p.price).toLocaleString("en-IN")}</strong>
                <button
                  type="button"
                  className="fp-cart"
                  disabled={soldOut}
                  onClick={() => dispatch(addToCart(p))}
                  aria-label={`Add ${p.name} to cart`}
                >
                  <ShoppingCart size={18} />
                  {main && "Add to Cart"}
                </button>
              </div>
            </article>
          );
        })}

        <button
          type="button"
          className="fp-arrow next"
          aria-label="Next"
          onClick={() => setActive((active + 1) % 3)}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="fp-dots">
        {items.map((p, i) => (
          <button
            type="button"
            key={p.id}
            className={i === active ? "on" : ""}
            onClick={() => setActive(i)}
            aria-label={`Show ${p.name}`}
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;
