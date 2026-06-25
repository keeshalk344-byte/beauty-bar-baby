import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";

export function NotFoundPage({ title = "Страница не найдена" }: { title?: string }) {
  return (
    <section className="page section not-found">
      <Seo title={`${title} — Beauty bar Baby`} description="Запрошенная страница Beauty bar Baby не найдена." />
      <span className="eyebrow">404</span>
      <h1>{title}</h1>
      <p>Проверьте адрес или вернитесь к списку услуг.</p>
      <Link className="btn" to="/services">К услугам</Link>
    </section>
  );
}
