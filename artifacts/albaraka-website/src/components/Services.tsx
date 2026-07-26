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
    title: "لحم طازج",
    desc: "خراف وبقر مختارة يومياً. قطع كلاسيكية وخاصة حسب الطلب.",
    accent: "ember",
  },
  {
    icon: Flame,
    title: "كفتة وبروشيت",
    desc: "معجونة باليد، متبلة بالبهارات المغربية، مشوية على فحم الخشب.",
    accent: "gold",
  },
  {
    icon: Crown,
    title: "المشوي الكامل",
    desc: "خروف كامل مشوي بالطريقة التقليدية. للأعراس والأعياد والمناسبات الكبرى.",
    accent: "ember",
  },
  {
    icon: Scissors,
    title: "تقطيع حسب الطلب",
    desc: "قصابك يقطع بالضبط ما تريده — لا أكثر، لا أقل.",
    accent: "gold",
  },
  {
    icon: Package,
    title: "طلبيات بالجملة",
    desc: "مطاعم ومطابخ ومناسبات. كميات كبيرة بأسعار تفضيلية.",
    accent: "ember",
  },
  {
    icon: Zap,
    title: "خدمة سريعة",
    desc: "مستعجل؟ نخدمك في دقائق معدودة. دون أي تنازل عن الجودة.",
    accent: "gold",
  },
  {
    icon: ShieldCheck,
    title: "حلال معتمد",
    desc: "ذبح وفق أحكام الشريعة الإسلامية. شهادة موثقة ومجددة باستمرار.",
    accent: "ember",
  },
  {
    icon: Truck,
    title: "توصيل محلي",
    desc: "توصيل لعزيزكم في أحياء سلا. اتصلوا بنا للتفاصيل.",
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
              className="text-xs font-semibold tracking-[0.2em] uppercase font-arabic"
              style={{ color: "hsl(10, 72%, 55%)" }}
            >
              خدماتنا
            </span>
            <div className="h-px w-12 ember-gradient" />
          </div>

          <h2
            className="text-4xl sm:text-5xl font-black mb-4 leading-tight font-arabic"
            style={{ color: "hsl(30, 40%, 93%)" }}
          >
            كل ما
            <br />
            <span style={{ color: "hsl(36, 80%, 58%)" }}>تحتاجه</span>
          </h2>

          <p
            className="text-base max-w-xl mx-auto font-arabic"
            style={{ color: "hsl(30, 25%, 62%)" }}
          >
            من اللحم الطازج صباحاً إلى مشوي الجمعة مساءً — البركة معكم في كل مناسبة.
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
                  className="font-bold text-base mb-2 font-arabic"
                  style={{ color: "hsl(30, 40%, 90%)" }}
                >
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed font-arabic" style={{ color: "hsl(30, 20%, 58%)" }}>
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
