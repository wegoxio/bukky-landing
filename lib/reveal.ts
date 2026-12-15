import type { CSSProperties } from "react";

/**
 * Estado inicial del revelado por scroll.
 *
 * El servidor entrega estas variables y el CSS aplica el estado oculto solo
 * cuando el navegador ejecuta JavaScript (`html[data-js="true"]`). Si el JS no
 * corre (bloqueado, error de red o sin soporte) el atributo no existe, las
 * reglas no se aplican y el contenido se muestra desde el primer HTML
 * servido: el texto siempre queda visible, rastreable y legible.
 *
 * Se usan `translate` y `scale` (propiedades individuales de CSS) en lugar de
 * `transform` para no pisar los `transform` de hover de .feature-card y
 * .testimonial-card.
 */
export type RevealStyle = CSSProperties & {
  "--reveal-translate"?: string;
  "--reveal-scale"?: string;
  "--reveal-blur"?: string;
};
