type Language = "en" | "es";

export default function CookieConsent({
  lang,
  onChoice,
}: {
  lang: Language;
  onChoice: (value: "granted" | "denied") => void;
}) {
  const copy =
    lang === "en"
      ? {
          text: "this site uses google analytics cookies to count visits.",
          accept: "accept",
          decline: "decline",
          label: "Cookie notice",
        }
      : {
          text: "este sitio usa cookies de google analytics para contar visitas.",
          accept: "aceptar",
          decline: "rechazar",
          label: "Aviso de cookies",
        };

  return (
    <div
      role="region"
      aria-label={copy.label}
      className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-md flex-col gap-3 rounded-lg border border-gray-200 bg-white/95 px-4 py-3 text-xs text-gray-700 shadow-sm backdrop-blur sm:flex-row sm:items-center sm:gap-4 dark:border-gray-800 dark:bg-[#181818]/95 dark:text-gray-300"
    >
      <p className="flex-1 leading-relaxed">{copy.text}</p>
      <div className="flex shrink-0 items-center gap-4">
        <button
          type="button"
          onClick={() => onChoice("denied")}
          className="text-gray-500 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white"
        >
          {copy.decline}
        </button>
        <button
          type="button"
          onClick={() => onChoice("granted")}
          className="font-medium text-black underline underline-offset-4 transition-colors hover:text-blue-700 dark:text-white dark:hover:text-blue-400"
        >
          {copy.accept}
        </button>
      </div>
    </div>
  );
}
