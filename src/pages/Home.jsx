import { Link } from "react-router-dom";
import FeaturedProducts from "../components/FeaturedProducts";
import PromoSection from "../components/PromoSection";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Find Your <span style={{ color: "#f28a0f" }}>Perfect</span> Ride
          </h1>

          <p>Ride More, Explore More. Experience the freedom of cycling!</p>

          <div className="hero-buttons">
            <Link to="/shop" className="shop-btn">
              Shop Now
            </Link>

            <Link to="/shop" className="explore-btn">
              Explore Products.
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="/images/Golden Hour Mountain Trail Ride.png"
            alt="CycleHub Bicycle"
          />
        </div>
      </section>

      {/* Featured Products */}
      <FeaturedProducts />
      <PromoSection />
    </div>
  );
}

export default Home;
