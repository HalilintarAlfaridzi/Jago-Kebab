import { BadgePercent, MessageCircle } from "lucide-react";
import { promos } from "../../data/promoData.js";
import { formatCurrency } from "../../utils/formatCurrency.js";
import { createPromoWhatsAppLink } from "../../utils/whatsappLink.js";
import Button from "../common/Button.jsx";

function PromoHighlight() {
  const promo = promos[0];

  return (
    <section className="bg-stone-950 py-14 text-white sm:py-20">
      <div className="section-shell grid items-center gap-9 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-sm font-extrabold text-stone-950">
            <BadgePercent aria-hidden="true" size={18} />
            Promo Paket Hemat
          </p>
          <h2 className="heading-font text-3xl font-extrabold leading-tight sm:text-5xl">
            {promo.title}
          </h2>
          <p className="mt-4 text-lg leading-8 text-stone-300">
            {promo.description}. Cocok buat order bareng teman tanpa ribet pilih
            satu-satu.
          </p>
          <div className="mt-6 flex flex-wrap items-end gap-3">
            <span className="text-3xl font-extrabold text-orange-300">
              {formatCurrency(promo.price)}
            </span>
            <span className="pb-1 text-stone-400 line-through">
              {formatCurrency(promo.oldPrice)}
            </span>
          </div>
          <Button
            className="mt-7"
            href={createPromoWhatsAppLink(promo.title)}
            rel="noreferrer"
            target="_blank"
          >
            <MessageCircle aria-hidden="true" size={18} />
            Ambil Promo
          </Button>
        </div>

        <img
          alt="Paket Duo Jago dengan dua kebab dan dua es teh"
          className="aspect-[4/3] w-full rounded-lg object-cover shadow-2xl shadow-black/30"
          loading="lazy"
          src={promo.image}
        />
      </div>
    </section>
  );
}

export default PromoHighlight;
