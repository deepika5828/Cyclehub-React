// import "./ProductCard.css";
// import { useDispatch } from "react-redux";
// import { addToCart } from "../store/cartSlice";

// function ProductCard({ product }) {

//   const dispatch = useDispatch();

// const handleAddToCart = () => {
//   dispatch(addToCart(product));
// };
//   return (
//     <div className="product-card">
//       <img src={product.image} alt={product.name} />

//       <div className="product-info">
//         <p className="product-brand">{product.brand}</p>
//         <h3>{product.name}</h3>
//         <p className="product-price">
//           ₹{product.price.toLocaleString("en-IN")}
//         </p>
//        {product.stock < 5 && (
//   <p className="stock-status out-stock">
//     {Number(product.stock) === 0 ? "Out of stock" : `Only ${product.stock} left`}
//   </p>
// )}

//         <button
//   className="add-cart-btn"
//   onClick={handleAddToCart}
//   disabled={product.stock === 0}
// >
//   {product.stock > 0 ? "Add to Cart" : "Unavailable"}
// </button>

//       </div>
//     </div>
//   );
// }

// export default ProductCard;



import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Heart, Star } from "lucide-react";
import { addToCart } from "../store/cartSlice";
import "./ProductCard.css";

const money = (value) => `₹${Number(value).toLocaleString("en-IN")}`;

function ProductCard({ product }) {
  const [liked, setLiked] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { name, image, price } = product;
  const stock = Number(product.stock);
  const soldOut = stock === 0;

  // sample values, used only if db.json has none
  const rating = product.rating || (4.2 + (name.length % 7) / 10).toFixed(1);
  const reviews = product.reviews || name.length * 7;
  const offer = product.offer || [10, 15, 20][name.length % 3];
  const oldPrice = Math.round(Number(price) / (1 - offer / 100));

  const buyNow = () => {
    dispatch(addToCart(product));
    navigate("/cart");
  };

  return (
    <article className="pc">
      <div className="pc-image">
        <img src={image} alt={name} />
        <span className="pc-discount">{offer}% OFF</span>
        <button type="button" className={liked ? "pc-heart on" : "pc-heart"}
          onClick={() => setLiked(!liked)} aria-label={`Wishlist ${name}`} aria-pressed={liked}>
          <Heart size={17} />
        </button>
      </div>

      <h3>{name}</h3>
      <p className="pc-rating">
        <Star size={14} /> {rating} <span>({reviews} reviews)</span>
      </p>

      <p className="pc-price">
        {money(price)} <del>{money(oldPrice)}</del>
      </p>
      {stock < 5 && (
        <p className="pc-stock">{soldOut ? "Out of stock" : `Only ${stock} left`}</p>
      )}

      <div className="pc-buttons">
        <button type="button" disabled={soldOut} onClick={() => dispatch(addToCart(product))}>
          Add to Cart
        </button>
        <button type="button" className="buy" disabled={soldOut} onClick={buyNow}>
          Buy Now
        </button>
      </div>
    </article>
  );
}

export default ProductCard;