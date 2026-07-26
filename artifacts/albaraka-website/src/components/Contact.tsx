import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, MapPin, Clock, Send, Facebook, Instagram, MessageCircle } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-28 relative"
      data-testid="section-contact"
    >
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 70% 30%, rgba(192,57,43,0.04) 0%, transparent 55%)",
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
              تواصل معنا
            </span>
            <div className="h-px w-12 ember-gradient" />
          </div>

          <h2
            className="text-4xl sm:text-5xl font-black mb-4 leading-tight font-arabic"
            style={{ color: "hsl(30, 40%, 93%)" }}
          >
            زوروا مجزرة البركة
            <br />
            <span style={{ color: "hsl(36, 80%, 58%)" }}>في سلا</span>
          </h2>

          <p
            className="font-arabic text-lg"
            style={{ color: "hsl(36, 70%, 55%)", direction: "rtl" }}
          >
            نحن هنا — تفضلوا
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            {/* Phone — prominent */}
            <div
              className="rounded-2xl p-7"
              style={{
                background: "hsl(22, 38%, 10%)",
                border: "1px solid rgba(192,57,43,0.25)",
              }}
            >
              <div className="flex items-center gap-4 mb-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(192,57,43,0.15)" }}
                >
                  <Phone size={22} style={{ color: "hsl(10, 72%, 58%)" }} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest font-arabic" style={{ color: "hsl(30, 25%, 55%)" }}>
                    اتصلوا بنا
                  </p>
                  <p className="text-xs font-arabic" style={{ color: "hsl(30, 20%, 45%)" }}>
                    نستقبل طلباتكم باستمرار
                  </p>
                </div>
              </div>
              <a
                href="tel:+212660824499"
                className="block text-3xl font-black transition-colors hover:opacity-80"
                style={{ color: "hsl(10, 72%, 58%)" }}
                data-testid="link-phone"
              >
                06 60 82 44 99
              </a>
              <p className="text-sm mt-2 font-arabic" style={{ color: "hsl(30, 25%, 58%)" }}>
                نجيب على أسئلتكم ونستقبل طلباتكم.
              </p>
            </div>

            {/* Address */}
            <div
              className="rounded-2xl p-6"
              style={{
                background: "hsl(22, 38%, 10%)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: "rgba(230,126,34,0.12)" }}
                >
                  <MapPin size={18} style={{ color: "hsl(36, 80%, 58%)" }} />
                </div>
                <div>
                  <p className="font-bold text-base mb-1 font-arabic" style={{ color: "hsl(30, 40%, 90%)" }}>
                    عنواننا
                  </p>
                  <p className="text-sm font-arabic" style={{ color: "hsl(30, 25%, 65%)" }}>
                    14 Av. Mediouna
                  </p>
                  <p className="text-sm font-arabic" style={{ color: "hsl(30, 25%, 55%)" }}>
                    سلا، المغرب
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div
              className="rounded-2xl p-6"
              style={{
                background: "hsl(22, 38%, 10%)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: "rgba(230,126,34,0.12)" }}
                >
                  <Clock size={18} style={{ color: "hsl(36, 80%, 58%)" }} />
                </div>
                <div className="w-full">
                  <p className="font-bold text-base mb-3 font-arabic" style={{ color: "hsl(30, 40%, 90%)" }}>
                    أوقات العمل
                  </p>
                  <div className="space-y-2">
                    {[
                      { day: "الاثنين — السبت", time: "7:00 — 21:00" },
                      { day: "الأحد", time: "7:00 — 14:00" },
                    ].map((h) => (
                      <div key={h.day} className="flex justify-between items-center">
                        <span className="text-sm font-arabic" style={{ color: "hsl(30, 25%, 60%)" }}>
                          {h.day}
                        </span>
                        <span
                          className="text-sm font-semibold"
                          style={{ color: "hsl(36, 80%, 60%)" }}
                        >
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                border: "1px solid rgba(192,57,43,0.2)",
                height: "200px",
                background: "hsl(22, 38%, 8%)",
                position: "relative",
              }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(192,57,43,0.15)", border: "2px solid rgba(192,57,43,0.4)" }}
                >
                  <MapPin size={32} style={{ color: "hsl(10, 72%, 55%)" }} />
                </div>
                <div className="text-center">
                  <p className="font-bold text-sm font-arabic" style={{ color: "hsl(30, 40%, 85%)" }}>
                    مجزرة البركة
                  </p>
                  <p className="text-xs mt-1 font-arabic" style={{ color: "hsl(30, 25%, 55%)" }}>
                    14 Av. Mediouna، سلا
                  </p>
                  <a
                    href="https://maps.google.com/?q=14+Avenue+Mediouna+Sale+Morocco"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-xs font-semibold px-3 py-1 rounded-full transition-opacity hover:opacity-80 font-arabic"
                    style={{
                      background: "rgba(192,57,43,0.2)",
                      color: "hsl(10, 72%, 65%)",
                      border: "1px solid rgba(192,57,43,0.3)",
                    }}
                    data-testid="link-maps"
                  >
                    عرض على خرائط جوجل
                  </a>
                </div>
              </div>
              {/* Decorative grid lines */}
              <svg
                className="absolute inset-0 w-full h-full opacity-10"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="hsl(10,50%,40%)" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          >
            <div
              className="rounded-2xl p-8"
              style={{
                background: "hsl(22, 38%, 10%)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <h3
                className="text-2xl font-black mb-2 font-arabic"
                style={{ color: "hsl(30, 40%, 92%)" }}
              >
                احصل على عرض سعر
              </h3>
              <p
                className="font-arabic text-sm mb-6"
                style={{ color: "hsl(36, 65%, 52%)", direction: "rtl" }}
              >
                اتركوا رسالتكم ونتواصل معكم
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div
                    className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4"
                    style={{ background: "rgba(192,57,43,0.2)" }}
                  >
                    <Send size={28} style={{ color: "hsl(10, 72%, 55%)" }} />
                  </div>
                  <h4 className="font-bold text-xl mb-2 font-arabic" style={{ color: "hsl(30, 40%, 92%)" }}>
                    تم إرسال رسالتك!
                  </h4>
                  <p className="text-sm font-arabic" style={{ color: "hsl(30, 25%, 60%)" }}>
                    سنتواصل معكم قريباً جداً. شكراً
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4" data-testid="form-contact">
                  {/* Name */}
                  <div>
                    <label
                      className="block text-xs font-semibold mb-2 uppercase tracking-widest font-arabic"
                      style={{ color: "hsl(30, 25%, 58%)" }}
                      htmlFor="contact-name"
                    >
                      الاسم الكامل
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="اسمك الكامل"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 outline-none font-arabic"
                      style={{
                        background: "hsl(22, 44%, 7%)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: "hsl(30, 40%, 88%)",
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "rgba(192,57,43,0.6)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                      }}
                      data-testid="input-name"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      className="block text-xs font-semibold mb-2 uppercase tracking-widest font-arabic"
                      style={{ color: "hsl(30, 25%, 58%)" }}
                      htmlFor="contact-phone"
                    >
                      رقم الهاتف
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+212 6XX XXX XXX"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 outline-none"
                      style={{
                        background: "hsl(22, 44%, 7%)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: "hsl(30, 40%, 88%)",
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "rgba(192,57,43,0.6)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                      }}
                      data-testid="input-phone"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      className="block text-xs font-semibold mb-2 uppercase tracking-widest font-arabic"
                      style={{ color: "hsl(30, 25%, 58%)" }}
                      htmlFor="contact-email"
                    >
                      البريد الإلكتروني
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="بريدك@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 outline-none"
                      style={{
                        background: "hsl(22, 44%, 7%)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: "hsl(30, 40%, 88%)",
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "rgba(192,57,43,0.6)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                      }}
                      data-testid="input-email"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      className="block text-xs font-semibold mb-2 uppercase tracking-widest font-arabic"
                      style={{ color: "hsl(30, 25%, 58%)" }}
                      htmlFor="contact-message"
                    >
                      الرسالة / الطلب
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="صفوا طلبكم أو اطرحوا سؤالكم..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 outline-none resize-none font-arabic"
                      style={{
                        background: "hsl(22, 44%, 7%)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: "hsl(30, 40%, 88%)",
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "rgba(192,57,43,0.6)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                      }}
                      data-testid="input-message"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-bold text-base transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] mt-2 font-arabic"
                    style={{
                      background: "hsl(10, 72%, 45%)",
                      color: "hsl(30, 40%, 97%)",
                      boxShadow: "0 8px 25px rgba(192,57,43,0.4)",
                    }}
                    data-testid="button-submit-contact"
                  >
                    <Send size={18} />
                    <span>إرسال الرسالة</span>
                  </button>

                  {/* Social links */}
                  <div className="flex items-center gap-3 mt-4 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                    <span className="text-xs font-arabic" style={{ color: "hsl(30, 20%, 48%)" }}>
                      تابعونا على :
                    </span>
                    {[
                      { icon: Facebook, href: "#", label: "Facebook", color: "hsl(220, 60%, 55%)" },
                      { icon: Instagram, href: "#", label: "Instagram", color: "hsl(330, 70%, 55%)" },
                      { icon: MessageCircle, href: "https://wa.me/212660824499", label: "WhatsApp", color: "hsl(140, 55%, 45%)" },
                    ].map(({ icon: Icon, href, label, color }) => (
                      <a
                        key={label}
                        href={href}
                        aria-label={label}
                        className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                        style={{ background: "rgba(255,255,255,0.07)" }}
                        data-testid={`link-social-contact-${label.toLowerCase()}`}
                      >
                        <Icon size={16} style={{ color }} />
                      </a>
                    ))}
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
