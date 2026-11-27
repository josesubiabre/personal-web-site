// Google Analytics 4. Pega aquí el ID de medición de la propiedad
// (formato "G-XXXXXXXXXX"). Mientras esté vacío, no se carga nada ni se
// muestra el aviso de cookies.
export const GA_ID = "G-1DXJ2V9X3S";

const CONSENT_KEY = "analytics-consent";

export type Consent = "granted" | "denied" | null;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

let loaded = false;

export function getConsent(): Consent {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function setConsent(value: "granted" | "denied") {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // almacenamiento bloqueado: la decisión vale solo para esta visita
  }
  if (value === "granted") loadAnalytics();
}

// El script de Google solo se descarga después de que la persona acepta
export function loadAnalytics() {
  if (!GA_ID || loaded) return;
  loaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js espera el objeto arguments, no un array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  // send_page_view: false porque el sitio navega con hash y las vistas
  // se envían a mano desde trackPageView
  window.gtag("config", GA_ID, { send_page_view: false });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

export function trackPageView(vista: string) {
  if (!loaded) return;
  window.gtag("event", "page_view", {
    page_title: vista,
    page_location: window.location.href,
    page_path: `/${vista === "inicio" ? "" : vista}`,
  });
}
