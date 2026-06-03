import { BadgePercent, MessageCircle } from "lucide-react";
import { useEffect } from "react";
import Button from "../components/common/Button.jsx";
import SectionTitle from "../components/common/SectionTitle.jsx";
import { promos } from "../data/promoData.js";
import { formatCurrency } from "../utils/formatCurrency.js";
import { setPageTitle } from "../utils/pageTitle.js";
import { createPromoWhatsAppLink } from "../utils/whatsappLink.js";

function Promo() {
  useEffect(() => {
    setPageTitle("Promo");
  }, []);

  return (
    <div className="bg-stone-50">
      <section className="section-shell py-12 sm:py-16">
        <SectionTitle
          description="Promo dibuat singkat supaya pilihan tetap jelas dan gampang langsung diorder."
          eyebrow="Promo Aktif"
          title="Paket hemat buat order lebih worth it"
        />
      </section>

      <section className="section-shell grid gap-5 pb-14 sm:pb-20 lg:grid-cols-3">
        {promos.map((promo) => (
          <article
            key={promo.id}
            className="overflow-hidden rounded-lg border border-orange-100 bg-white shadow-sm"
          >
            <div className="relative aspect-[4/3]">
              <img
                alt={promo.title}
                className="h-full w-full object-cover"
                loading="lazy"
                src={promo.image}
              />
              <span className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-orange-700 shadow-sm">
                <BadgePercent aria-hidden="true" size={15} />
                {promo.badge}
              </span>
            </div>
            <div className="grid gap-4 p-5">
              <div>
                <h2 className="heading-font text-2xl font-extrabold text-stone-950">
                  {promo.title}
                </h2>
                <p className="mt-2 leading-7 text-stone-600">{promo.description}</p>
              </div>
              <div className="flex items-end gap-3">
                <span className="text-2xl font-extrabold text-orange-700">
                  {formatCurrency(promo.price)}
                </span>
                <span className="pb-1 text-sm text-stone-500 line-through">
                  {formatCurrency(promo.oldPrice)}
                </span>
              </div>
              <p className="rounded-lg bg-orange-50 p-3 text-sm leading-6 text-stone-600">
                {promo.terms}
              </p>
              <Button
                href={createPromoWhatsAppLink(promo.title)}
                rel="noreferrer"
                target="_blank"
              >
                <MessageCircle aria-hidden="true" size={18} />
                Ambil Promo
              </Button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default Promo;
