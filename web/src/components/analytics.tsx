"use client";

import Script from "next/script";
import { useEffect } from "react";
import { track } from "@/lib/track";

// Google Analytics 4 y Google Ads. Se activan solo si se configuran en Vercel:
//   NEXT_PUBLIC_GA_ID            ej. G-XXXXXXXXXX
//   NEXT_PUBLIC_GADS_ID          ej. AW-XXXXXXXXXX
//   NEXT_PUBLIC_GADS_CONVERSION  ej. AW-XXXXXXXXXX/abcDEF123 (etiqueta de conversión)
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const ADS_ID = process.env.NEXT_PUBLIC_GADS_ID;
// Pixel de Meta (Facebook / Instagram Ads):
//   NEXT_PUBLIC_META_PIXEL_ID    ej. 123456789012345
// autoConfig=false apaga los "eventos automáticos" de Meta (SubscribedButtonClick):
// solo se envían PageView y los eventos que definimos en src/lib/track.ts.
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

export function Analytics() {
  // Cuenta como conversión cualquier clic a WhatsApp, a llamar o a Google Maps en toda la página.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const where = a.closest("[data-track-area]")?.getAttribute("data-track-area") || location.pathname;
      if (href.includes("wa.me")) track("whatsapp_click", { ubicacion: where, texto: a.textContent?.trim().slice(0, 60) });
      else if (href.startsWith("tel:")) track("llamada_click", { ubicacion: where });
      else if (href.includes("google.com/maps")) track("mapa_click", { ubicacion: where });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const first = GA_ID || ADS_ID;
  if (!first && !META_PIXEL_ID) return null;
  return (
    <>
      {first ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${first}`} strategy="afterInteractive" />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${GA_ID ? `gtag('config','${GA_ID}');` : ""}${ADS_ID ? `gtag('config','${ADS_ID}');` : ""}`}
          </Script>
        </>
      ) : null}
      {META_PIXEL_ID ? (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('set','autoConfig',false,'${META_PIXEL_ID}');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      ) : null}
    </>
  );
}
