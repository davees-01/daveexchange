import { useState } from "react";

const services = [
  {
    icon: "📱",
    title: "Social Media Accounts",
    desc: "Facebook, Instagram, X (Twitter), Snapchat, Reddit, LinkedIn, YouTube, Twitch & more",
    tag: "Most Popular",
  },
  {
    icon: "🇺🇸",
    title: "USA Communication",
    desc: "WhatsApp, Telegram, Signal & more US-verified messaging services",
    tag: "Hot",
  },
  {
    icon: "📞",
    title: "Virtual Numbers",
    desc: "TextPlus, NextPlus, Talkatone, Google Voice & more virtual phone services",
    tag: null,
  },
  {
    icon: "🎬",
    title: "Premium Subscriptions",
    desc: "Netflix Premium, Prime Video Premium & more top streaming platforms",
    tag: "New",
  },
  {
    icon: "🔐",
    title: "VPN Services",
    desc: "ExpressVPN, HMA VPN, Avast VPN, Proton VPN & more privacy tools",
    tag: null,
  },
  {
    icon: "📧",
    title: "Email Services",
    desc: "Gmail, Yahoo Mail, Outlook & more professional email accounts",
    tag: null,
  },
];

const stats = [
  { num: "500+", label: "Happy Customers" },
  { num: "24h", label: "Max Delivery Time" },
  { num: "50+", label: "Services Available" },
  { num: "100%", label: "Trusted & Verified" },
];

const testimonials = [
  { name: "Chukwuemeka A.", text: "Got my Netflix account in minutes. Legit plug, no stories.", rating: 5 },
  { name: "Fatima D.", text: "Best prices I've found anywhere. Been using DAVEEXCHANGE for months.", rating: 5 },
  { name: "Tunde B.", text: "WhatsApp verified instantly. Fast and professional.", rating: 5 },
];

const serviceOptions = [
  "📱 Social Media Account",
  "🇺🇸 USA Communication Service",
  "📞 Virtual Number",
  "🎬 Premium Subscription",
  "🔐 VPN Service",
  "📧 Email Account",
  "Other / Not Listed",
];

function OrderForm() {
  const [category, setCategory] = useState("");
  const [details, setDetails] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!category || !details) return;

    const msg = `Hello DAVEEXCHANGE! 👋\n\nName: ${name || "Not provided"}\nService: ${category}\nDetails: ${details}\n\nI'd like to place an order. Please assist me. 🙏`;
    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/2348156944528?text=${encoded}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="order" className="relative z-10 px-6 py-20">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-[#ff6b00] text-xs font-bold tracking-widest uppercase mb-3">Quick Order</p>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-3">
            Place Your Order
          </h2>
          <p className="text-white/40 text-sm">
            Fill in what you need and we'll open WhatsApp with your message ready to send — no typing required.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white/3 border border-white/8 rounded-3xl p-6 md:p-8 space-y-5"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-white/70 mb-2">
              Your Name <span className="text-white/30 font-normal">(optional)</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Emeka"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm outline-none focus:border-[#ff6b00]/50 focus:ring-1 focus:ring-[#ff6b00]/30 transition-all"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-white/70 mb-2">
              Service Category <span className="text-[#ff6b00]">*</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {serviceOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setCategory(opt)}
                  className={`px-4 py-2.5 rounded-xl text-left text-sm font-medium border transition-all duration-200 ${
                    category === opt
                      ? "border-[#ff6b00] bg-[#ff6b00]/15 text-white shadow-[0_0_20px_rgba(255,107,0,0.15)]"
                      : "border-white/8 bg-white/3 text-white/50 hover:border-white/20 hover:text-white/80"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <label className="block text-sm font-semibold text-white/70 mb-2">
              Order Details <span className="text-[#ff6b00]">*</span>
            </label>
            <textarea
              placeholder="Describe what you need, e.g. 'Netflix Premium 4-screen account' or 'US WhatsApp number, not linked to any phone'"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm outline-none focus:border-[#ff6b00]/50 focus:ring-1 focus:ring-[#ff6b00]/30 transition-all resize-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!category || !details}
            className={`w-full py-4 rounded-xl font-bold text-base transition-all duration-200 ${
              category && details
                ? "bg-gradient-to-r from-[#ff6b00] to-[#ff9a00] text-white hover:opacity-90 shadow-[0_0_40px_rgba(255,107,0,0.3)]"
                : "bg-white/5 text-white/25 cursor-not-allowed border border-white/8"
            }`}
          >
            {submitted ? "✅ Opening WhatsApp…" : "📲 Send Order via WhatsApp"}
          </button>

          <p className="text-center text-white/25 text-xs">
            This will open WhatsApp with your order message pre-filled. You just hit send.
          </p>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white font-sans overflow-x-hidden">
      {/* Background glow effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-200px] left-[-200px] w-[700px] h-[700px] rounded-full bg-[#ff6b00]/10 blur-[120px]" />
        <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] rounded-full bg-[#ff6b00]/8 blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#ff6b00]/3 blur-[160px]" />
      </div>

      {/* Nav */}
      <nav className="relative z-50 flex items-center justify-between px-6 md:px-10 py-5 border-b border-white/5 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ff6b00] to-[#ff9a00] flex items-center justify-center text-base font-black shadow-[0_0_20px_rgba(255,107,0,0.4)]">
            D
          </div>
          <span className="text-xl font-black tracking-tight">
            DAVE<span className="text-[#ff6b00]">EXCHANGE</span>
          </span>
        </div>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8 text-sm text-white/60">
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#why" className="hover:text-white transition-colors">Why Us</a>
          <a href="#reviews" className="hover:text-white transition-colors">Reviews</a>
          <a href="#order" className="hover:text-white transition-colors">Order</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/2348156944528"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#ff6b00] to-[#ff9a00] text-white text-sm font-bold hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(255,107,0,0.25)]"
          >
            Order Now
          </a>
          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg border border-white/10 text-white/60 hover:text-white transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="relative z-40 md:hidden border-b border-white/5 bg-[#0a0a0f]/95 backdrop-blur-sm px-6 py-4 flex flex-col gap-4 text-sm text-white/60">
          <a href="#services" onClick={() => setMenuOpen(false)} className="hover:text-white transition-colors">Services</a>
          <a href="#why" onClick={() => setMenuOpen(false)} className="hover:text-white transition-colors">Why Us</a>
          <a href="#reviews" onClick={() => setMenuOpen(false)} className="hover:text-white transition-colors">Reviews</a>
          <a href="#order" onClick={() => setMenuOpen(false)} className="hover:text-white transition-colors">Order</a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-white transition-colors">Contact</a>
        </div>
      )}

      {/* Hero */}
      <section className="relative z-10 text-center px-6 pt-20 pb-20 md:pt-28 md:pb-24">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ff6b00]/10 border border-[#ff6b00]/30 text-[#ff9a00] text-xs font-semibold mb-8 tracking-widest uppercase">
          🔥 Trusted Digital Services Provider
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-none tracking-tighter mb-6 max-w-4xl mx-auto">
          Your Trusted{" "}
          <span className="bg-gradient-to-r from-[#ff6b00] to-[#ffb347] bg-clip-text text-transparent">
            Plug
          </span>
          <br />
          for Digital Services
        </h1>
        <p className="text-white/50 text-base md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Premium accounts, virtual numbers, VPNs, streaming subscriptions — all in one place.
          Fast delivery. Unbeatable prices. Zero stress.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/2348156944528"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#ff6b00] to-[#ff9a00] text-white font-bold text-base hover:opacity-90 transition-opacity shadow-[0_0_50px_rgba(255,107,0,0.35)]"
          >
            📲 Order on WhatsApp
          </a>
          <a
            href="https://tiktok.com/@davees_01"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-xl border border-white/10 text-white/80 font-bold text-base hover:bg-white/5 transition-colors"
          >
            🎵 Follow on TikTok
          </a>
        </div>

        {/* Trust pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {["⚡ Best Plug", "⚡ Best Prices", "⚡ Fast Delivery", "⚡ Trusted & Reliable"].map((p) => (
            <span key={p} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/8 text-white/50 text-xs font-medium">
              {p}
            </span>
          ))}
        </div>
      </section>

      {/* Services grid */}
      <section id="services" className="relative z-10 px-6 py-20 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-[#ff6b00] text-xs font-bold tracking-widest uppercase mb-3">What We Offer</p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            Premium Digital Services
          </h2>
          <p className="text-white/40 mt-4 max-w-xl mx-auto text-sm md:text-base">
            Everything you need, delivered fast. No middlemen, no drama.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <div
              key={i}
              onMouseEnter={() => setHoveredCard(i)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`relative p-6 rounded-2xl border transition-all duration-300 cursor-pointer group ${
                hoveredCard === i
                  ? "border-[#ff6b00]/50 bg-[#ff6b00]/5 shadow-[0_0_40px_rgba(255,107,0,0.12)]"
                  : "border-white/8 bg-white/3 hover:border-white/15"
              }`}
            >
              {s.tag && (
                <span className="absolute top-4 right-4 px-2 py-0.5 rounded-full bg-[#ff6b00]/20 text-[#ff9a00] text-xs font-bold">
                  {s.tag}
                </span>
              )}
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-[#ff9a00] transition-colors">
                {s.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">{s.desc}</p>
              <a
                href="https://wa.me/2348156944528"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center gap-1 text-[#ff6b00] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
              >
                Order now <span className="ml-1">→</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Why us / Stats */}
      <section id="why" className="relative z-10 px-6 py-20">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#ff6b00]/10 to-transparent border border-[#ff6b00]/15 rounded-3xl p-8 md:p-14">
          <div className="text-center mb-12">
            <p className="text-[#ff6b00] text-xs font-bold tracking-widest uppercase mb-3">Why Choose Us</p>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight">
              The Best Plug. No Cap.
            </h2>
            <p className="text-white/40 mt-4 max-w-lg mx-auto text-sm">
              We've served hundreds of customers across Nigeria and beyond. Our reputation speaks for itself.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-5xl font-black text-[#ff6b00] mb-2">{stat.num}</div>
                <div className="text-white/50 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Feature list */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: "✅", text: "Instant to 24-hour delivery on all services" },
              { icon: "✅", text: "Direct sourcing — no resellers, better prices" },
              { icon: "✅", text: "Hundreds of satisfied customers across Nigeria" },
              { icon: "✅", text: "Active support via WhatsApp & TikTok" },
            ].map((f) => (
              <div key={f.text} className="flex items-start gap-3 text-sm text-white/60">
                <span className="text-base mt-0.5 shrink-0">{f.icon}</span>
                {f.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="relative z-10 px-6 py-16 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[#ff6b00] text-xs font-bold tracking-widest uppercase mb-3">Reviews</p>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight">What Customers Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/3 border border-white/8 hover:border-white/15 transition-colors">
              <div className="text-[#ff6b00] text-sm mb-3">{"★".repeat(t.rating)}</div>
              <p className="text-white/70 text-sm leading-relaxed mb-4">"{t.text}"</p>
              <div className="font-bold text-sm text-white/80">{t.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Order Form */}
      <OrderForm />

      {/* CTA / Contact */}
      <section id="contact" className="relative z-10 px-6 py-24 text-center">
        <div className="max-w-2xl mx-auto">
          {/* Glow ring */}
          <div className="inline-block relative mb-8">
            <div className="absolute inset-0 rounded-2xl bg-[#ff6b00]/20 blur-xl scale-110" />
            <div className="relative px-6 py-3 rounded-2xl border border-[#ff6b00]/30 bg-[#ff6b00]/10 text-[#ff9a00] font-bold text-sm">
              🔥 DAVEEXCHANGE
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
            Ready to Order?
          </h2>
          <p className="text-white/40 text-base md:text-lg mb-10">
            Hit us up on WhatsApp or follow us on TikTok for the latest deals. Fast response, zero stress.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="https://wa.me/2348156944528"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#ff6b00] to-[#ff9a00] text-white font-bold text-base hover:opacity-90 transition-opacity shadow-[0_0_60px_rgba(255,107,0,0.35)]"
            >
              📲 WhatsApp: 08156944528
            </a>
            <a
              href="https://tiktok.com/@davees_01"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl border border-white/10 text-white/80 font-bold text-base hover:bg-white/5 transition-colors"
            >
              🎵 TikTok: @davees_01
            </a>
          </div>
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/8 text-white/40 text-sm flex-wrap justify-center">
            <span><span className="text-[#ff6b00]">⚡</span> Best Plug</span>
            <span className="text-white/20">•</span>
            <span><span className="text-[#ff6b00]">⚡</span> Best Prices</span>
            <span className="text-white/20">•</span>
            <span><span className="text-[#ff6b00]">⚡</span> Fast Delivery</span>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/2348156944528"
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 group"
      >
        {/* Tooltip */}
        <span className="opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-2 group-hover:translate-x-0 bg-[#111] border border-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg pointer-events-none">
          Chat with us
        </span>
        {/* Button */}
        <div className="relative w-14 h-14 rounded-full bg-[#25D366] shadow-[0_4px_24px_rgba(37,211,102,0.5)] flex items-center justify-center hover:scale-110 active:scale-95 transition-transform duration-200">
          {/* Pulse ring */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
          {/* WhatsApp icon */}
          <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7 relative z-10">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </div>
      </a>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 px-8 py-8 text-center text-white/25 text-sm">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#ff6b00] to-[#ff9a00] flex items-center justify-center text-xs font-black text-white">
            D
          </div>
          <span className="font-bold text-white/40 tracking-tight">DAVEEXCHANGE</span>
        </div>
        <p className="text-white/25">"Best Plug, Best Prices!"</p>
        <p className="mt-2 text-white/15">© {new Date().getFullYear()} DAVEEXCHANGE. All rights reserved.</p>
      </footer>
    </div>
  );
}
