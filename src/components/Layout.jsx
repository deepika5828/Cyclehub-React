import { Link, Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import "./Layout.css";
import { FaInstagram, FaFacebookF, FaYoutube, FaWhatsapp } from "react-icons/fa";

function Layout() {
  return (
    <>
      <Navbar />

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer-cols">
          <div className="footer-brand">
            <h3>Cycle<span>Hub</span></h3>
            <p>Ride more, explore more.</p>
            <div className="footer-social">
  <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
    <FaInstagram />
  </a>
  <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
    <FaFacebookF />
  </a>
 
  <a href="https://whatsapp.com" target="_blank" rel="noreferrer" aria-label="WhatsApp">
    <FaWhatsapp />
  </a>
</div>
          </div>
          <nav aria-label="Quick links">
            <h4>Quick links</h4>
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/admin">Admin</Link>
          </nav>

          <div>
            <h4>Categories</h4>
            <p>Cycles</p>
            <p>Kids</p>
            <p>Accessories</p>
          </div>
        </div>

        <p className="footer-copy">© 2026 CycleHub. All rights reserved.</p>
      </footer>
    </>
  );
}

export default Layout;