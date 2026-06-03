import { Instagram, MapPin, MessageCircle, Music2, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { createGeneralWhatsAppLink } from "../../utils/whatsappLink.js";

const links = [
  { label: "Menu", to: "/menu" },
  { label: "Promo", to: "/promo" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

function Footer() {
  return (
    <footer className="bg-stone-950 pb-24 text-stone-200 sm:pb-0">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link className="focus-ring inline-flex items-center gap-2 rounded-full" to="/">
            <span className="grid size-10 place-items-center rounded-full bg-orange-500 text-stone-950">
              <ShoppingBag aria-hidden="true" size={20} />
            </span>
            <span className="heading-font text-xl font-extrabold text-white">
              JagoKebab
            </span>
          </Link>
          <p className="mt-4 max-w-md leading-7 text-stone-300">
            Kebab lokal modern dengan isian melimpah, saus khas, harga ramah,
            dan order WhatsApp yang praktis.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-white">Halaman</h3>
          <div className="mt-4 grid gap-3">
            {links.map((link) => (
              <Link
                key={link.to}
                className="focus-ring w-fit rounded text-stone-300 transition hover:text-orange-300"
                to={link.to}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold text-white">Kontak</h3>
          <div className="mt-4 grid gap-3 text-stone-300">
            <a
              className="focus-ring flex w-fit items-center gap-2 rounded transition hover:text-orange-300"
              href={createGeneralWhatsAppLink()}
              rel="noreferrer"
              target="_blank"
            >
              <MessageCircle aria-hidden="true" size={18} />
              WhatsApp Order
            </a>
            <span className="flex items-center gap-2">
              <MapPin aria-hidden="true" size={18} />
              Jl. Kebab Jago No. 18
            </span>
            <span className="flex items-center gap-2">
              <Instagram aria-hidden="true" size={18} />
              @jagokebab.id
            </span>
            <span className="flex items-center gap-2">
              <Music2 aria-hidden="true" size={18} />
              @jagokebab
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-stone-800 py-5">
        <div className="section-shell text-sm text-stone-400">
          (c) 2026 JagoKebab. Frontend-only promotional website.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
