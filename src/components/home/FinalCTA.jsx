import { MessageCircle } from "lucide-react";
import { createGeneralWhatsAppLink } from "../../utils/whatsappLink.js";
import Button from "../common/Button.jsx";

function FinalCTA() {
  return (
    <section className="bg-stone-950 py-14 text-center text-white sm:py-20">
      <div className="section-shell">
        <p className="text-sm font-extrabold uppercase text-orange-300">
          Udah lapar?
        </p>
        <h2 className="heading-font mx-auto mt-3 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
          Langsung pesan JagoKebab sekarang lewat WhatsApp.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-stone-300">
          Pilih menu, tulis catatan pedas, dan konfirmasi ambil atau antar
          langsung dari chat.
        </p>
        <Button
          className="mt-7"
          href={createGeneralWhatsAppLink()}
          rel="noreferrer"
          target="_blank"
        >
          <MessageCircle aria-hidden="true" size={18} />
          Order via WhatsApp
        </Button>
      </div>
    </section>
  );
}

export default FinalCTA;
