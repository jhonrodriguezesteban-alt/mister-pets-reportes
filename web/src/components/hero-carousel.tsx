"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";

type Slide = {
  id: string;
  theme: "durazno" | "vino" | "crema";
  eyebrow: string;
  title: string;
  text: string;
  short: string;
  cta: { label: string; href: string; external?: boolean };
  visual: React.ReactNode;
};

// Sticker circular, inspirado en los sellos de sabor de los banners de referencia.
function Sticker({ children, className = "", tone = "vino", delay = 0 }: { children: React.ReactNode; className?: string; tone?: "vino" | "durazno" | "crema"; delay?: number }) {
  const tones = { vino: "bg-vino text-crema", durazno: "bg-durazno text-vino", crema: "bg-crema text-vino" };
  return (
    <span
      style={{ transitionDelay: `${300 + delay}ms` }}
      className={`hc-pop absolute grid size-[4.5rem] place-items-center rounded-full p-2 text-center font-display text-[11px] leading-tight font-extrabold shadow-lg shadow-vino/20 sm:size-28 sm:p-3 sm:text-base ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

function Framed({ src, alt, className = "", sizes }: { src: string; alt: string; className?: string; sizes: string }) {
  return (
    <div className={`absolute overflow-hidden rounded-xl ring-4 ring-crema shadow-xl sm:rounded-2xl sm:ring-8 shadow-vino/20 ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}

// Tiempo que se muestra cada slide antes de pasar al siguiente.
const SLIDE_MS = 4500;

export function HeroCarousel({ waHref, visitHref }: { waHref: string; visitHref: string }) {
  const slides: Slide[] = [
    {
      id: "inicio",
      theme: "durazno",
      eyebrow: "Importador mayorista · Bogotá",
      title: "Surte tu pet shop con el mejor importador de productos pet de Colombia.",
      text: "Juguetes, comederos, areneros, pecheras, maletas y más. Un solo proveedor, un solo pedido, despacho a todo el país.",
      short: "Juguetes, comederos, areneros y más. Despacho a todo el país.",
      cta: { label: "Cotiza por WhatsApp", href: waHref, external: true },
      visual: (
        <>
          <Image
            src="/images/hero-cachorro-pelota.webp"
            alt="Cachorro golden mordiendo una pelota de caucho del catálogo Mister Pets"
            fill
            priority
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="hc-img object-contain object-bottom mix-blend-multiply"
          />
          <Sticker className="top-[12%] left-[6%] -rotate-12" tone="vino">
            +400 referencias
          </Sticker>
          <Sticker className="top-[38%] right-[2%] rotate-6" tone="crema" delay={120}>
            Envío a toda Colombia
          </Sticker>
        </>
      ),
    },
    {
      id: "juguetes",
      theme: "vino",
      eyebrow: "Juguetes al por mayor",
      title: "Juguetes que se venden solos en tu vitrina.",
      text: "Peluches, pelotas de caucho, mordedores e interactivos para perros y gatos. Novedades cada mes.",
      short: "Peluches, pelotas, mordedores e interactivos.",
      cta: { label: "Ver juguetes", href: "/juguetes-para-mascotas-al-por-mayor" },
      visual: (
        <>
          <Framed
            src="/images/productos/juguetes-equipo.jpg"
            alt="Cachorro golden con peluches, pelotas y mordedores de Mister Pets"
            sizes="(min-width: 1024px) 44vw, 92vw"
            className="hc-img inset-x-[3%] top-[12%] bottom-[10%] -rotate-1"
          />
          <Sticker className="top-[2%] left-[4%] -rotate-12" tone="durazno">
            Novedades cada mes
          </Sticker>
          <Sticker className="right-[2%] bottom-[2%] rotate-6" tone="crema" delay={120}>
            Perros y gatos
          </Sticker>
        </>
      ),
    },
    {
      id: "gatos",
      theme: "crema",
      eyebrow: "Línea gatos",
      title: "Areneros y todo para el cliente que llega con su gato.",
      text: "Areneros tapados y abiertos, fuentes, rascadores y juguetes para gato. Lo que piden en mostrador, en un solo pedido.",
      short: "Areneros, fuentes, rascadores y juguetes para gato.",
      cta: { label: "Ver areneros", href: "/areneros-y-productos-de-aseo-al-por-mayor" },
      visual: (
        <>
          <Framed
            src="/images/productos/areneros-equipo.jpg"
            alt="Modelos de areneros tapados con gatos, del catálogo Mister Pets"
            sizes="(min-width: 1024px) 34vw, 75vw"
            className="hc-img top-[10%] left-[2%] h-[64%] w-[72%] -rotate-2"
          />
          <div className="hc-img absolute right-0 bottom-0 h-[62%] w-[40%]">
            <Image src="/images/gato-recorte.webp" alt="" fill sizes="(min-width: 1024px) 20vw, 40vw" className="object-contain object-bottom" />
          </div>
          <Sticker className="top-[2%] right-[6%] rotate-12" tone="vino">
            13 modelos de areneros
          </Sticker>
          <Sticker className="bottom-[4%] left-[6%] -rotate-6" tone="durazno" delay={120}>
            Fuentes y filtros
          </Sticker>
        </>
      ),
    },
    {
      id: "alimentacion",
      theme: "durazno",
      eyebrow: "Alimentación",
      title: "Comederos que suben el ticket de cada venta.",
      text: "Elevados, dobles, antirreflujo y de acero inoxidable, en colores y diseños que llaman la atención.",
      short: "Elevados, dobles, antirreflujo y de acero.",
      cta: { label: "Ver comederos", href: "/comederos-y-fuentes-al-por-mayor" },
      visual: (
        <>
          <Framed
            src="/images/productos/comederos-equipo.jpg"
            alt="Gato comiendo de un comedero elevado y variedad de comederos Mister Pets"
            sizes="(min-width: 1024px) 44vw, 92vw"
            className="hc-img inset-x-[3%] top-[12%] bottom-[10%] rotate-1"
          />
          <Sticker className="top-[2%] right-[4%] rotate-12" tone="vino">
            Elevados y antirreflujo
          </Sticker>
          <Sticker className="bottom-[2%] left-[2%] -rotate-6" tone="crema" delay={120}>
            Acero inoxidable
          </Sticker>
        </>
      ),
    },
    {
      id: "bodega",
      theme: "vino",
      eyebrow: "Bodega mayorista en Bogotá",
      title: "Producto en estantería, listo para despachar.",
      text: "Visítanos con cita en la Calle 10 #20-35, Bodega 317, CC Puerto Príncipe. Lunes a viernes de 9:00 a.m. a 5:00 p.m. y sábados hasta las 2:00 p.m.",
      short: "Bodega 317, CC Puerto Príncipe. Con cita, de lunes a sábado.",
      cta: { label: "Agendar cita", href: visitHref, external: true },
      visual: (
        <>
          <Framed
            src="/images/bodega/estanterias-2.jpg"
            alt="Estanterías de la bodega Mister Pets llenas de juguetes y accesorios"
            sizes="(min-width: 1024px) 34vw, 75vw"
            className="hc-img top-[6%] right-[2%] h-[60%] w-[74%] rotate-2"
          />
          <Framed
            src="/images/bodega/cajas-mister-pets.jpg"
            alt="Cajas de areneros Mister Pets listas para despacho"
            sizes="(min-width: 1024px) 16vw, 36vw"
            className="hc-img bottom-[4%] left-[4%] h-[52%] w-[34%] -rotate-6"
          />
          <Sticker className="top-[2%] left-[6%] -rotate-12" tone="durazno">
            Con cita previa
          </Sticker>
          <Sticker className="right-[6%] bottom-[6%] rotate-6" tone="crema" delay={120}>
            Despacho a todo el país
          </Sticker>
        </>
      ),
    },
  ];

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touchX = useRef<number | null>(null);
  const n = slides.length;

  const go = useCallback((i: number) => setActive(((i % n) + n) % n), [n]);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const t = setTimeout(() => go(active + 1), SLIDE_MS);
    return () => clearTimeout(t);
  }, [active, paused, reduced, go]);

  const bg = { durazno: "bg-durazno text-vino", vino: "bg-vino text-crema", crema: "bg-arena/60 text-vino" };

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Destacados de Mister Pets"
      className={`relative overflow-hidden transition-colors duration-700 ${bg[slides[active].theme]}`}
      // Solo se pausa con el mouse encima o al navegar con teclado.
      // En celular un toque no lo deja pausado.
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      onFocusCapture={(e) => (e.target as HTMLElement).matches(":focus-visible") && setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
    >
      <div className="mx-auto grid max-w-7xl px-4">
        {slides.map((s, i) => {
          const on = i === active;
          const Title = i === 0 ? "h1" : "p";
          return (
            <div
              key={s.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${n}`}
              aria-hidden={!on}
              inert={!on}
              data-on={on}
              className="hc-slide grid items-center gap-2 [grid-area:1/1] sm:gap-4 lg:grid-cols-[1.05fr_0.95fr]"
            >
              <div className="relative z-10 pt-3 pb-2 sm:pt-10 sm:pb-4 lg:py-20">
                <p className="hc-up text-xs font-bold tracking-[0.14em] uppercase sm:text-sm">{s.eyebrow}</p>
                <Title className="hc-up mt-2 font-display text-[1.75rem] leading-[0.98] sm:mt-5 font-extrabold tracking-tight text-balance sm:text-6xl lg:text-[3.9rem]" style={{ transitionDelay: "60ms" }}>
                  {s.title}
                </Title>
                <p className="hc-up mt-2 max-w-lg text-[15px] leading-snug opacity-90 sm:mt-5 sm:text-xl sm:leading-relaxed" style={{ transitionDelay: "120ms" }}>
                  <span className="sm:hidden">{s.short}</span>
                  <span className="hidden sm:inline">{s.text}</span>
                </p>
                <div className="hc-up mt-4 sm:mt-8" style={{ transitionDelay: "180ms" }}>
                  <a
                    href={s.cta.href}
                    {...(s.cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`btn inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold sm:px-6 sm:py-3.5 sm:text-base ${
                      s.theme === "vino" ? "bg-durazno text-vino hover:bg-durazno-200" : "bg-vino text-crema hover:bg-vino-700"
                    }`}
                  >
                    {s.cta.external ? <MessageCircle aria-hidden className="size-5" /> : null}
                    {s.cta.label}
                    {!s.cta.external ? <ArrowRight aria-hidden className="size-4" /> : null}
                  </a>
                </div>
              </div>
              <div className="relative -mx-4 order-first h-[235px] sm:order-none sm:h-[440px] lg:mx-0 lg:h-[600px]">{s.visual}</div>
            </div>
          );
        })}
      </div>

      {/* Controles */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 pb-3 sm:pb-6">
        <div className="flex items-center gap-2" role="tablist" aria-label="Elegir slide">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Ir al slide ${i + 1}: ${s.eyebrow}`}
              onClick={() => go(i)}
              className="group grid h-8 cursor-pointer place-items-center"
            >
              <span
                className={`block h-1.5 rounded-full bg-current transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                  i === active ? "w-10 opacity-100" : "w-4 opacity-35 group-hover:opacity-70"
                }`}
              />
            </button>
          ))}
        </div>
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => go(active - 1)} aria-label="Slide anterior" className="btn grid size-10 cursor-pointer place-items-center rounded-full ring-2 ring-current ring-inset sm:size-11">
            <ArrowLeft aria-hidden className="size-5" />
          </button>
          <button type="button" onClick={() => go(active + 1)} aria-label="Slide siguiente" className="btn grid size-10 cursor-pointer place-items-center rounded-full ring-2 ring-current ring-inset sm:size-11">
            <ArrowRight aria-hidden className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
