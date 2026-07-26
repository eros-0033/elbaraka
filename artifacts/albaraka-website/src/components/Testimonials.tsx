import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "محمد أ.",
    location: "سلا — طبريقت",
    rating: 5,
    text: "ما كاين كيف المشوي ديال البركة! درو ليا واحد المشوي لعيد بكمال وفريحة. شكراً بزاف، هاد الناس ولاو عيلة.",
    initials: "م.أ",
  },
  {
    name: "فاطمة ب.",
    location: "سلا — حي كريمة",
    rating: 5,
    text: "كل نهار الخميس كنجيب الكفتة من البركة. ولادي ما قبلوش يكلوها من بلاصة خرى. هي الكفتة المرجع في سلا.",
    initials: "ف.ب",
  },
  {
    name: "يوسف ك.",
    location: "سلا — المدينة",
    rating: 5,
    text: "المطعم ديالي كيتزود من البركة من تلاتة سنين. الجودة ما تتبدلش والأثمان بالعدل. شركاء بثقة حقيقية.",
    initials: "ي.ك",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1" aria-label={`${count} نجوم من 5`}>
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
              className="text-xs font-semibold tracking-[0.2em] uppercase font-arabic"
              style={{ color: "hsl(10, 72%, 55%)" }}
            >
              آراء العملاء
            </span>
            <div className="h-px w-12 ember-gradient" />
          </div>

          <h2
            className="text-4xl sm:text-5xl font-black mb-4 leading-tight font-arabic"
            style={{ color: "hsl(30, 40%, 93%)" }}
          >
            ماذا يقول
            <br />
            <span style={{ color: "hsl(36, 80%, 58%)" }}>عملاؤنا</span>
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

              {/* Main text */}
              <blockquote>
                <p
                  className="text-sm leading-relaxed font-arabic"
                  style={{ color: "hsl(30, 30%, 72%)", direction: "rtl" }}
                >
                  "{t.text}"
                </p>
              </blockquote>

              {/* Divider */}
              <div className="divider-ornament" />

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 font-arabic"
                  style={{
                    background: "rgba(192,57,43,0.2)",
                    color: "hsl(10, 72%, 65%)",
                  }}
                  aria-label={`صورة ${t.name}`}
                >
                  {t.initials}
                </div>
                <div>
                  <div
                    className="font-semibold text-sm font-arabic"
                    style={{ color: "hsl(30, 40%, 88%)" }}
                  >
                    {t.name}
                  </div>
                  <div className="text-xs font-arabic" style={{ color: "hsl(30, 20%, 50%)" }}>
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
