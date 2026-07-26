import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

const galleryImages = [
  {
    src: "/gallery-kefta.jpg",
    alt: "Kefta grillée sur braise — Al-Baraka",
    label: "Kefta Maison",
    labelAr: "الكفتة البلدية",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/gallery-mechoui.jpg",
    alt: "Méchoui traditionnel, agneau entier sur broche — Al-Baraka",
    label: "Méchoui Traditionnel",
    labelAr: "المشوي الكامل",
    span: "col-span-1",
  },
  {
    src: "/gallery-cuts.jpg",
    alt: "Découpe fraîche d'agneau halal — Al-Baraka",
    label: "Découpe Fraîche",
    labelAr: "لحم طازج",
    span: "col-span-1",
  },
  {
    src: "/gallery-charcoal.jpg",
    alt: "Braises ardentes, charbon de bois — Al-Baraka Grill",
    label: "Notre Braise",
    labelAr: "الجمر الحي",
    span: "col-span-1",
  },
  {
    src: "/gallery-shop.jpg",
    alt: "Devanture de la boucherie Al-Baraka, Salé",
    label: "Notre Boucherie",
    labelAr: "المجزرة",
    span: "col-span-1",
  },
  {
    src: "/gallery-brochettes.jpg",
    alt: "Brochettes marocaines — Al-Baraka",
    label: "Brochettes",
    labelAr: "البروشيت",
    span: "col-span-1",
  },
];

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [lightbox, setLightbox] = useState<null | (typeof galleryImages)[0]>(null);

  return (
    <section
      id="galerie"
      className="py-28 relative"
      data-testid="section-gallery"
    >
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
              Galerie
            </span>
            <div className="h-px w-12 ember-gradient" />
          </div>

          <h2
            className="text-4xl sm:text-5xl font-black mb-4 leading-tight"
            style={{ color: "hsl(30, 40%, 93%)" }}
          >
            La viande,
            <br />
            <span style={{ color: "hsl(10, 72%, 55%)" }}>le feu, l'art.</span>
          </h2>

          <p
            className="font-arabic text-lg"
            style={{ color: "hsl(36, 70%, 55%)", direction: "rtl" }}
          >
            كل صورة تحكي قصة — من البرقوق إلى الطبق
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[220px] md:auto-rows-[260px]">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group ${
                i === 0 ? "row-span-2" : ""
              }`}
              onClick={() => setLightbox(img)}
              data-testid={`gallery-image-${i}`}
              role="button"
              aria-label={`Voir en grand: ${img.label}`}
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setLightbox(img)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5"
                style={{
                  background:
                    "linear-gradient(to top, rgba(13,8,4,0.85) 0%, rgba(13,8,4,0.3) 60%, transparent 100%)",
                }}
              >
                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-bold text-sm" style={{ color: "hsl(30, 40%, 95%)" }}>
                      {img.label}
                    </p>
                    <p
                      className="font-arabic text-xs mt-0.5"
                      style={{ color: "hsl(36, 70%, 60%)", direction: "rtl" }}
                    >
                      {img.labelAr}
                    </p>
                  </div>
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(192,57,43,0.9)" }}
                  >
                    <ZoomIn size={16} style={{ color: "hsl(30, 40%, 97%)" }} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.93)" }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Aperçu: ${lightbox.label}`}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="w-full max-h-[80vh] object-contain rounded-2xl"
              />
              <div className="text-center mt-4">
                <p className="font-bold text-lg" style={{ color: "hsl(30, 40%, 93%)" }}>
                  {lightbox.label}
                </p>
                <p
                  className="font-arabic text-base"
                  style={{ color: "hsl(36, 70%, 58%)" }}
                >
                  {lightbox.labelAr}
                </p>
              </div>
              <button
                className="absolute -top-4 -right-4 w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "hsl(10, 72%, 45%)", color: "white" }}
                onClick={() => setLightbox(null)}
                aria-label="Fermer"
                data-testid="button-lightbox-close"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
