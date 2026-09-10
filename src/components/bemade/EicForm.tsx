import { useEffect, useRef } from "react";

interface EicFormProps {
  slug: "bemade-nuovo" | "bemade-restauro";
  title: string;
}

const COMPANY_ID = "1b4ef4f7-87a6-4313-9ac6-cd53a7c14ce7";
const TRACKING_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "wbraid",
  "gbraid",
  "fbclid",
  "ttclid",
  "msclkid",
  "li_fat_id",
];

const EicForm = ({ slug, title }: EicFormProps) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let src = `https://app.ediliziaincloud.com/f?slug=${slug}&company_id=${COMPANY_ID}`;
    try {
      const here = new URLSearchParams(window.location.search);
      const extra: string[] = [];
      TRACKING_PARAMS.forEach((k) => {
        const v = here.get(k);
        if (v) extra.push(encodeURIComponent(k) + "=" + encodeURIComponent(v));
      });
      if (extra.length) src += "&" + extra.join("&");
    } catch (e) {
      // ignore
    }

    const iframe = document.createElement("iframe");
    iframe.src = src;
    iframe.title = title;
    iframe.loading = "lazy";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.style.cssText =
      "width:100%;min-height:560px;border:0;max-width:640px;margin:0 auto;display:block;border-radius:12px;overflow:hidden;background:#ffffff;";

    const onMessage = (event: MessageEvent) => {
      if (event.source !== iframe.contentWindow) return;
      if (event.origin !== "https://app.ediliziaincloud.com") return;
      const data = event.data || {};
      if (data.type !== "eic-lead-form-height" || data.slug !== slug) return;
      const reported = Number(data.height || 0) + 16;
      // Ignora valori anomali: il modulo non supera mai ~1200px reali,
      // così evitiamo grandi spazi vuoti durante il caricamento.
      if (reported < 400 || reported > 1200) return;
      const height = Math.max(560, reported);
      iframe.style.height = height + "px";
    };
    window.addEventListener("message", onMessage);

    mount.innerHTML = "";
    mount.appendChild(iframe);

    return () => {
      window.removeEventListener("message", onMessage);
      mount.innerHTML = "";
    };
  }, [slug, title]);

  return <div ref={mountRef} />;
};

export default EicForm;
