import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";

const navLinks = [
  { label: "الرئيسية", href: "#accueil" },
  { label: "من نحن", href: "#apropos" },
  { label: "خدماتنا", href: "#services" },
  { label: "المعرض", href: "#galerie" },
  { label: "اتصل بنا", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-nav py-3" : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#accueil"
            onClick={(e) => { e.preventDefault(); handleNavClick("#accueil"); }}
            className="flex flex-col leading-none group"
            data-testid="link-logo"
          >
            <span
              className="font-arabic text-2xl font-bold text-gold"
              style={{ color: "hsl(36, 80%, 62%)", lineHeight: 1.1 }}
            >
              البركة
            </span>
            <span
              className="text-xs font-semibold tracking-widest uppercase"
              style={{ color: "hsl(30, 40%, 70%)", letterSpacing: "0.15em" }}
            >
              Al-Baraka
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="nav-link text-sm font-medium transition-colors duration-200 font-arabic"
                style={{ color: "hsl(30, 35%, 80%)" }}
                data-testid={`link-nav-${link.href.replace("#", "")}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+212660824499"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 hover:scale-105 active:scale-95 font-arabic"
              style={{
                background: "hsl(10, 72%, 45%)",
                color: "hsl(30, 40%, 96%)",
                boxShadow: "0 4px 15px rgba(192,57,43,0.4)",
              }}
              data-testid="button-call-nav"
            >
              <Phone size={15} strokeWidth={2.5} />
              <span>اتصل الآن</span>
            </a>

            <button
              className="lg:hidden p-2 rounded-lg transition-colors"
              style={{ color: "hsl(30, 40%, 80%)" }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="فتح القائمة"
              data-testid="button-menu-toggle"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden"
            style={{ background: "rgba(13, 8, 4, 0.97)" }}
          >
            <div className="px-6 pt-4 pb-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className="text-base font-medium py-2 border-b transition-colors font-arabic"
                  style={{
                    color: "hsl(30, 40%, 85%)",
                    borderColor: "rgba(192,57,43,0.2)",
                  }}
                  data-testid={`link-mobile-${link.href.replace("#", "")}`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:+212660824499"
                className="flex items-center justify-center gap-2 py-3 rounded-lg font-semibold mt-2 font-arabic"
                style={{
                  background: "hsl(10, 72%, 45%)",
                  color: "hsl(30, 40%, 96%)",
                }}
                data-testid="button-call-mobile"
              >
                <Phone size={16} />
                <span>اتصل الآن</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
