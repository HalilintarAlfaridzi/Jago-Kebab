import { ArrowLeft, Flame, MessageCircle, Plus, Sparkles } from "lucide-react";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Button from "../components/common/Button.jsx";
import SectionTitle from "../components/common/SectionTitle.jsx";
import MenuCard from "../components/menu/MenuCard.jsx";
import { getMenuBySlug, getRelatedMenus } from "../data/menuData.js";
import { formatCurrency } from "../utils/formatCurrency.js";
import { setPageTitle } from "../utils/pageTitle.js";
import { createWhatsAppLink } from "../utils/whatsappLink.js";

function MenuDetail() {
  const { slug } = useParams();
  const menu = getMenuBySlug(slug);
  const relatedMenus = getRelatedMenus(menu);

  useEffect(() => {
    setPageTitle(menu ? menu.name : "Menu Tidak Ditemukan");
  }, [menu]);

  if (!menu) {
    return (
      <section className="section-shell py-16 sm:py-24">
        <Link
          className="focus-ring inline-flex items-center gap-2 rounded-full font-bold text-orange-700"
          to="/menu"
        >
          <ArrowLeft aria-hidden="true" size={18} />
          Kembali ke Menu
        </Link>
        <div className="mt-8 rounded-lg border border-orange-100 bg-white p-8">
          <h1 className="heading-font text-3xl font-extrabold text-stone-950">
            Menu tidak ditemukan
          </h1>
          <p className="mt-3 text-stone-600">
            Menu yang kamu buka mungkin sudah tidak tersedia.
          </p>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-stone-50">
      <section className="section-shell py-10 sm:py-16">
        <Link
          className="focus-ring inline-flex items-center gap-2 rounded-full font-bold text-orange-700"
          to="/menu"
        >
          <ArrowLeft aria-hidden="true" size={18} />
          Kembali ke Menu
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-start">
          <img
            alt={menu.name}
            className="aspect-[4/3] w-full rounded-lg object-cover shadow-xl shadow-orange-950/10"
            src={menu.image}
          />

          <div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-orange-600 px-4 py-2 text-sm font-extrabold text-white">
                {menu.badge}
              </span>
              <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-extrabold text-green-800">
                {menu.category}
              </span>
            </div>
            <h1 className="heading-font mt-5 text-4xl font-extrabold leading-tight text-stone-950 sm:text-5xl">
              {menu.name}
            </h1>
            <p className="mt-4 text-3xl font-extrabold text-orange-700">
              {formatCurrency(menu.price)}
            </p>
            <p className="mt-5 text-lg leading-8 text-stone-700">
              {menu.description}
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-orange-100 bg-white p-5">
                <div className="flex items-center gap-2 font-extrabold text-stone-950">
                  <Flame aria-hidden="true" className="text-red-600" size={20} />
                  Level pedas
                </div>
                <p className="mt-2 text-stone-600">{menu.spicyLevel}</p>
              </div>
              <div className="rounded-lg border border-orange-100 bg-white p-5">
                <div className="flex items-center gap-2 font-extrabold text-stone-950">
                  <Sparkles aria-hidden="true" className="text-orange-600" size={20} />
                  Cocok untuk
                </div>
                <p className="mt-2 text-stone-600">{menu.cocokUntuk}</p>
              </div>
            </div>

            <div className="mt-7 rounded-lg border border-orange-100 bg-white p-5">
              <h2 className="heading-font text-xl font-extrabold text-stone-950">
                Topping utama
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {menu.toppings.map((topping) => (
                  <span
                    key={topping}
                    className="rounded-full bg-orange-50 px-3 py-2 text-sm font-bold text-stone-700"
                  >
                    {topping}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-orange-100 bg-white p-5">
              <h2 className="heading-font text-xl font-extrabold text-stone-950">
                Rekomendasi add-on
              </h2>
              <div className="mt-4 grid gap-2">
                {menu.addOns.map((addOn) => (
                  <div key={addOn} className="flex items-center gap-2 text-stone-700">
                    <Plus aria-hidden="true" className="text-green-700" size={17} />
                    {addOn}
                  </div>
                ))}
              </div>
            </div>

            <Button
              className="mt-7 w-full sm:w-auto"
              href={createWhatsAppLink(menu.name)}
              rel="noreferrer"
              size="lg"
              target="_blank"
            >
              <MessageCircle aria-hidden="true" size={20} />
              Order Menu Ini
            </Button>
          </div>
        </div>
      </section>

      <section className="section-shell pb-14 sm:pb-20">
        <SectionTitle
          description="Masih mau lihat pilihan lain? Ini menu yang masih satu vibe."
          eyebrow="Menu Terkait"
          title="Pilihan lain yang cocok"
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {relatedMenus.map((related) => (
            <MenuCard key={related.id} menu={related} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default MenuDetail;
