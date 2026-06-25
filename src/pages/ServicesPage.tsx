import { ServiceCategoryGrid } from "../components/ServiceCategoryGrid";
import { Seo } from "../components/Seo";

export function ServicesPage() {
  return (
    <section className="page section">
      <Seo
        title="Услуги Beauty bar Baby — категории и цены"
        description="Выберите категорию услуг Beauty bar Baby: брови, ресницы, макияж, волосы, свадебный образ, маникюр и педикюр."
      />
      <div className="section-heading center">
        <span className="eyebrow">Каталог</span>
        <h1>Услуги Beauty bar Baby</h1>
        <p>Выберите категорию, чтобы посмотреть подробное описание услуг и актуальные цены.</p>
      </div>
      <ServiceCategoryGrid />
    </section>
  );
}
