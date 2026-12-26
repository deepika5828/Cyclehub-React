import { Link } from "react-router-dom";
import { ArrowRight, Bike, ShieldCheck, Headphones } from "lucide-react";
import useProducts from "../hooks/useProducts";
import "./PromoSection.css";

const BANNERS = [
  { style: "dark", label: "City comfort", title: "Daily Rides",
    text: "Smooth and simple cycles for everyday travel.", button: "Explore cycles" },
  { style: "light", label: "Trail ready", title: "Weekend Adventures",
    text: "Take the longer road and enjoy the journey.", button: "Shop now" },
];

const BENEFITS = [
  { Icon: Bike, title: "Quality cycles", text: "Rides for every age" },
  { Icon: ShieldCheck, title: "Trusted brands", text: "Hero, Firefox and more" },
  { Icon: Headphones, title: "Friendly support", text: "Here to help you choose" },
];

function PromoSection() {
  const { data } = useProducts();
  const images = ["Lectro", "Rockrider"].map((word) =>
  data.find((p) => p.name.includes(word))
);

  return (
    <section className="promo">
      <div className="promo-banners">
        {BANNERS.map((b, i) => {
          const cycle = images[i];
          return (
            <article key={b.title} className={`promo-banner ${b.style}`}>
              <div className="promo-text">
                <span>{b.label}</span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
                <Link to="/shop">{b.button} <ArrowRight size={16} /></Link>
              </div>
              {cycle && <img src={cycle.image} alt={cycle.name} />}
            </article>
          );
        })}
      </div>

      <div className="promo-benefits">
        {BENEFITS.map(({ Icon, title, text }) => (
          <div key={title}>
            <Icon size={28} />
            <p><strong>{title}</strong><small>{text}</small></p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PromoSection;