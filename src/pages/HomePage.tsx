import { Link } from "react-router-dom";
import { CalendarHeart, MapPin, Phone } from "lucide-react";
import { ServiceCategoryGrid } from "../components/ServiceCategoryGrid";
import { Seo } from "../components/Seo";
import { SplitText } from "../components/SplitText";
import { WorksCarousel } from "../components/WorksCarousel";
import { bookingUrl, contacts, phoneHref } from "../data/contacts";
import { works } from "../data/works";

const benefits = [
  "Образ в одном месте",
  "Брови, ресницы, макияж, волосы и ногти",
  "Услуги для невест",
  "Аккуратные мастера",
  "Уютная атмосфера",
  "Возможность выезда и сопровождения",
];

export function HomePage() {
  return (
    <>
      <Seo
        title="Beauty bar Baby — бьюти-бар в Муроме"
        description="Макияж, прически, брови, ресницы, маникюр, педикюр и свадебные сборы в Beauty bar Baby в Муроме."
      />
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Бьюти-бар в Муроме</span>
          <SplitText
            tag="h1"
            text="Beauty bar Baby — бьюти-бар в Муроме для идеального образа"
            className="hero-title"
            delay={24}
            duration={1.2}
            ease="power3.out"
            from={{ opacity: 0, y: 38 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-80px"
            textAlign="left"
            splitType="words"
          />
          <p>Макияж, прически, брови, ресницы, маникюр, педикюр и свадебные сборы в уютной атмосфере.</p>
          <div className="actions">
            <Link className="btn" to="/services">Посмотреть услуги</Link>
            <a className="btn btn-light" href={bookingUrl}>Записаться</a>
          </div>
        </div>
        <div className="hero-visual desktop-only-visual">
          <img src="/beauty-bar-baby-logo.png" alt="Логотип Beauty bar Baby" />
        </div>
      </section>

      <section className="section card-section">
        <div className="section-heading">
          <span className="eyebrow">Почему выбирают нас</span>
          <h2>Все для спокойной подготовки и красивого результата</h2>
        </div>
        <div className="benefits-grid">
          {benefits.map((benefit) => (
            <div className="benefit-card" key={benefit}>
              <CalendarHeart size={22} />
              <span>{benefit}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section card-section" id="services">
        <div className="section-heading">
          <span className="eyebrow">Категории услуг</span>
          <h2>Выберите нужное направление</h2>
        </div>
        <ServiceCategoryGrid />
      </section>

      <section className="wedding-promo">
        <div>
          <span className="eyebrow">Для невест</span>
          <h2>Свадебный образ без спешки и лишнего стресса</h2>
          <p>Подберем макияж и прическу под платье, стиль свадьбы и индивидуальность невесты. Возможна репетиция образа, выезд и сопровождение в день свадьбы.</p>
        </div>
        <div className="actions">
          <Link className="btn" to="/services/wedding">Подробнее о свадебном образе</Link>
          <a className="btn btn-light" href={bookingUrl}>Обсудить дату</a>
        </div>
      </section>

      <section className="section works-section" id="works">
        <div className="section-heading center">
          <h2>Наши работы</h2>
          <p>Примеры образов, макияжа, укладок, бровей, ресниц, маникюра и свадебных работ Beauty bar Baby.</p>
        </div>
        <WorksCarousel photos={works} />
        <div className="works-cta">
          <div>
            <h3>Хотите такой же образ?</h3>
            <p>Запишитесь в Beauty bar Baby, и мы подберем услугу под ваш повод, стиль и настроение.</p>
          </div>
          <div className="actions">
            <a className="btn" href={bookingUrl}>Записаться</a>
            <a className="btn btn-light" href="#services">Посмотреть услуги</a>
          </div>
        </div>
      </section>

      <section className="contact-strip">
        <div><MapPin size={20} />{contacts.address}</div>
        <div><Phone size={20} />{contacts.phone}</div>
        <a className="btn btn-small" href={phoneHref}>Позвонить</a>
        <a className="btn btn-small btn-light" href={contacts.yandexMapsUrl} target="_blank" rel="noreferrer">Открыть в Яндекс.Картах</a>
        <a className="btn btn-small" href={bookingUrl}>Записаться</a>
      </section>
    </>
  );
}
