import { Facebook, Instagram, MessageCircle } from "lucide-react";

export default function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="relative pt-16 pb-8"
      style={{
        background: "hsl(22, 44%, 4%)",
        borderTop: "1px solid rgba(192,57,43,0.2)",
      }}
      data-testid="footer"
    >
      {/* Top ember line */}
      <div className="ember-gradient h-px absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <div
                className="font-arabic text-4xl font-bold mb-1"
                style={{ color: "hsl(36, 80%, 60%)" }}
              >
                البركة
              </div>
              <div
                className="text-sm font-semibold tracking-widest uppercase"
                style={{ color: "hsl(10, 72%, 50%)" }}
              >
                Al-Baraka
              </div>
            </div>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: "hsl(30, 20%, 55%)" }}
            >
              مجزرة ومشواة البركة — Boucherie & Grill halal au cœur de Salé.
              Fraîcheur, tradition, et fierté depuis des décennies.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {[
                { icon: Facebook, href: "#", label: "Facebook", color: "hsl(220, 60%, 62%)" },
                { icon: Instagram, href: "#", label: "Instagram", color: "hsl(330, 65%, 60%)" },
                { icon: MessageCircle, href: "https://wa.me/212000000000", label: "WhatsApp", color: "hsl(140, 55%, 50%)" },
              ].map(({ icon: Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                  data-testid={`link-social-${label.toLowerCase()}`}
                >
                  <Icon size={17} style={{ color }} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-5"
              style={{ color: "hsl(10, 72%, 55%)" }}
            >
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Accueil", href: "#accueil" },
                { label: "À Propos", href: "#apropos" },
                { label: "Nos Services", href: "#services" },
                { label: "Galerie", href: "#galerie" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className="text-sm transition-colors duration-200 hover:opacity-100"
                    style={{ color: "hsl(30, 20%, 58%)" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color = "hsl(36, 80%, 60%)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color = "hsl(30, 20%, 58%)";
                    }}
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-5"
              style={{ color: "hsl(10, 72%, 55%)" }}
            >
              Informations
            </h4>
            <div className="space-y-3 text-sm" style={{ color: "hsl(30, 20%, 58%)" }}>
              <p>
                <span className="font-semibold" style={{ color: "hsl(30, 30%, 70%)" }}>
                  Adresse :
                </span>{" "}
                14 Av. Mediouna, Salé
              </p>
              <p>
                <span className="font-semibold" style={{ color: "hsl(30, 30%, 70%)" }}>
                  Tel :
                </span>{" "}
                <a
                  href="tel:+212000000000"
                  className="hover:opacity-80 transition-opacity"
                  style={{ color: "hsl(10, 72%, 58%)" }}
                  data-testid="link-footer-phone"
                >
                  +212 6XX-XXXXXX
                </a>
              </p>
              <p>
                <span className="font-semibold" style={{ color: "hsl(30, 30%, 70%)" }}>
                  Lun–Sam :
                </span>{" "}
                7h – 21h
              </p>
              <p>
                <span className="font-semibold" style={{ color: "hsl(30, 30%, 70%)" }}>
                  Dimanche :
                </span>{" "}
                7h – 14h
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p className="text-xs" style={{ color: "hsl(30, 15%, 40%)" }}>
            © 2025 مجزرة ومشواة البركة — Al-Baraka Butchery & Grill. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4 text-xs" style={{ color: "hsl(30, 15%, 40%)" }}>
            <a
              href="#"
              className="hover:opacity-70 transition-opacity"
              data-testid="link-footer-privacy"
            >
              Confidentialité
            </a>
            <span>·</span>
            <a
              href="#"
              className="hover:opacity-70 transition-opacity"
              data-testid="link-footer-terms"
            >
              Conditions
            </a>
            <span>·</span>
            <span>Fait avec ❤️ à Salé</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
