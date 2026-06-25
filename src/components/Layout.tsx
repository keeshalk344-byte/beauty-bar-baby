import { PropsWithChildren, useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { FloatingLines } from "./FloatingLines";
import { bookingUrl, contacts } from "../data/contacts";

const navItems = [
  { to: "/", label: "Главная" },
  { to: "/services", label: "Услуги" },
  { to: "/#works", label: "Наши работы", hash: "works" },
  { to: "/services/wedding", label: "Свадебный образ" },
  { to: "/contacts", label: "Контакты" },
];

export function Layout({ children }: PropsWithChildren) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.hash !== "#works") return;

    window.requestAnimationFrame(() => {
      document.getElementById("works")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, [location]);

  const handleWorksClick = () => {
    setOpen(false);

    if (location.pathname === "/") {
      document.getElementById("works")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    navigate("/#works");
  };

  return (
    <>
      <div className="site-lines-bg" aria-hidden="true">
        <FloatingLines
          linesGradient={["#ffb4c8", "#f3c7d2", "#e6c6b3", "#d7a88f"]}
          enabledWaves={["top", "middle", "bottom"]}
          lineCount={[8, 12, 16]}
          lineDistance={[8, 6, 5]}
          bendRadius={4.5}
          bendStrength={-0.35}
          animationSpeed={0.45}
          parallaxStrength={0.08}
          mixBlendMode="multiply"
        />
      </div>
      <header className="site-header">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <img src="/beauty-bar-baby-logo.png" alt="Beauty bar Baby" />
          <span>Beauty bar Baby</span>
        </Link>
        <button className="menu-button" onClick={() => setOpen((value) => !value)} aria-label="Открыть меню">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={open ? "nav nav-open" : "nav"}>
          {navItems.map((item) =>
            item.hash ? (
              <Link key={item.to} to={item.to} onClick={handleWorksClick}>
                {item.label}
              </Link>
            ) : (
              <NavLink key={item.to} to={item.to} end={item.to === "/" || item.to === "/services"} onClick={() => setOpen(false)}>
                {item.label}
              </NavLink>
            ),
          )}
          <a className="btn btn-small header-cta" href={bookingUrl}>
            Записаться
          </a>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div>
          <strong>{contacts.name}</strong>
          <p>Бьюти-бар в Муроме для макияжа, причесок, бровей, ресниц и ногтей.</p>
        </div>
        <div className="footer-links">
          {navItems.map((item) =>
            item.hash ? (
              <Link key={item.to} to={item.to} onClick={handleWorksClick}>
                {item.label}
              </Link>
            ) : (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ),
          )}
        </div>
        <div>
          <p>{contacts.address}</p>
          <a href={`tel:${contacts.phone.replace(/[^\d+]/g, "")}`}>{contacts.phone}</a>
          <a href={contacts.yandexMapsUrl} target="_blank" rel="noreferrer">
            Яндекс.Карты
          </a>
        </div>
        <p className="disclaimer">© 2026 Beauty bar Baby. Цены и состав услуг могут меняться. Актуальную информацию уточняйте при записи.</p>
      </footer>
    </>
  );
}
