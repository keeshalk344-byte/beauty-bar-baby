import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Seo } from "../components/Seo";
import { bookingUrl } from "../data/contacts";
import { serviceCategories } from "../data/services";
import { NotFoundPage } from "./NotFoundPage";

export function ServiceCategoryPage() {
  const { slug } = useParams();
  const category = serviceCategories.find((item) => item.slug === slug);

  if (!category) {
    return <NotFoundPage title="Категория не найдена" />;
  }

  return (
    <section className="page section">
      <Seo
        title={`${category.title} — Beauty bar Baby`}
        description={`${category.fullDescription} Цены и запись в Beauty bar Baby, Муром.`}
      />
      <nav className="breadcrumbs">
        <Link to="/">Главная</Link>
        <span>/</span>
        <Link to="/services">Услуги</Link>
        <span>/</span>
        <span>{category.title}</span>
      </nav>
      <div className="category-hero">
        <span className="eyebrow">Категория</span>
        <h1>{category.title}</h1>
        <p>{category.fullDescription}</p>
        <a className="btn" href={bookingUrl}>Записаться</a>
      </div>
      <div className="price-list">
        {category.services.map((service) => (
          <article className="service-card" key={service.title}>
            <div>
              <h3>{service.title}</h3>
              {service.description && <p>{service.description}</p>}
              {service.time && <span className="time">Время: {service.time}</span>}
            </div>
            <strong>{service.price}</strong>
          </article>
        ))}
      </div>
      {category.note && <div className="note">{category.note}</div>}
      <div className="actions page-actions">
        <a className="btn" href={bookingUrl}>Записаться</a>
        <Link className="btn btn-light" to="/services"><ArrowLeft size={17} /> Назад к категориям</Link>
      </div>
    </section>
  );
}
