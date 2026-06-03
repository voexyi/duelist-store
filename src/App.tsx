import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Eye,
  Mail,
  Menu,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Star,
  X,
  Zap,
} from "lucide-react";

const SELLHUB_LINKS = {
  colorbot: "https://duelistgg.sellhub.cx/product/ColorBot/",
  esp: "https://duelistgg.sellhub.cx/product/Valorant-Slotted/",
  triggerbot: "https://duelistgg.sellhub.cx/product/TRIGGERBOT/",
  spoofer: "https://duelistgg.sellhub.cx/product/SPOOFER/",
  skinTool: "https://duelistgg.sellhub.cx/product/Skin-Tool/",
};

const products = [
  {
    id: "colorbot",
    tag: "Popular",
    title: "Valorant Colorbot",
    shortTitle: "Colorbot",
    description: "Advanced color-based assistance with customizable settings.",
    detail: "A clean external Colorbot experience with premium configuration controls, fast delivery, and simple setup through Duelist support.",
    price: "$59.99",
    image: "/colorbot.png",
    icon: Crosshair,
    link: SELLHUB_LINKS.colorbot,
    features: ["Smart color detection", "Custom outline color", "Tolerance control", "Performance optimized", "Fully external workflow", "Secure delivery"],
    requirements: ["Windows system", "Any modern browser", "Internet connection", "Game installed"],
  },
  {
    id: "slotted",
    tag: "Hot",
    title: "Valorant Slotted ESP",
    shortTitle: "Slotted ESP",
    description: "Premium slotted visual product with private access and support.",
    detail: "Private slotted access with a polished web-style experience, clean onboarding, and dedicated support for approved customers.",
    price: "$129.99",
    image: "/slotted.png",
    icon: Eye,
    link: SELLHUB_LINKS.esp,
    features: ["Private access", "Limited slots", "Clean controls", "Fast support", "Premium updates", "Guided setup"],
    requirements: ["Windows system", "Approved access", "Discord account", "Game installed"],
  },
  {
    id: "triggerbot",
    tag: "Best Seller",
    title: "Valorant Triggerbot",
    shortTitle: "Triggerbot",
    description: "Configurable timing controls with a simple premium interface.",
    detail: "External Triggerbot panel with easy controls, fast setup, polished UI, and a clean SellHub checkout flow.",
    price: "$24.99",
    image: "/triggerbot.png",
    icon: Zap,
    link: SELLHUB_LINKS.triggerbot,
    features: ["Reaction delay controls", "Humanized behavior", "Easy setup", "External workflow", "Instant delivery", "Config profiles"],
    requirements: ["Windows system", "Internet connection", "Standard setup", "Game installed"],
  },
  {
    id: "spoofer",
    tag: "Essential",
    title: "HWID Spoofer",
    shortTitle: "HWID Spoofer",
    description: "System identity reset product with guided setup.",
    detail: "A guided Spoofer product page with broad requirements, clear support flow, and protected checkout through SellHub.",
    price: "$34.99",
    image: "/spoofer.png",
    icon: ShieldCheck,
    link: SELLHUB_LINKS.spoofer,
    features: ["Guided setup", "System check flow", "Instant access", "Support included", "Clear instructions", "Status tracking"],
    requirements: ["Windows system", "Basic system access", "Standard BIOS settings", "Quick restart after setup"],
  },
  {
    id: "skintool",
    tag: "New",
    title: "Valorant Skin Tool",
    shortTitle: "Skin Tool",
    description: "Skin customization product with simple setup and support.",
    detail: "A clean skin customization product page with polished checkout, easy instructions, and premium support access.",
    price: "$29.99",
    image: "/skintool.png",
    icon: Sparkles,
    link: SELLHUB_LINKS.skinTool,
    features: ["Skin customization", "Simple UI", "Fast delivery", "Premium support", "Setup guide", "Frequent updates"],
    requirements: ["Windows system", "Game installed", "Internet connection", "Discord recommended"],
  },
];

const reviews = [
  ["H", "Hoya", "Customer • 10/31/2025", "goated tb"],
  ["C", "Chill", "Customer • 11/6/2025", "vouch good color bot"],
  ["J", "Jonte", "Customer • 11/6/2025", "very very good and fast trigger bot"],
  ["1", "11222a0756", "Customer • 11/8/2025", "Super fast, good and friendly, it helps me"],
  ["B", "Batpool", "Customer • 11/9/2025", "working triggerbot"],
  ["A", "Ayman Rayhan", "Customer • 11/16/2025", "thanks for the cheap price and support"],
];

const faqs = [
  ["How do I receive my product?", "Products are delivered through your checkout email and support channel after payment confirmation."],
  ["What payment methods are accepted?", "Payments are handled through SellHub checkout. Supported methods depend on the product checkout page."],
  ["Do you offer refunds?", "Yes — we offer a 72 hour refund window with no questions asked. If you experience any issues, simply contact support through Discord and our team will assist you quickly."],
  ["Where do I get support?", "Join discord.gg/duelistgg for support, updates, and product announcements."],
];

type Product = (typeof products)[number];

function LogoMark({ large = false }: { large?: boolean }) {
  return (
    <div className={`${large ? "h-20 w-20" : "h-11 w-11"} relative grid place-items-center rounded-2xl border border-white/10 bg-black shadow-[0_0_40px_rgba(239,68,68,.16)]`}>
      <span className={`${large ? "text-5xl" : "text-2xl"} font-black tracking-tighter text-white`}>D</span>
      <span className="absolute -right-1 top-2 h-9 w-[3px] rotate-45 rounded-full bg-red-600 shadow-[0_0_18px_rgba(239,68,68,.9)]" />
    </div>
  );
}

function DiscordLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M20.32 4.37A19.8 19.8 0 0 0 15.36 2.8a13.8 13.8 0 0 0-.64 1.32 18.5 18.5 0 0 0-5.44 0 13.8 13.8 0 0 0-.64-1.32A19.8 19.8 0 0 0 3.68 4.37C.54 9.06-.31 13.63.1 18.13a20 20 0 0 0 6.08 3.07c.49-.67.92-1.38 1.3-2.13-.72-.27-1.4-.6-2.05-.98.17-.13.34-.26.5-.4a14.2 14.2 0 0 0 12.14 0c.16.14.33.27.5.4-.65.38-1.33.71-2.05.98.38.75.81 1.46 1.3 2.13a20 20 0 0 0 6.08-3.07c.48-5.22-.83-9.75-3.58-13.76ZM8.02 15.35c-1.18 0-2.15-1.08-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.2 0 2.17 1.09 2.15 2.42 0 1.34-.95 2.42-2.15 2.42Zm7.96 0c-1.18 0-2.15-1.08-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.2 0 2.17 1.09 2.15 2.42 0 1.34-.95 2.42-2.15 2.42Z" />
    </svg>
  );
}

function ButtonLink({ href, children, variant = "primary" }: any) {
  const base = "inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 font-semibold transition-all duration-300";
  const styles =
    variant === "primary"
      ? "border border-red-500/40 bg-red-500/10 text-white shadow-[0_0_35px_rgba(239,68,68,.12)] hover:border-red-400/70 hover:bg-red-500/20"
      : "border border-white/10 bg-white/[.035] text-zinc-200 hover:bg-white/[.07] hover:text-white";

  return (
    <a href={href} target="_blank" rel="noreferrer" onClick={() => window.dispatchEvent(new CustomEvent("duelist-click-sound"))} className={`${base} ${styles}`}>
      {children}
    </a>
  );
}

function SectionTitle({ eyebrow, title, subtitle }: any) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-xs font-bold uppercase tracking-[.35em] text-red-400">{eyebrow}</p>
      <h2 className="text-4xl font-black tracking-tight text-white md:text-6xl">{title}</h2>
      <p className="mt-4 text-lg text-zinc-400">{subtitle}</p>
    </div>
  );
}

function ProductCard({ product, index, onOpen }: { product: Product; index: number; onOpen: (product: Product) => void }) {
  return (
    <button onClick={() => onOpen(product)} className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[.035] p-6 text-left shadow-[0_25px_80px_rgba(0,0,0,.35)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-red-500/35 hover:bg-white/[.055]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_0%,rgba(239,68,68,.14),transparent_34%)] opacity-0 transition group-hover:opacity-100" />
      <div className="relative">
        <div className="mb-5 flex items-center justify-between">
          <span className="rounded-full border border-red-500/25 bg-red-500/10 px-3 py-1 text-xs font-bold uppercase tracking-[.18em] text-red-300">{product.tag}</span>
          <span className="text-sm text-zinc-600">0{index + 1}</span>
        </div>

        <div className="mb-6 overflow-hidden rounded-[24px] border border-white/10 bg-black/50 shadow-[0_20px_60px_rgba(0,0,0,.35)]">
          <img src={product.image} alt={product.title} className="h-44 w-full object-cover transition duration-500 group-hover:scale-105" />
        </div>

        <h3 className="text-2xl font-bold text-white">{product.title}</h3>
        <p className="mt-3 min-h-[52px] text-zinc-400">{product.description}</p>

        <div className="mt-7 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[.22em] text-zinc-600">Starting at</p>
            <p className="mt-1 text-3xl font-black text-white">{product.price}</p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-2xl border border-red-500/40 bg-red-500/10 px-5 py-3 font-semibold text-white transition group-hover:bg-red-500/20">
            View Product <ChevronRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </button>
  );
}

function CheckoutModal({ product, onClose, playSound }: { product: Product; onClose: () => void; playSound: () => void }) {
  const [email, setEmail] = useState("");
  const [accepted, setAccepted] = useState(false);
  const canContinue = email.includes("@") && accepted;

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-black/80 px-5 backdrop-blur-xl">
      <div className="w-full max-w-lg rounded-[30px] border border-white/10 bg-[#080808] p-6 shadow-[0_30px_120px_rgba(0,0,0,.7)]">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.28em] text-red-400">Secure Checkout</p>
            <h3 className="mt-2 text-2xl font-black text-white">{product.shortTitle}</h3>
          </div>
          <button onClick={onClose} className="rounded-xl border border-white/10 px-3 py-2 text-zinc-400 transition hover:text-white">✕</button>
        </div>

        <div className="mb-5 rounded-2xl border border-white/10 bg-white/[.035] p-4">
          <div className="flex items-center justify-between">
            <span className="text-zinc-400">Selected product</span>
            <span className="font-bold text-white">{product.price}</span>
          </div>
        </div>

        <label className="mb-2 block text-sm font-semibold text-zinc-300">Email Address *</label>
        <div className="mb-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/40 px-4 py-3">
          <Mail className="h-4 w-4 text-red-400" />
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@example.com" className="w-full bg-transparent text-white outline-none placeholder:text-zinc-700" />
        </div>

        <label className="mb-2 block text-sm font-semibold text-zinc-300">Coupon Code</label>
        <input placeholder="Optional" className="mb-4 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none placeholder:text-zinc-700" />

        <label className="mb-5 flex items-start gap-3 text-sm text-zinc-400">
          <input checked={accepted} onChange={(e) => setAccepted(e.target.checked)} type="checkbox" className="mt-1 accent-red-600" />
          <span>I agree to the Terms of Service and understand checkout is completed securely through SellHub.</span>
        </label>

        <a
          href={canContinue ? product.link : undefined}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => {
            if (!canContinue) e.preventDefault();
            else playSound();
          }}
          className={`flex w-full items-center justify-center gap-2 rounded-2xl border px-5 py-4 font-bold text-white transition ${canContinue ? "border-red-500/40 bg-red-500/15 hover:bg-red-500/25" : "cursor-not-allowed border-white/10 bg-white/[.04] text-zinc-600"}`}
        >
          Continue to SellHub <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

function InfoModal({ type, onClose }: { type: "terms" | "privacy"; onClose: () => void }) {
  const isTerms = type === "terms";
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-black/80 px-5 backdrop-blur-xl">
      <div className="w-full max-w-2xl rounded-[30px] border border-white/10 bg-[#080808] p-7 shadow-[0_30px_120px_rgba(0,0,0,.7)]">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.28em] text-red-400">Duelist</p>
            <h3 className="mt-2 text-3xl font-black text-white">{isTerms ? "Terms of Service" : "Privacy Policy"}</h3>
          </div>
          <button onClick={onClose} className="rounded-xl border border-white/10 px-3 py-2 text-zinc-400 transition hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>

        {isTerms ? (
          <div className="space-y-4 text-zinc-400">
            <p>By purchasing or using Duelist products, you agree to follow setup instructions and contact support if you experience issues.</p>
            <p>Products are digital and delivered through checkout email/support channels. We offer a 72-hour no-questions-asked refund window.</p>
            <p>Support is handled through Discord. Abuse, chargeback fraud, or reselling access may result in denied support.</p>
          </div>
        ) : (
          <div className="space-y-4 text-zinc-400">
            <p>Duelist only asks for basic checkout information needed to process your order and provide support.</p>
            <p>Payments and checkout information are handled through SellHub. We do not store payment card information on this website.</p>
            <p>For support, join discord.gg/duelistgg and contact the team with your order details.</p>
          </div>
        )}

        <button onClick={onClose} className="mt-7 w-full rounded-2xl border border-red-500/30 bg-red-500/10 py-3 font-bold text-white transition hover:bg-red-500/20">Close</button>
      </div>
    </div>
  );
}

function ProductPage({ product, onBack, onCheckout }: { product: Product; onBack: () => void; onCheckout: (product: Product) => void }) {
  return (
    <section className="min-h-screen px-5 pb-24 pt-32">
      <div className="mx-auto max-w-6xl">
        <button onClick={onBack} className="mb-8 inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[.035] px-4 py-3 text-sm font-semibold text-zinc-300 transition hover:border-red-500/30 hover:text-white">
          <ChevronLeft className="h-4 w-4" /> Back to Products
        </button>

        <div className="grid items-start gap-8 lg:grid-cols-[.95fr_.85fr] lg:justify-center">
          <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/[.035] shadow-[0_30px_100px_rgba(0,0,0,.45)]">
            <img src={product.image} alt={product.title} className="w-full object-cover" />
          </div>

          <div>
            <div className="mb-4 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/10 bg-white/[.035] px-3 py-1 text-xs font-bold text-zinc-300">Valorant</span>
              <span className="rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-bold text-red-300">1 Product</span>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">Undetected</span>
            </div>

            <h1 className="text-5xl font-black tracking-tight text-white md:text-7xl">{product.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-400">{product.detail}</p>

            <div className="mt-7 rounded-[28px] border border-white/10 bg-white/[.035] p-6 backdrop-blur-xl">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[.26em] text-zinc-600">Selected</p>
                  <h3 className="mt-1 text-xl font-bold text-white">{product.shortTitle}</h3>
                </div>
                <p className="text-3xl font-black text-white">{product.price}</p>
              </div>
              <div className="mb-5 grid grid-cols-3 gap-3 text-center text-xs font-semibold text-zinc-300">
                {["Instant Delivery", "Secure Checkout", "72h Refund"].map((badge) => (
                  <div key={badge} className="rounded-2xl border border-white/10 bg-black/30 px-3 py-3">{badge}</div>
                ))}
              </div>
              <button onClick={() => onCheckout(product)} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-600 px-5 py-4 font-bold text-white shadow-[0_0_40px_rgba(239,68,68,.18)] transition hover:bg-red-500">
                Buy Now <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <SectionTitle eyebrow="What's Included" title="Features" subtitle="Everything included with this Duelist product." />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-[28px] border border-white/10 bg-white/[.035] p-6 backdrop-blur-xl">
              <h3 className="mb-5 text-xl font-bold text-white">Core Features</h3>
              <div className="space-y-3">
                {product.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 text-zinc-300">
                    <Check className="h-4 w-4 text-red-400" /> {feature}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/[.035] p-6 backdrop-blur-xl">
              <h3 className="mb-5 text-xl font-bold text-white">Requirements</h3>
              <div className="space-y-3">
                {product.requirements.map((req) => (
                  <div key={req} className="flex items-center gap-3 text-zinc-300">
                    <ShieldCheck className="h-4 w-4 text-red-400" /> {req}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-black text-white">
      <style>{`@keyframes loadBar{0%{width:0%}100%{width:100%}} @keyframes logoPulse{0%,100%{transform:scale(1);opacity:.8}50%{transform:scale(1.06);opacity:1}}`}</style>
      <div className="w-full max-w-md px-8 text-center">
        <div className="mx-auto mb-8 flex justify-center animate-[logoPulse_1.7s_ease-in-out_infinite]"><LogoMark large /></div>
        <h1 className="text-4xl font-black uppercase tracking-[.35em]">Duelist</h1>
        <p className="mt-3 text-xs uppercase tracking-[.35em] text-zinc-600">Loading store experience</p>
        <div className="mt-8 h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-red-700 via-red-500 to-white" style={{ animation: "loadBar 1.25s ease forwards" }} />
        </div>
      </div>
    </div>
  );
}

export default function DuelistStoreWebsite() {
  const [openFaq, setOpenFaq] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [infoModal, setInfoModal] = useState<null | "terms" | "privacy">(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  function playSound(type: "click" | "success" = "click") {
    if (!soundEnabled) return;

    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const audio = new AudioContextClass();
      const master = audio.createGain();
      master.connect(audio.destination);
      master.gain.value = 0.12;
      const osc1 = audio.createOscillator();
      const osc2 = audio.createOscillator();
      const gain1 = audio.createGain();
      const gain2 = audio.createGain();
      const filter = audio.createBiquadFilter();
      osc1.type = "sine";
      osc2.type = "triangle";
      osc1.frequency.value = type === "success" ? 180 : 140;
      osc2.frequency.value = type === "success" ? 260 : 200;
      filter.type = "lowpass";
      filter.frequency.value = 900;
      gain1.gain.setValueAtTime(0.08, audio.currentTime);
      gain2.gain.setValueAtTime(0.05, audio.currentTime);
      gain1.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.18);
      gain2.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.22);
      osc1.connect(gain1);
      osc2.connect(gain2);
      gain1.connect(filter);
      gain2.connect(filter);
      filter.connect(master);
      osc1.start();
      osc2.start();
      osc1.stop(audio.currentTime + 0.18);
      osc2.stop(audio.currentTime + 0.22);
    } catch {}
  }

  function openProduct(product: Product) {
    playSound("click");
    setLoading(true);
    setSelectedProduct(product);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => setLoading(false), 650);
  }

  function backHome() {
    playSound("click");
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  useEffect(() => {
    const intro = setTimeout(() => setLoading(false), 1250);
    return () => clearTimeout(intro);
  }, []);

  useEffect(() => {
    const handler = () => playSound("click");
    window.addEventListener("duelist-click-sound", handler);
    return () => window.removeEventListener("duelist-click-sound", handler);
  }, [soundEnabled]);

  return (
    <div className="min-h-screen overflow-hidden bg-[#030303] text-white antialiased">
      {loading && <LoadingScreen />}
      {checkoutProduct && <CheckoutModal product={checkoutProduct} onClose={() => setCheckoutProduct(null)} playSound={() => playSound("success")} />}
      {infoModal && <InfoModal type={infoModal} onClose={() => setInfoModal(null)} />}

      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-16px)} }
        @keyframes sweep { 0%{transform:translateX(-120%) rotate(-14deg)} 100%{transform:translateX(120%) rotate(-14deg)} }
        @keyframes pulseGlow { 0%,100%{opacity:.45} 50%{opacity:.9} }
        html{scroll-behavior:smooth}
      `}</style>

      <div className="fixed inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(239,68,68,.16),transparent_32%),radial-gradient(circle_at_80%_75%,rgba(255,255,255,.05),transparent_34%),linear-gradient(135deg,#030303,#070707_42%,#130303)]" />
      <div className="fixed left-0 top-0 h-96 w-96 rounded-full bg-red-600/10 blur-[110px] animate-[pulseGlow_6s_ease-in-out_infinite]" />

      <header className="fixed left-1/2 top-5 z-50 w-[calc(100%-32px)] max-w-5xl -translate-x-1/2 rounded-[28px] border border-white/10 bg-black/65 px-5 py-3 shadow-[0_18px_80px_rgba(0,0,0,.45)] backdrop-blur-2xl md:rounded-full">
        <div className="flex items-center justify-between gap-5">
          <button onClick={backHome} className="flex items-center gap-3">
            <LogoMark />
            <div className="text-left">
              <div className="text-xl font-black uppercase tracking-[.28em]">Duelist</div>
              <div className="text-[10px] uppercase tracking-[.28em] text-zinc-600">Game Enhancements</div>
            </div>
          </button>

          <nav onClick={() => playSound("click")} className="hidden items-center gap-8 text-sm font-semibold text-zinc-400 md:flex">
            <a href="#products" onClick={() => setSelectedProduct(null)} className="transition hover:text-white">Products</a>
            <a href="#reviews" onClick={() => setSelectedProduct(null)} className="transition hover:text-white">Reviews</a>
            <a href="#faq" onClick={() => setSelectedProduct(null)} className="transition hover:text-white">FAQ</a>
            <a href="#products" onClick={() => setSelectedProduct(null)} className="transition hover:text-white">Store</a>
          </nav>

          <div className="hidden md:block">
            <ButtonLink href="https://discord.gg/duelistgg" variant="secondary">
              <DiscordLogo /> Discord
            </ButtonLink>
          </div>

          <button onClick={() => { playSound("click"); setMobileMenu((prev) => !prev); }} className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[.035] text-white md:hidden">
            {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenu && (
          <div className="mt-4 space-y-2 border-t border-white/10 pt-4 md:hidden">
            {["Products", "Reviews", "FAQ", "Store"].map((item) => (
              <a key={item} href={item === "FAQ" ? "#faq" : item === "Reviews" ? "#reviews" : "#products"} onClick={() => { setSelectedProduct(null); setMobileMenu(false); playSound("click"); }} className="block rounded-2xl border border-white/10 bg-white/[.035] px-4 py-3 font-semibold text-zinc-300">
                {item}
              </a>
            ))}
            <ButtonLink href="https://discord.gg/duelistgg" variant="secondary">
              <DiscordLogo /> Discord
            </ButtonLink>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {selectedProduct ? (
          <ProductPage product={selectedProduct} onBack={backHome} onCheckout={setCheckoutProduct} />
        ) : (
          <>
            <section id="home" className="relative flex min-h-screen items-center justify-center px-5 pt-32 text-center">
              <div className="absolute inset-x-0 top-1/3 h-32 -rotate-12 bg-gradient-to-r from-transparent via-red-500/20 to-transparent blur-2xl animate-[sweep_8s_linear_infinite]" />

              <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
                <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[.22em] text-red-300 shadow-[0_0_40px_rgba(239,68,68,.08)]">
                  <ShieldCheck className="h-4 w-4" /> Undetected & Secure
                </div>

                <div className="relative mb-8">
                  <div className="absolute inset-0 rounded-full bg-red-500/20 blur-3xl" />
                  <LogoMark large />
                </div>

                <h1 className="max-w-5xl text-6xl font-black uppercase leading-[.86] tracking-tight md:text-8xl lg:text-9xl">
                  Duelist
                  <span className="mx-auto mt-5 block bg-gradient-to-r from-white via-zinc-300 to-red-400 bg-clip-text text-2xl tracking-[.42em] text-transparent md:text-4xl">Game Enhancements</span>
                </h1>

                <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-zinc-400 md:text-xl">
                  Premium tools for your favorite games. Clean design, fast support, regular updates, and a dedicated community built around performance.
                </p>

                <div className="mt-9 flex flex-wrap justify-center gap-4">
                  <a href="#products" onClick={() => playSound("click")} className="inline-flex items-center justify-center gap-2 rounded-2xl border border-red-500/40 bg-red-500/10 px-6 py-4 font-semibold text-white shadow-[0_0_35px_rgba(239,68,68,.12)] transition-all duration-300 hover:border-red-400/70 hover:bg-red-500/20">
                    Browse Products <ArrowRight className="h-4 w-4" />
                  </a>
                  <ButtonLink href="https://www.elitepvpers.com/" variant="secondary">
                    <ArrowLeft className="h-4 w-4" /> Back to ElitePVPers
                  </ButtonLink>
                  <ButtonLink href="https://discord.gg/duelistgg" variant="secondary">
                    <DiscordLogo /> Join Discord
                  </ButtonLink>
                </div>

                <div className="mt-12 grid w-full max-w-2xl grid-cols-3 gap-4">
                  {[["1,200+", "Customers"], ["4.8★", "Average Rating"], ["24/7", "Support"]].map(([num, label]) => (
                    <div key={label} className="rounded-[24px] border border-white/10 bg-white/[.035] p-5 backdrop-blur-xl">
                      <div className="text-3xl font-black text-white">{num}</div>
                      <div className="mt-1 text-sm text-zinc-500">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section id="products" className="px-5 py-24 text-center">
              <SectionTitle eyebrow="Our Products" title="Choose Your Edge" subtitle="Select a Duelist product and continue to its dedicated product page." />
              <div className="mx-auto mb-8 flex max-w-4xl flex-wrap justify-center gap-3 text-sm font-semibold text-zinc-300">
                {["Secure checkout", "Instant delivery", "72h refund", "Discord support"].map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/[.035] px-4 py-2 backdrop-blur-xl">
                    <Check className="mr-2 inline h-4 w-4 text-red-400" />{item}
                  </span>
                ))}
              </div>
              <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 xl:grid-cols-3">
                {products.map((product, index) => <ProductCard key={product.title} product={product} index={index} onOpen={openProduct} />)}
              </div>
            </section>

            <section id="reviews" className="px-5 py-24 text-center">
              <SectionTitle eyebrow="Feedback" title="What Our Users Say" subtitle="Real vouches from real customers." />
              <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 xl:grid-cols-3">
                {reviews.map(([letter, name, meta, quote]) => (
                  <div key={name + quote} className="rounded-[28px] border border-white/10 bg-white/[.035] p-6 text-left backdrop-blur-xl transition hover:border-red-500/25 hover:bg-white/[.055]">
                    <div className="mb-4 flex items-center gap-4">
                      <div className="grid h-12 w-12 place-items-center rounded-2xl border border-red-500/25 bg-red-500/10 font-bold text-red-300">{letter}</div>
                      <div>
                        <div className="font-bold text-white">{name}</div>
                        <div className="text-sm text-zinc-600">{meta}</div>
                      </div>
                    </div>
                    <div className="mb-4 flex gap-1 text-red-400">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
                    <p className="text-zinc-300">“{quote}”</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="faq" className="px-5 py-24">
              <SectionTitle eyebrow="Got Questions?" title="FAQ" subtitle="Fast answers before checkout." />
              <div className="mx-auto max-w-4xl space-y-4">
                {faqs.map(([q, a], index) => (
                  <button key={q} onClick={() => { playSound("click"); setOpenFaq(openFaq === index ? -1 : index); }} className="w-full rounded-[26px] border border-white/10 bg-white/[.035] p-6 text-left backdrop-blur-xl transition hover:border-red-500/25">
                    <div className="flex items-center justify-between gap-5">
                      <span className="text-lg font-bold text-white">{q}</span>
                      <ChevronDown className={`h-5 w-5 text-red-400 transition ${openFaq === index ? "rotate-180" : ""}`} />
                    </div>
                    {openFaq === index && <p className="mt-4 leading-7 text-zinc-400">{a}</p>}
                  </button>
                ))}
              </div>
            </section>

            <section className="px-5 py-24">
              <div className="mx-auto max-w-5xl overflow-hidden rounded-[38px] border border-red-500/20 bg-[radial-gradient(circle_at_30%_0%,rgba(239,68,68,.18),transparent_35%),rgba(255,255,255,.035)] p-10 text-center shadow-[0_30px_120px_rgba(0,0,0,.45)] backdrop-blur-xl md:p-16">
                <h2 className="text-4xl font-black md:text-6xl">Join Our Community</h2>
                <p className="mx-auto mt-5 max-w-2xl text-lg text-zinc-400">Get support, updates, giveaways, and connect with the Duelist community.</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-zinc-300">
                  {["Live Support", "Update Alerts", "Giveaways"].map((item) => <span key={item} className="rounded-full border border-white/10 bg-black/30 px-4 py-2"><Check className="mr-2 inline h-4 w-4 text-red-400" />{item}</span>)}
                </div>
                <div className="mt-9">
                  <ButtonLink href="https://discord.gg/duelistgg" variant="primary">
                    <DiscordLogo /> Join Discord Server <ChevronRight className="h-4 w-4" />
                  </ButtonLink>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <div className="fixed bottom-5 right-5 z-50">
        <button
          onClick={() => { setSoundEnabled((prev) => !prev); playSound("click"); }}
          className="rounded-2xl border border-white/10 bg-black/60 px-4 py-3 text-xs font-semibold text-zinc-300 backdrop-blur-xl transition hover:border-red-500/30 hover:text-white"
        >
          Sound {soundEnabled ? "ON" : "OFF"}
        </button>
      </div>

      <footer className="relative z-10 border-t border-white/10 px-5 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 text-sm text-zinc-600 md:flex-row">
          <div className="flex items-center gap-3"><LogoMark /> © 2026 Duelist. All rights reserved.</div>
          <div className="flex gap-6">
            <button onClick={() => setInfoModal("terms")} className="hover:text-white">Terms</button>
            <button onClick={() => setInfoModal("privacy")} className="hover:text-white">Privacy</button>
            <a href="#products" onClick={() => setSelectedProduct(null)} className="hover:text-white">Store</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
