# Antes de publicar — Deauty Labs v4

Rediseño completo: dos prácticas (Seguridad / IA), ofertas sin precio visible, español por defecto con toggle a inglés. Todo es estático, sin build step.

## 1. Lo que falta de tu lado (importante)

El sitio no tiene precios a propósito: se conversan en la llamada. Pero le faltan **pruebas reales**. Antes de mandar tráfico:

- **Testimonio del cliente satisfecho.** Dos o tres líneas, con nombre, rol y empresa (o “CTO, fintech Serie A” si prefiere anonimato). Pedile permiso escrito.
- **Un caso anonimizado con números reales.** Cuántos hallazgos críticos, cuánto tardó el plan, qué se cerró en el retest. Si no se puede publicar, no se publica: no inventar.
- **Un referido.** Preguntale a ese cliente si conoce a alguien con el mismo problema. Es el canal más barato que tenés.
- **Una imagen OG 1200×630** para que LinkedIn y WhatsApp no muestren un link pelado.

Los lugares para insertarlos están marcados con comentarios en el HTML (`<!-- testimonio -->` donde corresponda) o directamente en `trabajo.html` usando el componente `.case`.

## 2. Ofertas y precios

Ofertas publicadas (sin precio):

| Práctica | Oferta | Duración |
|---|---|---|
| Seguridad | Security Sprint | 1 semana |
| Seguridad | Security Review | 2–3 semanas |
| Seguridad | AI Security Review | 2–3 semanas |
| Seguridad | Security Continuo | mensual |
| IA | AI Readiness | 1 semana |
| IA | AI Pilot | 3–4 semanas |
| IA | AI in Production | 6–10 semanas |
| IA | AI Operations | mensual |

Definí tus precios internos antes de la primera llamada. La web promete **precio fijo, sin facturación por hora**, y propuesta en 48 horas. Si cambiás un número, cambialo en la propuesta, no en la web.

## 3. URLs

Nuevas páginas canónicas:

- `index.html`
- `seguridad.html`
- `ia.html`
- `trabajo.html`
- `nosotros.html`
- `contacto.html`

Las URLs viejas (`services.html`, `security.html`, `work.html`, `about.html`, `talks.html`, `contact.html`, `practice.html`, `clients.html`, `media.html`, `research.html`, `critical.html`, `cloud.html`) ahora redirigen con `meta refresh` y `noindex`. El contenido original está en el historial de git.

Sitemap actualizado. Si agregás páginas, actualizá `sitemap.xml`.

## 4. Contacto

- Email-only: `hello@deauty.tech`. No hay formulario ni backend.
- La web promete respuesta en **un día hábil (CET / ART)**. Cumplilo o cambiá la copia.
- Si sumás Cal.com/Calendly, reemplazá el CTA “Pedir llamada” por el link de agenda.
- No pidas credenciales ni datos de clientes en el primer mensaje.

## 5. Compromisos que hace el sitio

Confirmá que podés cumplir cada uno antes de publicar:

- Respuesta en un día hábil.
- Propuesta fija en 48 horas después de la llamada.
- Hallazgos críticos comunicados en 24 horas durante el trabajo.
- Retest incluido.
- 30 días de Q&A después de la entrega.
- Referencias directas bajo NDA (si las ofrecés, tenelas coordinadas).

Si alguno no es sostenible con tu agenda, cambiá la copia ahora.

## 6. Legal y operativo

- Confirmá que tu contrato laboral permite consultoría independiente en seguridad (exclusividad, no competencia, IP, conflicto de interés).
- Seguro de responsabilidad profesional / cyber antes del primer engagement.
- Plantilla de NDA y reglas de engagement listas para mandar.
- Plantilla de alcance con exclusiones explícitas (la web promete exclusiones).

## 7. SEO y técnica

- El sitio usa un solo URL con toggle ES/EN por JavaScript. Para SEO internacional serio, en el futuro conviene separar `/es/` y `/en/` con `hreflang`. Por ahora, el contenido en inglés queda en el DOM y es indexable.
- Agregá `og:image` cuando tengas el asset.
- Revisá que `https://deauty.tech/seguridad.html` y `/ia.html` carguen bien en el hosting actual.
- No hay analítica instalada. Si querés medir, sumá una liviana (Plausible, Umami) antes de outbound.

## 8. Lo que el rediseño no resuelve

El sitio no genera demanda por sí solo. El plan de 90 días sigue siendo:

1. Testimonio + caso + referido del cliente actual.
2. Oferta de entrada de ~€5k (Sprint / Readiness) vendida en outbound.
3. 20 contactos nuevos por semana a CTOs/founders que shipean IA.
4. Una pieza técnica pública por mes (teardown, writeup, charla).
5. Usar las charlas de Nerdearla/PyCon ES para cerrar llamadas, no solo para visibilidad.
