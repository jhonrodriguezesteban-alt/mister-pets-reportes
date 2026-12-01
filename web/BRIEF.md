# Mister Pets — Página web (brief)

Construida con el flujo de [Claude Web Builder](https://github.com/Hainrixz/claude-webkit).
El sitio (Next.js + Tailwind + shadcn/ui) vivirá en esta carpeta `web/`.

## Ronda 1 — Lo básico
- **Negocio:** Mister Pets
- **Qué hace:** Importador de productos para el mercado de mascotas. Vende principalmente al por mayor a nivel nacional en Colombia.
- **Audiencia:** Compradores mayoristas: dueños de pet shops, veterinarias y locales de mascotas.

## Lo que dice Instagram (@misterpetscol)
- **Nombre en IG:** Mister Pets / Mayorista Pet Shop Colombia — ~1.900 seguidores, ~130 publicaciones.
- **Bio:** "+400 referencias para tu negocio", "Envíos a nivel nacional", "Pide el catálogo mayorista aquí".
- **WhatsApp:** wa.me/573122488330 (canal principal de venta).
- **Destacadas:** Catálogo, Ferias, Envíos (🚛🇨🇴), Horarios. Aparece Medellín (Provenza).
- **Logo:** gato y perro dentro de un círculo durazno, letras vinotinto, lema "La mejor opción para tu mascota" (`brand/logo-instagram-150.jpg`, solo referencia: baja resolución).
- **Contenido:** videos reales en la bodega (estanterías llenas de juguetes de colores), asesoras hablando a cámara, mensajes tipo "Juguetes para tu negocio", "No estás triste, solo necesitas emprender con Mister Pets", arena para gatos.
- **Tono:** cercano, emprendedor, con humor; habla al dueño de negocio.

## Ronda 2 — Dirección visual (propuesta, pendiente de aprobación)
- **Colores (sacados del logo):** vinotinto `#490807` (títulos, botones), durazno `#F7AE77` (acentos y bloques), arena `#EDC3A6`, crema `#FBF5EF` (fondo).
- **Tipografía:** Bricolage Grotesque (títulos, muy gruesa) + Figtree (texto).
- **Estilo:** cálido, cercano y con energía de bodega real; fotos reales en vez de stock.
- **Tema:** claro.

## Ronda 3 — Contenido
_Pendiente._

## Ronda 4 — Técnico
_Pendiente._

## Datos confirmados por Mister Pets
- Todo opera desde **Bogotá** (bodega y despachos).
- **Pedido mínimo: $300.000 en Bogotá y $500.000 fuera de Bogotá.**
- Referente visual: https://calabazapets.com/ (banner grande redondeado, categorías con íconos, bloques con fotos de animales, footer oscuro con columnas).
- La página es **informativa para clientes mayoristas**; la venta se cierra por WhatsApp.

## Catálogo
- Insertado desde Canva (diseño "Catálogo", sin precios) en la sección `#catalogo` y en `/catalogo`. Se actualiza solo al editar en Canva. Enlace en `src/content.ts` (CATALOGO_CANVA_URL).

## Pendiente por confirmar (está provisional en `src/content.ts`)
- [x] Dirección: Calle 10 #20-35, Bodega 317, CC Puerto Príncipe (Bogotá). Horario con cita: L-V 9am-5pm, sáb 9am-2pm.
- [x] Líneas de producto según el índice del Catálogo Mayorista 2026 (Canva), con fotos reales del catálogo en `public/images/productos/`.
- [ ] Testimonios reales de clientes: hoy son **ficticios** (nombres inventados). Reemplazar o quitar antes del lanzamiento oficial.
- [x] Logo oficial en alta calidad (`brand/logo-mister-pets-original.png`).
- [ ] Fotos reales de bodega y de clientes. Portada y productos ya usan fotos del catálogo; pet shop y veterinaria son fotos libres de Wikimedia Commons (con crédito en el pie de página).
- [ ] Respuesta a "¿Venden al detal?" y tiempos/costos de envío.

## Cómo verla en tu computador
```bash
cd web
npm install
npm run dev
```
Luego abre http://localhost:3000. Los textos se cambian en `src/content.ts`.

## Venta mayorista con Google (método Mike Munsby)
Implementado en la web:
- Formulario de cotización (`#cotizar` y en cada página de línea) que califica: tipo de negocio, ciudad, líneas, presupuesto. Abre WhatsApp con el mensaje armado.
- Páginas por intención de búsqueda (`src/landings.ts`): 6 líneas de producto + "proveedor para veterinarias" + "surtido para abrir pet shop" (kit de apertura). Con datos estructurados de preguntas frecuentes y en el sitemap.
- Medición lista: eventos `whatsapp_click`, `cotizacion_enviada`, `llamada_click`, `mapa_click`.

Para activar la medición, en Vercel → Settings → Environment Variables:
- `NEXT_PUBLIC_GA_ID` = ID de Google Analytics 4 (G-…)
- `NEXT_PUBLIC_GADS_ID` = ID de Google Ads (AW-…)
- `NEXT_PUBLIC_GADS_CONVERSION` = etiqueta de conversión (AW-…/…)
Luego volver a desplegar (Deployments → Redeploy).

Pendiente de Mister Pets:
- [x] Dominio propio: misterpets.co (configurado en el código; falta conectarlo en Vercel y en el proveedor del dominio).
- [ ] Perfil de Google Maps (Google Business Profile) de la bodega + reseñas de clientes.
- [ ] Cuentas de Google Analytics y Google Ads (pasar los IDs).
- [x] Fotos y video reales de la bodega (carpeta "mr" en Drive, dic 2026).
- [ ] Testimonios y cifras reales (clientes, ciudades, años).
- [ ] Confirmar qué líneas se venden por docena o por caja.
