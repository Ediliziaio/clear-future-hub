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

// The embedded page reports its own viewport height again after every resize,
// adding 16px each time. Following those messages creates an endless growth
// loop and the large empty areas visible around the form.
const FORM_HEIGHTS: Record<EicFormProps["slug"], number> = {
  "bemade-nuovo": 520,
  "bemade-restauro": 520,
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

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
      `width:100%;height:${FORM_HEIGHTS[slug]}px;border:0;max-width:640px;margin:0 auto;display:block;border-radius:12px;overflow:hidden;`;

    mount.innerHTML = "";
    mount.appendChild(iframe);

    const onMessage = (event: MessageEvent) => {
      if (event.source !== iframe.contentWindow) return;
      if (event.origin !== "https://app.ediliziaincloud.com") return;
      const data = event.data || {};
      if (data.slug !== slug) return;

      if (data.type === "eic-lead-form-height") {
        // Intentionally keep the compact fixed height. The provider's height
        // observer measures the iframe viewport rather than the form content.
        return;
      }

      if (data.type === "eic-lead-form-submit") {
        try {
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: "eic_form_submit",
            form_slug: data.slug,
            form_id: data.form_id || null,
            contact_id: data.contact_id || null,
            email: data.email || null,
            phone: data.phone || null,
            phone_e164: data.phone_e164 || null,
            first_name: data.first_name || null,
            last_name: data.last_name || null,
          });
        } catch (e) {
          // ignore
        }
        try {
          mount.dispatchEvent(
            new CustomEvent("eic:form-submit", { bubbles: true, detail: data })
          );
        } catch (e) {
          // ignore
        }
      }
    };
    window.addEventListener("message", onMessage);

    return () => {
      window.removeEventListener("message", onMessage);
      mount.innerHTML = "";
    };
  }, [slug, title]);

  return <div ref={mountRef} className="overflow-hidden" />;
};

export default EicForm;
