import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Mohammed A.",
    location: "Salé — Tabriquet",
    rating: 5,
    text: "Kayn chi méchoui bhal dial Al-Baraka? Ma kaynsh! Dar liya wahed lmechoui l'Aïd bkol kamalet w lfriha. Merci bzef, had ennass wla famille.",
    textFr: "Rien ne vaut le méchoui d'Al-Baraka. Ils ont préparé le méchoui de l'Aïd pour toute ma famille — parfait jusqu'au dernier morceau.",
    initials: "MA",
  },
  {
    name: "Fatima B.",
    location: "Salé — Hay Karima",
    rating: 5,
    text: "Kol nhar l-khamis kanjib kefta men Al-Baraka. Nta'rfa ila kefta tatab3i, man dik l-kefta li t3arfha. Les enfants adorent — ils savent la différence.",
    textFr: "Chaque jeudi je prends la kefta d'Al-Baraka. Les enfants refusent d'en manger ailleurs. C'est la kefta de référence à Salé.",
    initials: "FB",
  },
  {
    name: "Youssef K.",
    location: "Salé — Médina",
    rating: 5,
    text: "Mon restaurant s'approvisionne chez Al-Baraka depuis trois ans. La qualité ne bouge pas, les prix restent justes. Partenaires de confiance.",
    textFr: "Fournisseur exclusif de mon restaurant depuis 3 ans. La régularité de la qualité, c'est rare. Je recommande sans hésitation.",
    initials: "YK",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1" aria-label={`${count} étoiles sur 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          fill={i < count ? "hsl(36, 80%, 58%)" : "none"}
          stroke={i < count ? "hsl(36, 80%, 58%)" : "hsl(30, 20%, 40%)"}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-28 relative" data-testid="section-testimonials">
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(192,57,43,0.05) 0%, transparent 60%)",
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
              Témoignages
            </span>
            <div className="h-px w-12 ember-gradient" />
          </div>

          <h2
            className="text-4xl sm:text-5xl font-black mb-4 leading-tight"
            style={{ color: "hsl(30, 40%, 93%)" }}
          >
            Ce que disent
            <br />
            <span style={{ color: "hsl(36, 80%, 58%)" }}>nos clients</span>
          </h2>

          <p
            className="font-arabic text-lg"
            style={{ color: "hsl(36, 70%, 55%)", direction: "rtl" }}
          >
            كلام العملاء هو أحسن شهادة لنا
          </p>
        </motion.div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="relative rounded-2xl p-7 flex flex-col gap-4"
              style={{
                background: "hsl(22, 38%, 10%)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              data-testid={`card-testimonial-${i}`}
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 opacity-15">
                <Quote size={36} style={{ color: "hsl(10, 72%, 55%)" }} />
              </div>

              {/* Rating */}
              <StarRating count={t.rating} />

              {/* Main text — Darija/French mixed */}
              <blockquote>
                <p
                  className="text-sm leading-relaxed italic mb-3"
                  style={{ color: "hsl(30, 30%, 72%)" }}
                >
                  "{t.text}"
                </p>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "hsl(30, 20%, 55%)" }}
                >
                  {t.textFr}
                </p>
              </blockquote>

              {/* Divider */}
              <div className="divider-ornament" />

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                  style={{
                    background: "rgba(192,57,43,0.2)",
                    color: "hsl(10, 72%, 65%)",
                  }}
                  aria-label={`Avatar de ${t.name}`}
                >
                  {t.initials}
                </div>
                <div>
                  <div
                    className="font-semibold text-sm"
                    style={{ color: "hsl(30, 40%, 88%)" }}
                  >
                    {t.name}
                  </div>
                  <div className="text-xs" style={{ color: "hsl(30, 20%, 50%)" }}>
                    {t.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
