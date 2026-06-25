import { MapPin, Phone, Send } from "lucide-react";
import { Seo } from "../components/Seo";
import { bookingUrl, contacts, phoneHref } from "../data/contacts";

export function ContactsPage() {
  return (
    <section className="page section">
      <Seo
        title="Контакты Beauty bar Baby — Муром"
        description="Адрес, телефон, время работы и карта Beauty bar Baby в Муроме."
      />
      <div className="contacts-layout">
        <div>
          <span className="eyebrow">Контакты</span>
          <h1>Контакты Beauty bar Baby</h1>
          <div className="contact-list">
            <p><strong>{contacts.name}</strong></p>
            <p><MapPin size={19} /> {contacts.address}</p>
            <p><Phone size={19} /> {contacts.phone}</p>
            <p>{contacts.workingHours}</p>
          </div>
          <div className="actions">
            <a className="btn" href={phoneHref}>Позвонить</a>
            <a className="btn btn-light" href={contacts.yandexMapsUrl} target="_blank" rel="noreferrer">Построить маршрут</a>
            <a className="btn btn-light" href={contacts.yandexMapsUrl} target="_blank" rel="noreferrer">Открыть в Яндекс.Картах</a>
          </div>
          <div className="socials">
            <a href={contacts.telegramUrl} target="_blank" rel="noreferrer"><Send size={18} /> Telegram</a>
            <a href={contacts.vkUrl} target="_blank" rel="noreferrer">VK</a>
          </div>
        </div>
        <a className="map-card" href={contacts.yandexMapsUrl} target="_blank" rel="noreferrer">
          <span>Муром</span>
          <strong>Советская улица, 75</strong>
          <em>Открыть карту</em>
        </a>
      </div>
    </section>
  );
}
