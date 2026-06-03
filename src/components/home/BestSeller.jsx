import { menus } from "../../data/menuData.js";
import MenuCard from "../menu/MenuCard.jsx";
import SectionTitle from "../common/SectionTitle.jsx";

function BestSeller() {
  const bestSellers = menus.filter((menu) => menu.isBestSeller).slice(0, 4);

  return (
    <section className="bg-stone-50 py-14 sm:py-20">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle
            description="Menu yang paling sering jadi pilihan pelanggan baru dan langganan."
            eyebrow="Best Seller"
            title="Pilihan yang paling aman buat mulai"
          />
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((menu) => (
            <MenuCard key={menu.id} menu={menu} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BestSeller;
