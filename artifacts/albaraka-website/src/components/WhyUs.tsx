import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, BadgeDollarSign, Leaf, ChefHat, Timer, MapPin } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "100% Halal Certifié",
    titleAr: "حلال 100%",
    desc: "Abattage selon la charia. Certification officielle affichée en boutique.",
  },
  {
    icon: BadgeDollarSign,
    title: "Prix Honnêtes",
    titleAr: "أسعار عادلة",
    desc: "Pas de surprises. Des tarifs justes pour le quartier, affichés clairement.",
  },
  {
    icon: Leaf,
    title: "Fraîcheur Garantie",
    titleAr: "طازجية مضمونة",
    desc: "Livraisons fraîches chaque matin. Si c'est pas frais, on le sert pas.",
  },
  {
    icon: ChefHat,
    title: "Bouchers Experts",
    titleAr: "قصابون محترفون",
    desc: "Des décennies de métier. Chaque coupe est précise, chaque conseil sincère.",
  },
  {
    icon: Timer,
    title: "Service Rapide",
    titleAr: "خدمة سريعة",
    desc: "On respecte votre temps. Le service est efficace, même aux heures de pointe.",
  },
  {
    icon: MapPin,
    title: "Ancré dans Salé",
    titleAr: "جذورنا في سلا",
    desc: "On connaît nos clients par leur prénom. Al-Baraka, c'est votre boucherie de quartier.",
  },
];

export default function WhyUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      className="py-28 relative overflow-hidden"
      data-testid="section-whyus"
    >
      {/* Large Arabic watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-arabic text-[20rem] font-black opacity-[0.025] leading-none"
          style={{ color: "hsl(10, 72%, 50%)" }}
        >
          البركة
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 ember-gradient" />
            <span
              className="text-xs font-semibold tracking-[0.2em] uppercase"
              style={{ color: "hsl(10, 72%, 55%)" }}
            >
              Pourquoi Nous Choisir
            </span>
            <div className="h-px w-12 ember-gradient" />
          </div>

          <h2
            className="text-4xl sm:text-5xl font-black mb-4 leading-tight"
            style={{ color: "hsl(30, 40%, 93%)" }}
          >
            Ce qui nous rend
            <br />
            <span style={{ color: "hsl(10, 72%, 55%)" }}>différents</span>
          </h2>

          <p
            className="font-arabic text-lg"
            style={{ color: "hsl(36, 70%, 55%)", direction: "rtl" }}
          >
            الجودة ليست خيارا — هي طريقتنا في الحياة
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative rounded-2xl p-7 transition-all duration-300"
              style={{
                background: "hsl(22, 38%, 10%)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "rgba(192,57,43,0.35)";
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "rgba(255,255,255,0.05)";
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(0)";
              }}
              data-testid={`card-feature-${i}`}
            >
              {/* Number */}
              <div
                className="absolute top-5 right-5 text-5xl font-black leading-none select-none"
                style={{ color: "rgba(192,57,43,0.08)" }}
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                style={{ background: "rgba(192,57,43,0.12)" }}
              >
                <feature.icon size={26} style={{ color: "hsl(10, 72%, 58%)" }} />
              </div>

              {/* Title */}
              <h3
                className="font-bold text-lg mb-1"
                style={{ color: "hsl(30, 40%, 90%)" }}
              >
                {feature.title}
              </h3>
              <p
                className="font-arabic text-sm mb-3"
                style={{ color: "hsl(36, 65%, 52%)", direction: "rtl" }}
              >
                {feature.titleAr}
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "hsl(30, 20%, 58%)" }}
              >
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
