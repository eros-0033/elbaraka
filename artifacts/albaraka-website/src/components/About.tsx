import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Heart, Users } from "lucide-react";

const pillars = [
  {
    icon: Award,
    title: "Halal Garanti",
    desc: "Chaque bête est abattue selon les règles islamiques strictes. Notre certification est renouvelée chaque année.",
  },
  {
    icon: Heart,
    title: "Fait avec Passion",
    desc: "Le feu, la braise, les épices — c'est un art que nous pratiquons avec fierté depuis des décennies.",
  },
  {
    icon: Users,
    title: "Ancré à Salé",
    desc: "Voisins, familles, commerçants — Al-Baraka est dans l'ADN de notre quartier. On se connaît ici.",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="apropos" className="py-28 relative" data-testid="section-about">
      {/* Background texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 80% 50%, rgba(192,57,43,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative"
          >
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ aspectRatio: "4/5" }}
            >
              <img
                src="/about.jpg"
                alt="Notre boucher artisan à Al-Baraka"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Overlay tint */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(192,57,43,0.15) 0%, transparent 60%)",
                }}
              />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-6 -right-4 sm:-right-8 rounded-xl px-6 py-5 shadow-2xl"
              style={{
                background: "hsl(22, 38%, 11%)",
                border: "1px solid rgba(192,57,43,0.3)",
              }}
            >
              <div
                className="font-arabic text-3xl font-bold"
                style={{ color: "hsl(36, 80%, 62%)" }}
              >
                البركة
              </div>
              <div
                className="text-xs font-semibold tracking-widest uppercase mt-1"
                style={{ color: "hsl(30, 30%, 55%)" }}
              >
                Salé, Maroc
              </div>
            </motion.div>

            {/* Decorative border */}
            <div
              className="absolute -top-4 -left-4 w-24 h-24 rounded-tl-2xl pointer-events-none"
              style={{
                border: "2px solid hsl(10, 72%, 45%)",
                borderRight: "none",
                borderBottom: "none",
              }}
            />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
          >
            {/* Section badge */}
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 ember-gradient" />
              <span
                className="text-xs font-semibold tracking-[0.2em] uppercase"
                style={{ color: "hsl(10, 72%, 55%)" }}
              >
                Notre Histoire
              </span>
            </div>

            <h2
              className="text-4xl sm:text-5xl font-black mb-3 leading-tight"
              style={{ color: "hsl(30, 40%, 93%)" }}
            >
              Une famille,
              <br />
              <span style={{ color: "hsl(10, 72%, 55%)" }}>
                un quartier,
              </span>
              <br />
              une passion.
            </h2>

            <p
              className="font-arabic text-lg mb-6 dir-rtl"
              style={{ color: "hsl(36, 70%, 58%)", direction: "rtl" }}
            >
              نحن هنا منذ زمن طويل، نخدم أهل سلا بالمحبة والأمانة
            </p>

            <div
              className="text-base leading-relaxed mb-6 space-y-4"
              style={{ color: "hsl(30, 25%, 68%)" }}
            >
              <p>
                Chez Al-Baraka, on ne vend pas simplement de la viande — on entretient une relation de confiance avec chaque famille qui franchit notre porte. Notre boucherie est un pilier du quartier Mediouna depuis des années, portée par la même exigence : de la fraîcheur, du respect, et des prix honnêtes.
              </p>
              <p>
                Notre méchoui cuit sur braise, nos keftas pétries à la main, nos brochettes marinées avec des épices sélectionnées — tout est fait avec le soin d'un artisan qui signe son travail.
              </p>
            </div>

            {/* Pillars */}
            <div className="grid grid-cols-1 gap-4 mt-8">
              {pillars.map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.12 }}
                  className="flex items-start gap-4 rounded-xl p-4"
                  style={{
                    background: "hsl(22, 38%, 10%)",
                    border: "1px solid rgba(192,57,43,0.15)",
                  }}
                >
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: "rgba(192,57,43,0.15)" }}
                  >
                    <pillar.icon
                      size={20}
                      style={{ color: "hsl(10, 72%, 55%)" }}
                    />
                  </div>
                  <div>
                    <div
                      className="font-bold text-sm mb-1"
                      style={{ color: "hsl(30, 40%, 88%)" }}
                    >
                      {pillar.title}
                    </div>
                    <div
                      className="text-sm leading-relaxed"
                      style={{ color: "hsl(30, 20%, 58%)" }}
                    >
                      {pillar.desc}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
