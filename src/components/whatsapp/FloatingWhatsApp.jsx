import { MessageCircle } from "lucide-react";
import { createGeneralWhatsAppLink } from "../../utils/whatsappLink.js";

function FloatingWhatsApp() {
  const link = createGeneralWhatsAppLink();

  return (
    <>
      <a
        aria-label="Order lewat WhatsApp"
        className="focus-ring fixed bottom-5 right-5 z-50 hidden size-14 items-center justify-center rounded-full bg-green-600 text-white shadow-lg shadow-green-950/25 transition hover:bg-green-700 sm:flex"
        href={link}
        rel="noreferrer"
        target="_blank"
      >
        <MessageCircle aria-hidden="true" size={26} />
      </a>
      <div className="fixed inset-x-3 bottom-3 z-50 sm:hidden">
        <a
          className="focus-ring flex min-h-12 items-center justify-center gap-2 rounded-full bg-green-600 px-5 font-bold text-white shadow-lg shadow-green-950/25"
          href={link}
          rel="noreferrer"
          target="_blank"
        >
          <MessageCircle aria-hidden="true" size={19} />
          Order via WhatsApp
        </a>
      </div>
    </>
  );
}

export default FloatingWhatsApp;
