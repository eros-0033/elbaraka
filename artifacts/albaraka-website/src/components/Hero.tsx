import { motion } from "framer-motion";
import { Phone, FileText, ChevronDown } from "lucide-react";

export default function Hero() {
  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="accueil"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
      data-testid="section-hero"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: "url('/hero.jpg')" }}
      />

      {/* Layered overlays for drama */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(13,8,4,0.55) 0%, rgba(13,8,4,0.3) 40%, rgba(13,8,4,0.7) 80%, rgba(13,8,4,0.95) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(192,57,43,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="inline-flex items-center gap-3 mb-8"
        >
          <div className="h-px w-12 ember-gradient" />
          <span
            className="text-xs font-semibold tracking-[0.25em] uppercase font-arabic"
            style={{ color: "hsl(36, 80%, 62%)" }}
          >
            حلال — سلا — منذ سنوات
          </span>
          <div className="h-px w-12 ember-gradient" />
        </motion.div>

        {/* Arabic headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="font-arabic hero-glow mb-4"
          style={{
            fontSize: "clamp(3rem, 9vw, 7rem)",
            fontWeight: 700,
            lineHeight: 1.15,
            color: "hsl(30, 45%, 94%)",
            direction: "rtl",
          }}
        >
          أحسن الكباب في سلا
        </motion.h1>

        {/* Arabic subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="text-lg md:text-xl font-medium mb-3 font-arabic"
          style={{ color: "hsl(30, 40%, 78%)" }}
        >
          أفضل مشوى في سلا — لحم طازج، 100٪ حلال
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="font-arabic text-base mb-10"
          style={{
            color: "hsl(36, 70%, 55%)",
            direction: "rtl",
          }}
        >
          مجزرة ومشواة البركة — 14 Av. Mediouna، سلا
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="tel:+212660824499"
            className="flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-base transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-2xl font-arabic"
            style={{
              background: "hsl(10, 72%, 45%)",
              color: "hsl(30, 40%, 97%)",
              boxShadow: "0 8px 30px rgba(192,57,43,0.5)",
            }}
            data-testid="button-call-hero"
          >
            <Phone size={18} strokeWidth={2.5} />
            <span>اتصل الآن</span>
          </a>

          <button
            onClick={scrollToContact}
            className="flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-base transition-all duration-300 hover:scale-105 active:scale-95 font-arabic"
            style={{
              background: "transparent",
              color: "hsl(30, 40%, 90%)",
              border: "2px solid rgba(230,126,34,0.6)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "rgba(230,126,34,0.1)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "transparent";
            }}
            data-testid="button-devis-hero"
          >
            <FileText size={18} strokeWidth={2} />
            <span>احصل على عرض سعر</span>
          </button>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="flex items-center justify-center gap-10 mt-16"
        >
          {[
            { value: "100٪", label: "حلال معتمد" },
            { value: "7/7", label: "مفتوح" },
            { value: "سلا", label: "منذ الأزل" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-2xl font-black font-arabic"
                style={{ color: "hsl(36, 80%, 62%)" }}
              >
                {stat.value}
              </div>
              <div
                className="text-xs font-medium mt-1 font-arabic"
                style={{ color: "hsl(30, 30%, 58%)" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          style={{ color: "hsl(36, 70%, 55%)" }}
        >
          <ChevronDown size={28} />
        </motion.div>
      </motion.div>
    </section>
  );
}
