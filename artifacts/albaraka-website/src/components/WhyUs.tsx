import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, BadgeDollarSign, Leaf, ChefHat, Timer, MapPin } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "100٪ حلال معتمد",
    desc: "ذبح وفق الشريعة الإسلامية. الشهادة الرسمية معروضة في المحل.",
  },
  {
    icon: BadgeDollarSign,
    title: "أسعار عادلة",
    desc: "لا مفاجآت. أسعار واضحة وعادلة للحي، معروضة بكل شفافية.",
  },
  {
    icon: Leaf,
    title: "طازجية مضمونة",
    desc: "وصلات طازجة كل صباح. إذا ما كانش طازج، ما نبيعوش.",
  },
  {
    icon: ChefHat,
    title: "قصابون محترفون",
    desc: "عقود من المهنة. كل قطعة بدقة، وكل نصيحة بصدق.",
  },
  {
    icon: Timer,
    title: "خدمة سريعة",
    desc: "نحترم وقتكم. الخدمة سريعة وفعالة حتى في أوقات الذروة.",
  },
  {
    icon: MapPin,
    title: "جذورنا في سلا",
    desc: "نعرف زبائننا بأسمائهم. البركة هي مجزرة حيكم منذ الأزل.",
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
              className="text-xs font-semibold tracking-[0.2em] uppercase font-arabic"
              style={{ color: "hsl(10, 72%, 55%)" }}
            >
              لماذا تختارنا
            </span>
            <div className="h-px w-12 ember-gradient" />
          </div>

          <h2
            className="text-4xl sm:text-5xl font-black mb-4 leading-tight font-arabic"
            style={{ color: "hsl(30, 40%, 93%)" }}
          >
            ما الذي
            <br />
            <span style={{ color: "hsl(10, 72%, 55%)" }}>يميزنا</span>
          </h2>

          <p
            className="font-arabic text-lg"
            style={{ color: "hsl(36, 70%, 55%)", direction: "rtl" }}
          >
            الجودة ليست خياراً — هي طريقتنا في الحياة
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
                className="font-bold text-lg mb-3 font-arabic"
                style={{ color: "hsl(30, 40%, 90%)" }}
              >
                {feature.title}
              </h3>
              <p
                className="text-sm leading-relaxed font-arabic"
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
