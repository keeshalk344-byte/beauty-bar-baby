import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { BorderGlow } from "./BorderGlow";
import { ServiceCategory, serviceCategories } from "../data/services";

function getMinPrice(category: ServiceCategory) {
  const prices = category.services
    .map((service) => {
      const match = service.price.match(/[\d\s]+/);
      return match ? Number(match[0].replace(/\s/g, "")) : null;
    })
    .filter((price): price is number => price !== null && Number.isFinite(price));

  if (!prices.length) return null;

  return Math.min(...prices).toLocaleString("ru-RU");
}

export function ServiceCategoryGrid() {
  return (
    <div className="category-grid">
      {serviceCategories.map((category) => (
        <BorderGlow
          key={category.slug}
          className="category-glow"
          edgeSensitivity={10}
          glowColor="342 88 70"
          backgroundColor="#fffaf4"
          borderRadius={26}
          glowRadius={50}
          glowIntensity={2}
          coneSpread={26}
          colors={["#ff9fbd", "#f36f9e", "#e8b0c0"]}
          fillOpacity={0.22}
        >
          <article className="category-card">
            <span className="card-kicker">Beauty service</span>
            <h3>{category.title}</h3>
            {getMinPrice(category) && <strong className="category-price">от {getMinPrice(category)} ₽</strong>}
            <p>{category.shortDescription}</p>
            <Link className="text-button" to={`/services/${category.slug}`}>
              Подробнее и цены <ArrowRight size={17} />
            </Link>
          </article>
        </BorderGlow>
      ))}
    </div>
  );
}
