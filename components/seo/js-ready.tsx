"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __bukkyRevealFallback?: number;
  }
}

/**
 * Cancela el temporizador de seguridad del revelado por scroll.
 *
 * El script inline del layout activa `data-js` y programa un fallback de 4 s
 * para el caso en que la aplicacion no llegue a hidratar. Al hidratar, este
 * componente cancela ese temporizador: el revelado por scroll sigue
 * funcionando con normalidad.
 */
export function JsReady() {
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    if (typeof window.__bukkyRevealFallback === "number") {
      window.clearTimeout(window.__bukkyRevealFallback);
      window.__bukkyRevealFallback = undefined;
    }
  }, []);

  return null;
}
