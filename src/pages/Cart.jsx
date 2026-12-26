import { useSelector, useDispatch } from "react-redux";
import "./Cart.css";
import { removeFromCart, increaseQty, decreaseQty, clearCart } from "../store/cartSlice";

const money = (value) => `₹${Number(value).toLocaleString("en-IN")}`;

function Cart() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="cart-page">
      <header className="cart-title">
        <h1>Your <span>Cart</span></h1>
        <p>Review your rides before you go.</p>
      </header>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>{money(item.price)}</p>
                <p className="line-total">Line total: {money(item.price * item.quantity)}</p>

                <div className="cart-actions">
                  <div className="quantity-box">
                    <button className="qty-btn" aria-label="Decrease quantity"
                      onClick={() => dispatch(decreaseQty(item.id))}>-</button>
                    <span>{item.quantity}</span>
                    <button className="qty-btn" aria-label="Increase quantity"
                      onClick={() => dispatch(increaseQty(item.id))}>+</button>
                  </div>
                  <button className="remove-btn"
                    onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
                </div>
              </div>
            </div>
          ))}

          <div className="cart-summary">
            <div className="summary-row">
              <span>Total items</span>
              <span>{totalItems}</span>
            </div>
            <div className="summary-divider"></div>
            <div className="grand-total">
              <h2>Grand total</h2>
              <h2>{money(totalPrice)}</h2>
            </div>
            <button className="clear-cart-btn" onClick={() => dispatch(clearCart())}>
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;