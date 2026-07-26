import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Beef,
  Flame,
  Crown,
  Scissors,
  Package,
  Zap,
  ShieldCheck,
  Truck,
} from "lucide-react";

const services = [
  {
    icon: Beef,
    title: "Viande Fraîche",
    titleAr: "لحم طازج",
    desc: "Agneaux et bœufs sélectionnés quotidiennement. Coupes classiques et spéciales.",
    accent: "ember",
  },
  {
    icon: Flame,
    title: "Kefta & Brochettes",
    titleAr: "كفتة وبروشيت",
    desc: "Pétries à la main, marinées aux épices marocaines, cuites sur charbon de bois.",
    accent: "gold",
  },
  {
    icon: Crown,
    title: "Méchoui",
    titleAr: "المشوي الكامل",
    desc: "Agneau entier rôti en tradition. Pour mariages, fêtes et grandes occasions.",
    accent: "ember",
  },
  {
    icon: Scissors,
    title: "Découpe Sur Mesure",
    titleAr: "تقطيع حسب الطلب",
    desc: "Votre boucher taille exactement ce que vous voulez — rien de plus, rien de moins.",
    accent: "gold",
  },
  {
    icon: Package,
    title: "Commande en Gros",
    titleAr: "طلبيات بالجملة",
    desc: "Restaurants, traiteurs, événements. Volumes importants avec tarifs préférentiels.",
    accent: "ember",
  },
  {
    icon: Zap,
    title: "Service Rapide",
    titleAr: "خدمة سريعة",
    desc: "Vous êtes pressé ? On vous sert en quelques minutes. Sans compromis sur la qualité.",
    accent: "gold",
  },
  {
    icon: ShieldCheck,
    title: "Halal Certifié",
    titleAr: "حلال معتمد",
    desc: "Abattage conforme aux règles islamiques. Certification vérifiée et renouvelée.",
    accent: "ember",
  },
  {
    icon: Truck,
    title: "Livraison Locale",
    titleAr: "توصيل محلي",
    desc: "Livraison à domicile dans les quartiers de Salé. Appelez pour les modalités.",
    accent: "gold",
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="services"
      className="py-28 relative"
      data-testid="section-services"
    >
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(13,8,4,0) 0%, rgba(26,16,8,0.6) 50%, rgba(13,8,4,0) 100%)",
        }}
      />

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
              Nos Services
            </span>
            <div className="h-px w-12 ember-gradient" />
          </div>

          <h2
            className="text-4xl sm:text-5xl font-black mb-4 leading-tight"
            style={{ color: "hsl(30, 40%, 93%)" }}
          >
            Tout ce dont vous
            <br />
            <span style={{ color: "hsl(36, 80%, 58%)" }}>avez besoin</span>
          </h2>

          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: "hsl(30, 25%, 62%)" }}
          >
            De la viande fraîche du matin au méchoui du vendredi soir — Al-Baraka vous accompagne à chaque occasion.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className="service-card rounded-2xl p-6 flex flex-col gap-4"
              style={{
                background: "hsl(22, 38%, 10%)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              data-testid={`card-service-${i}`}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background:
                    service.accent === "ember"
                      ? "rgba(192,57,43,0.15)"
                      : "rgba(230,126,34,0.12)",
                }}
              >
                <service.icon
                  size={22}
                  style={{
                    color:
                      service.accent === "ember"
                        ? "hsl(10, 72%, 58%)"
                        : "hsl(36, 80%, 60%)",
                  }}
                />
              </div>

              {/* Text */}
              <div>
                <h3
                  className="font-bold text-base mb-1"
                  style={{ color: "hsl(30, 40%, 90%)" }}
                >
                  {service.title}
                </h3>
                <p
                  className="font-arabic text-sm mb-2"
                  style={{
                    color:
                      service.accent === "ember"
                        ? "hsl(10, 60%, 55%)"
                        : "hsl(36, 70%, 55%)",
                    direction: "rtl",
                  }}
                >
                  {service.titleAr}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "hsl(30, 20%, 58%)" }}>
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
