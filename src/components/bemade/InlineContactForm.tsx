import { useEffect, useId } from "react";
import { Tag } from "lucide-react";
import type { ReactNode } from "react";

interface InlineContactFormProps {
  title?: string;
  subtitle?: string;
  variant?: "default" | "muted";
  badge?: ReactNode;
  formSrc?: string;
  formId?: string;
  formName?: string;
  formHeight?: string;
  layoutIframeId?: string;
}

const InlineContactForm = ({
  title = "Blocca Ora l'Offerta -70%",
  subtitle = "Compila il modulo: un consulente ti richiama per bloccare lo sconto sui divani in Pronta Consegna.",
  variant = "default",
  badge,
  formSrc = "https://api.leadconnectorhq.com/widget/form/ltshID1edv7EC9ElGsEq",
  formId = "ltshID1edv7EC9ElGsEq",
  formName = "Modulo Contatto Store",
  formHeight = "478",
  layoutIframeId,
}: InlineContactFormProps) => {
  const uid = useId().replace(/:/g, "");
  const iframeId = `inline-form-${uid}`;

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://link.msgsndr.com/js/form_embed.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <section
      id="showroom"
      className={`py-14 md:py-20 relative overflow-hidden ${
        variant === "muted" ? "bg-background" : "bg-card/30"
      }`}
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-8">
          {badge !== undefined ? (
            badge
          ) : (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/15 border border-primary/30 mb-4">
              <Tag className="w-4 h-4 text-primary" />
              <span className="text-xs md:text-sm text-primary font-medium uppercase tracking-wider">
                Pronta Consegna — Fino a Fine Mese
              </span>
            </div>
          )}
          <h2 className="font-heading text-2xl md:text-4xl text-cream mb-3">{title}</h2>
          <p className="text-cream/70 text-sm md:text-base">{subtitle}</p>
        </div>

        <div className="max-w-2xl mx-auto bg-card/50 border border-border rounded-xl md:rounded-2xl p-5 md:p-8">
          <iframe
            src="https://api.leadconnectorhq.com/widget/form/ltshID1edv7EC9ElGsEq"
            style={{ width: "100%", height: "478px", border: "none", borderRadius: "4px" }}
            id={iframeId}
            data-layout='{"id":"INLINE"}'
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivated"
            data-activation-value=""
            data-deactivation-type="neverDeactivate"
            data-deactivation-value=""
            data-form-name="Modulo Contatto Store"
            data-height="478"
            data-layout-iframe-id={iframeId}
            data-form-id="ltshID1edv7EC9ElGsEq"
            title="Modulo Contatto Store"
          />
        </div>
      </div>
    </section>
  );
};

export default InlineContactForm;
