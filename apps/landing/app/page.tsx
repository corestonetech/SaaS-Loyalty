// ─── Icons ────────────────────────────────────────────────────────────────────

function IconArrowRight({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 9H15M15 9L10 4M15 9L10 14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

function IconCheck({ color = "currentColor" }: { color?: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
      <path
        d="M2 7.5L5.5 11L13 3.5"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="square"
      />
    </svg>
  );
}

function IconX() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
      <path
        d="M3.5 3.5L11.5 11.5M11.5 3.5L3.5 11.5"
        stroke="#8C8C8C"
        strokeWidth="2"
        strokeLinecap="square"
      />
    </svg>
  );
}

function IconQr() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="18" height="18" stroke="#0D1F35" strokeWidth="2.5" />
      <rect x="6" y="6" width="10" height="10" fill="#0D1F35" />
      <rect x="28" y="2" width="18" height="18" stroke="#0D1F35" strokeWidth="2.5" />
      <rect x="32" y="6" width="10" height="10" fill="#0D1F35" />
      <rect x="2" y="28" width="18" height="18" stroke="#0D1F35" strokeWidth="2.5" />
      <rect x="6" y="32" width="10" height="10" fill="#0D1F35" />
      <rect x="28" y="28" width="4" height="4" fill="#0D1F35" />
      <rect x="34" y="28" width="4" height="4" fill="#0D1F35" />
      <rect x="40" y="28" width="6" height="4" fill="#0D1F35" />
      <rect x="28" y="34" width="4" height="4" fill="#0D1F35" />
      <rect x="34" y="34" width="10" height="4" fill="#0D1F35" />
      <rect x="28" y="40" width="4" height="6" fill="#0D1F35" />
      <rect x="34" y="42" width="12" height="4" fill="#0D1F35" />
    </svg>
  );
}

function IconWhatsApp() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11 1C5.477 1 1 5.477 1 11c0 1.89.52 3.66 1.425 5.18L1 21l4.98-1.39A9.96 9.96 0 0011 21c5.523 0 10-4.477 10-10S16.523 1 11 1zm-2.5 6.5c-.2-.45-.41-.46-.6-.47H7.6c-.2 0-.52.07-.79.37C6.54 7.7 5.75 8.45 5.75 9.97c0 1.52 1.1 2.99 1.25 3.2.15.2 2.12 3.37 5.21 4.59 2.57 1.01 3.09.81 3.65.76.56-.05 1.8-.73 2.06-1.44.25-.7.25-1.31.18-1.44-.07-.13-.27-.2-.56-.35-.3-.15-1.8-.89-2.08-.99-.28-.1-.48-.15-.68.15-.2.3-.77.99-.94 1.19-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.64-1.58-.9-2.16z"
        fill="#25D366"
      />
    </svg>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-warm-white border-b border-stone-gray/30">
      <nav
        className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between"
        aria-label="Navegación principal"
      >
        <a
          href="/"
          className="font-display font-bold text-xl text-navy tracking-tight"
          aria-label="Loyal Stone — inicio"
        >
          Loyal<span className="text-crimson">Stone</span>
        </a>

        <div className="flex items-center gap-6">
          <a
            href="#planes"
            className="hidden sm:block font-body text-sm font-medium text-navy hover:text-crimson transition-colors duration-200"
          >
            Planes
          </a>
          <a
            href="#registro"
            className="inline-flex items-center gap-2 bg-crimson text-warm-white font-body font-medium text-sm px-5 py-2.5 hover:bg-navy transition-colors duration-200 cursor-pointer"
          >
            Empieza gratis
            <IconArrowRight />
          </a>
        </div>
      </nav>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function HeroVisual() {
  return (
    <div className="flex items-center gap-4 md:gap-6">
      {/* QR card */}
      <div className="border-2 border-navy bg-warm-white p-5 flex flex-col items-center gap-3">
        <IconQr />
        <span className="font-body text-xs text-stone-gray uppercase tracking-widest whitespace-nowrap">
          QR del negocio
        </span>
      </div>

      {/* Arrow */}
      <span className="text-crimson font-display font-bold text-3xl select-none">→</span>

      {/* WhatsApp notification mockup */}
      <div className="border-2 border-navy bg-warm-white p-4 w-48 flex flex-col gap-2">
        <div className="flex items-center gap-1.5">
          <IconWhatsApp />
          <span className="font-body text-xs text-stone-gray font-medium">WhatsApp</span>
        </div>
        <div className="border border-stone-gray/30 bg-white p-2.5">
          <p className="font-body text-xs text-navy leading-relaxed">
            ¡Hola Ramón! Acabas de ganar{" "}
            <strong className="text-crimson">+5 puntos</strong> en La Cafetería.
            Saldo:{" "}
            <strong className="text-navy">25 pts</strong>
          </p>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-crimson rounded-full" />
          <span className="font-body text-[10px] text-stone-gray">Entregado ahora</span>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="bg-warm-white border-b border-stone-gray/20">
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Text */}
          <div className="flex flex-col gap-6">
            <span className="anim-fade-up inline-block border border-navy text-navy font-body text-xs font-medium uppercase tracking-widest px-3 py-1.5 w-fit">
              Para negocios mexicanos
            </span>

            <h1 className="anim-fade-up anim-delay-1 font-display font-extrabold text-5xl md:text-6xl text-navy leading-[1.05] tracking-tight">
              Tus clientes <br />
              <span className="text-crimson">regresan.</span>
            </h1>

            <p className="anim-fade-up anim-delay-2 font-body text-lg text-navy/80 leading-relaxed max-w-md">
              Programa de puntos por WhatsApp para tu negocio.
              Sin app. Sin complicaciones.
            </p>

            <div className="anim-fade-up anim-delay-3 flex flex-col sm:flex-row items-start gap-3">
              <a
                href="#registro"
                className="inline-flex items-center gap-2.5 bg-crimson text-warm-white font-body font-medium px-7 py-3.5 hover:bg-navy transition-colors duration-200 cursor-pointer text-base"
              >
                Empieza gratis 30 días
                <IconArrowRight />
              </a>
              <a
                href="#como-funciona"
                className="inline-flex items-center gap-2 border-2 border-navy text-navy font-body font-medium px-7 py-3.5 hover:bg-navy hover:text-warm-white transition-colors duration-200 cursor-pointer text-base"
              >
                Ver cómo funciona
              </a>
            </div>

            <p className="anim-fade-up anim-delay-4 font-body text-sm text-stone-gray">
              30 días gratis · Sin tarjeta de crédito · Cancela cuando quieras
            </p>
          </div>

          {/* Visual */}
          <div className="anim-fade-up anim-delay-2 flex justify-center md:justify-end">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Stats Bar ────────────────────────────────────────────────────────────────

function StatsBar() {
  const stats = [
    { value: ">95%",    label: "tasa de apertura en WhatsApp" },
    { value: "0",       label: "apps para descargar" },
    { value: "<15 min", label: "para activar tu programa" },
    { value: "$299",    label: "MXN / mes para empezar" },
  ];

  return (
    <section className="bg-navy" aria-label="Métricas clave">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-px bg-warm-white/10">
          {stats.map(({ value, label }) => (
            <div key={label} className="bg-navy px-6 py-7 text-center">
              <dt className="font-display font-extrabold text-3xl text-crimson">
                {value}
              </dt>
              <dd className="font-body text-sm text-warm-white/70 mt-1 leading-snug">
                {label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

// ─── Cómo funciona ────────────────────────────────────────────────────────────

function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "Escanea el QR",
      desc: "El cliente escanea el QR en tu mostrador con la cámara que ya tiene. Sin descargar nada.",
    },
    {
      n: "02",
      title: "Acumula puntos",
      desc: "Se registra con su número. Cada compra suma puntos automáticamente y le llega confirmación por WhatsApp.",
    },
    {
      n: "03",
      title: "Canjea sus puntos",
      desc: "Cuando acumula suficientes, canjea su recompensa directamente desde WhatsApp.",
    },
  ];

  return (
    <section id="como-funciona" className="bg-warm-white border-b border-stone-gray/20">
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="mb-14">
          <span className="font-body text-xs font-medium text-stone-gray uppercase tracking-widest">
            El flujo
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-navy mt-3">
            Cómo funciona
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-stone-gray/20">
          {steps.map(({ n, title, desc }) => (
            <article
              key={n}
              className="bg-warm-white p-8 md:p-10 flex flex-col gap-5"
            >
              <span
                className="font-display font-extrabold text-6xl text-crimson leading-none select-none"
                aria-hidden="true"
              >
                {n}
              </span>
              <h3 className="font-display font-bold text-2xl text-navy">{title}</h3>
              <p className="font-body text-base text-navy/70 leading-relaxed">{desc}</p>
            </article>
          ))}
        </div>

        <p className="mt-8 font-body text-sm text-stone-gray border-l-2 border-crimson pl-4">
          "¿Mis clientes van a escanear el QR?" — Solo usan la cámara que ya tienen.
        </p>
      </div>
    </section>
  );
}

// ─── Diferenciadores ──────────────────────────────────────────────────────────

function Differentiators() {
  const items = [
    {
      stat: ">95%",
      title: "Tasa de apertura",
      desc: "WhatsApp supera al email por 5×. Tu mensaje llega y se lee.",
    },
    {
      stat: "0 apps",
      title: "Sin descargas",
      desc: "El cliente solo usa la cámara de su celular. Fricción cero desde el primer día.",
    },
    {
      stat: "100%",
      title: "Hecho para México",
      desc: "En español, en pesos, para el tendero, el barbero, el cafetero.",
    },
    {
      stat: "<15 min",
      title: "Onboarding rápido",
      desc: "Configura tu programa, genera el QR e imprime. Listo para cobrar.",
    },
  ];

  return (
    <section className="bg-navy">
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="mb-14">
          <span className="font-body text-xs font-medium text-warm-white/50 uppercase tracking-widest">
            Por qué Loyal Stone
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-warm-white mt-3">
            Sólido. Simple. Sin rodeos.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-warm-white/10">
          {items.map(({ stat, title, desc }) => (
            <article
              key={title}
              className="bg-navy p-8 flex flex-col gap-4 hover:bg-warm-white/5 transition-colors duration-200"
            >
              <span className="font-display font-extrabold text-4xl text-crimson">
                {stat}
              </span>
              <h3 className="font-display font-bold text-lg text-warm-white">{title}</h3>
              <p className="font-body text-sm text-warm-white/60 leading-relaxed">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ──────────────────────────────────────────────────────────────────

type Plan = {
  name: string;
  price: string;
  tagline: string;
  badge?: string;
  featured: boolean;
  features: Array<{ text: string; included: boolean }>;
  cta: string;
  ctaHref: string;
};

const PLANS: Plan[] = [
  {
    name: "Básico",
    price: "$299",
    tagline: "Cafeterías, barberías y tiendas pequeñas que quieren probar antes de comprometerse.",
    badge: "30 días gratis · Sin tarjeta",
    featured: true,
    cta: "Empieza gratis 30 días",
    ctaHref: "#registro",
    features: [
      { text: "Hasta 200 clientes activos", included: true },
      { text: "1 programa de puntos activo", included: true },
      { text: "QR personalizado con logo", included: true },
      { text: "Mensajes WhatsApp ilimitados", included: true },
      { text: "Notificaciones automáticas", included: true },
      { text: "Dashboard básico de métricas", included: true },
      { text: "Soporte por correo", included: true },
      { text: "Analytics avanzado", included: false },
      { text: "Multi-sucursal", included: false },
    ],
  },
  {
    name: "Pro",
    price: "$599",
    tagline: "Negocios con alto volumen que necesitan analítica para retener clientes.",
    featured: false,
    cta: "Elegir Plan Pro",
    ctaHref: "#registro",
    features: [
      { text: "Clientes ilimitados", included: true },
      { text: "QR personalizado con logo", included: true },
      { text: "Mensajes WhatsApp ilimitados", included: true },
      { text: "Analytics avanzado (retención, LTV)", included: true },
      { text: "Reportes exportables", included: true },
      { text: "Campañas de reactivación ilimitadas", included: true },
      { text: "Soporte prioritario por WhatsApp", included: true },
      { text: "Multi-sucursal", included: false },
      { text: "API para sistema de caja", included: false },
    ],
  },
  {
    name: "Plus",
    price: "$999",
    tagline: "Negocios con múltiples sucursales o que integran su sistema de caja.",
    featured: false,
    cta: "Elegir Plan Plus",
    ctaHref: "#registro",
    features: [
      { text: "Clientes ilimitados", included: true },
      { text: "Multi-sucursal ilimitada", included: true },
      { text: "QR único por sucursal", included: true },
      { text: "API para integración con caja", included: true },
      { text: "Analytics avanzado (retención, LTV)", included: true },
      { text: "Onboarding personalizado", included: true },
      { text: "Soporte dedicado", included: true },
      { text: "Autofacturación CFDI (v2.0)", included: true },
      { text: "Campañas de reactivación ilimitadas", included: true },
    ],
  },
];

function PlanCard({ plan }: { plan: Plan }) {
  const base = plan.featured
    ? "bg-navy text-warm-white"
    : "bg-warm-white text-navy border-2 border-navy";

  const labelColor  = plan.featured ? "text-warm-white/50" : "text-stone-gray";
  const featureText = plan.featured ? "text-warm-white/80" : "text-navy/70";
  const mutedText   = plan.featured ? "text-warm-white/40" : "text-stone-gray";

  return (
    <article className={`${base} flex flex-col p-8 md:p-10`}>
      {/* Badge */}
      {plan.badge && (
        <div className="bg-crimson text-warm-white font-body text-xs font-medium uppercase tracking-widest px-3 py-1.5 w-fit mb-6">
          {plan.badge}
        </div>
      )}
      {!plan.badge && <div className="mb-6 h-[30px]" aria-hidden="true" />}

      {/* Name */}
      <span className={`font-body text-xs font-medium uppercase tracking-widest ${labelColor}`}>
        Plan
      </span>
      <h3 className={`font-display font-bold text-3xl mt-1 ${plan.featured ? "text-warm-white" : "text-navy"}`}>
        {plan.name}
      </h3>

      {/* Price */}
      <div className="flex items-baseline gap-1 mt-5">
        <span className={`font-display font-extrabold text-5xl ${plan.featured ? "text-crimson" : "text-navy"}`}>
          {plan.price}
        </span>
        <span className={`font-body text-sm ${labelColor}`}>MXN/mes</span>
      </div>

      {/* Tagline */}
      <p className={`font-body text-sm leading-relaxed mt-4 mb-8 ${plan.featured ? "text-warm-white/70" : "text-navy/60"}`}>
        {plan.tagline}
      </p>

      {/* Divider */}
      <div className={`border-t ${plan.featured ? "border-warm-white/15" : "border-navy/15"} mb-6`} />

      {/* Features */}
      <ul className="flex flex-col gap-3 flex-1 mb-8" role="list">
        {plan.features.map(({ text, included }) => (
          <li key={text} className="flex items-start gap-3">
            <span className="mt-0.5 shrink-0">
              {included
                ? <IconCheck color={plan.featured ? "#FF2C2C" : "#0D1F35"} />
                : <IconX />}
            </span>
            <span className={`font-body text-sm ${included ? featureText : mutedText} leading-snug`}>
              {text}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href={plan.ctaHref}
        className={`inline-flex items-center justify-center gap-2 font-body font-medium text-sm px-6 py-3.5 transition-colors duration-200 cursor-pointer ${
          plan.featured
            ? "bg-crimson text-warm-white hover:bg-warm-white hover:text-navy"
            : "bg-navy text-warm-white hover:bg-crimson"
        }`}
      >
        {plan.cta}
        <IconArrowRight />
      </a>
    </article>
  );
}

function Pricing() {
  return (
    <section id="planes" className="bg-warm-white border-t border-stone-gray/20">
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="mb-14">
          <span className="font-body text-xs font-medium text-stone-gray uppercase tracking-widest">
            Planes
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-navy mt-3">
            Simple y claro.
          </h2>
          <p className="font-body text-base text-navy/60 mt-3 max-w-lg">
            Empieza con 30 días gratis en el Plan Básico. Sin tarjeta de crédito.
            Si en 30 días ves clientes regresando, la decisión se toma sola.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-stone-gray/20">
          {PLANS.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>

        <p className="mt-8 font-body text-sm text-stone-gray text-center">
          Todos los planes incluyen mensajes WhatsApp ilimitados y QR personalizado.
        </p>
      </div>
    </section>
  );
}

// ─── Final CTA ────────────────────────────────────────────────────────────────

function FinalCTA() {
  return (
    <section className="bg-navy">
      <div className="max-w-4xl mx-auto px-6 py-24 md:py-32 text-center">
        <h2 className="font-display font-extrabold text-4xl md:text-6xl text-warm-white leading-tight mb-6">
          30 días gratis.<br />
          Sin tarjeta de crédito.<br />
          <span className="text-crimson">Cancela cuando quieras.</span>
        </h2>
        <p className="font-body text-base text-warm-white/60 mb-10 max-w-md mx-auto leading-relaxed">
          Configura tu programa, genera el QR e imprímelo.
          En menos de 15 minutos tus clientes ya pueden acumular puntos.
        </p>
        <a
          href="#registro"
          className="inline-flex items-center gap-3 bg-crimson text-warm-white font-body font-medium text-base px-10 py-4 hover:bg-warm-white hover:text-navy transition-colors duration-200 cursor-pointer"
        >
          Empieza gratis ahora
          <IconArrowRight />
        </a>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-warm-white border-t border-stone-gray/20">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <a
              href="/"
              className="font-display font-bold text-lg text-navy"
              aria-label="Loyal Stone — inicio"
            >
              Loyal<span className="text-crimson">Stone</span>
            </a>
            <span className="font-body text-xs text-stone-gray">
              un producto de{" "}
              <a
                href="https://corestone.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-navy transition-colors duration-150"
              >
                Corestone
              </a>
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8">
            <a
              href="mailto:hola@corestone.tech"
              className="font-body text-sm text-stone-gray hover:text-navy transition-colors duration-150"
            >
              hola@corestone.tech
            </a>
            <a
              href="#planes"
              className="font-body text-sm text-stone-gray hover:text-navy transition-colors duration-150"
            >
              Planes
            </a>
            <span className="font-body text-xs text-stone-gray/50">
              © {new Date().getFullYear()} Corestone
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <HowItWorks />
        <Differentiators />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
