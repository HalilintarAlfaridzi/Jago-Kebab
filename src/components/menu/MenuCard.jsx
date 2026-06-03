import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { formatCurrency } from "../../utils/formatCurrency.js";
import { createWhatsAppLink } from "../../utils/whatsappLink.js";
import Button from "../common/Button.jsx";

function MenuCard({ menu }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-950/10">
      <Link
        aria-label={`Lihat detail ${menu.name}`}
        className="focus-ring block overflow-hidden rounded-t-lg"
        to={`/menu/${menu.slug}`}
      >
        <div className="relative aspect-[4/3] bg-orange-100">
          <img
            alt={menu.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
            src={menu.image}
          />
          <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-orange-700 shadow-sm">
            {menu.badge}
          </span>
        </div>
      </Link>

      <div className="grid gap-4 p-4">
        <div>
          <p className="text-sm font-semibold text-stone-500">{menu.category}</p>
          <h3 className="heading-font mt-1 text-xl font-extrabold text-stone-950">
            {menu.name}
          </h3>
          <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-stone-600">
            {menu.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3">
          <p className="text-lg font-extrabold text-orange-700">
            {formatCurrency(menu.price)}
          </p>
          <p className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
            Level {menu.spicyLevel}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Button size="sm" to={`/menu/${menu.slug}`} variant="outline">
            Detail
            <ArrowRight aria-hidden="true" size={16} />
          </Button>
          <Button
            href={createWhatsAppLink(menu.name)}
            rel="noreferrer"
            size="sm"
            target="_blank"
          >
            <MessageCircle aria-hidden="true" size={16} />
            Order
          </Button>
        </div>
      </div>
    </article>
  );
}

export default MenuCard;
