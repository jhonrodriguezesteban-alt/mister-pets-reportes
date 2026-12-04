// Envía eventos a Google Analytics / Google Ads si están instalados (ver components/analytics.tsx).
// Si no hay IDs configurados no hace nada.
type Gtag = (...args: unknown[]) => void;
type Fbq = (...args: unknown[]) => void;

// Eventos estándar de Meta para cada acción de la página.
const META_EVENT: Record<string, string> = {
  whatsapp_click: "Contact",
  cotizacion_enviada: "Lead",
  llamada_click: "Contact",
  mapa_click: "FindLocation",
};

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: Gtag; dataLayer?: unknown[]; fbq?: Fbq };
  if (typeof w.fbq === "function" && META_EVENT[event]) {
    w.fbq("track", META_EVENT[event], { content_name: String(params.ubicacion ?? params.origen ?? event) });
  }
  if (typeof w.gtag === "function") {
    w.gtag("event", event, params);
    const conv = process.env.NEXT_PUBLIC_GADS_CONVERSION;
    if (conv && (event === "whatsapp_click" || event === "cotizacion_enviada")) {
      w.gtag("event", "conversion", { send_to: conv });
    }
  } else if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event, ...params });
  }
}
