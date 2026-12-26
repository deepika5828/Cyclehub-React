// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { ArrowRight, ChevronLeft, ChevronRight, ShoppingCart, Truck, RotateCcw, ShieldCheck, Headphones } from "lucide-react";
// import "./HeroSlider.css";

// const FEATURES = [
//   { title: "Free delivery", text: "On selected cycles", Icon: Truck },
//   { title: "Easy returns", text: "Simple return process", Icon: RotateCcw },
//   { title: "Secure payment", text: "Safe checkout", Icon: ShieldCheck },
//   { title: "Support", text: "Here to help you", Icon: Headphones },
// ];

// function HeroSlider({ products }) {
//   const [index, setIndex] = useState(0);
//   const slides = products.filter((p) => p.category === "Cycles").slice(0, 4);
//   if (slides.length === 0) return null;

//   const current = slides[index % slides.length];
//   const move = (step) => setIndex((index + step + slides.length) % slides.length);

//   return (
//     <>
//       <section className="slider">
//         <div className="slider-text">
//           <p className="slider-label">New collection</p>
//           <h1>Ride what <span>moves you.</span></h1>
//           <p>From daily commutes to weekend trails, find the cycle that fits your journey.</p>
//           <div className="slider-buttons">
//             <a href="#products">Shop now <ArrowRight size={16} /></a>
//             <Link to="/cart"><ShoppingCart size={16} /> View cart</Link>
//           </div>
//         </div>

//         <img key={current.id} src={current.image} alt={current.name} />

        

//         <div className="slider-nav">
//           <button type="button" onClick={() => move(-1)} aria-label="Previous cycle">
//             <ChevronLeft size={18} />
//           </button>
//           {slides.map((s, i) => (
//             <i key={s.id} className={i === index ? "dot on" : "dot"} />
//           ))}
//           <button type="button" onClick={() => move(1)} aria-label="Next cycle">
//             <ChevronRight size={18} />
//           </button>
//         </div>
//       </section>

//       <div className="features">
//         {FEATURES.map(({ title, text, Icon }) => (
//           <div key={title}>
//             <Icon size={22} />
//             <p><strong>{title}</strong><small>{text}</small></p>
//           </div>
//         ))}
//       </div>
//     </>
//   );
// }

// export default HeroSlider;


import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Truck,
  RotateCcw,
  ShieldCheck,
  Headphones,
} from "lucide-react";
import "./HeroSlider.css";

const FEATURES = [
  { title: "Free delivery", text: "On selected cycles", Icon: Truck },
  { title: "Easy returns", text: "Simple return process", Icon: RotateCcw },
  { title: "Secure payment", text: "Safe checkout", Icon: ShieldCheck },
  { title: "Support", text: "Here to help you", Icon: Headphones },
];

function HeroSlider({ products }) {
  const [index, setIndex] = useState(0);

  const slides = products.filter((p) => p.category === "Cycles").slice(0, 4);

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [slides.length, index]);

  if (slides.length === 0) return null;

  const current = slides[index % slides.length];

  const move = (step) => {
    setIndex((prev) => (prev + step + slides.length) % slides.length);
  };

  return (
    <>
      <section className="slider">
        <div className="slider-text">
          <p className="slider-label">New collection</p>
          <h1>Ride what <span>moves you.</span></h1>
          <p>
            From daily commutes to weekend trails, find the cycle that fits
            your journey.
          </p>

          <div className="slider-buttons">
            <a href="#products">
              Shop now <ArrowRight size={16} />
            </a>
            <Link to="/cart">
              <ShoppingCart size={16} /> View cart
            </Link>
          </div>
        </div>

        <img key={current.id} src={current.image} alt={current.name} />

        <div className="slider-nav">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous cycle"
          >
            <ChevronLeft size={18} />
          </button>

          {slides.map((s, i) => (
            <i
              key={s.id}
              className={i === index ? "dot on" : "dot"}
            />
          ))}

          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next cycle"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </section>

      <div className="features">
        {FEATURES.map(({ title, text, Icon }) => (
          <div key={title}>
            <Icon size={22} />
            <p>
              <strong>{title}</strong>
              <small>{text}</small>
            </p>
          </div>
        ))}
      </div>
    </>
  );
}

export default HeroSlider;
