import { SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import MenuFilter from "../components/menu/MenuFilter.jsx";
import MenuSearch from "../components/menu/MenuSearch.jsx";
import MenuCard from "../components/menu/MenuCard.jsx";
import { categories, menus } from "../data/menuData.js";
import { setPageTitle } from "../utils/pageTitle.js";

function Menu() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");

  useEffect(() => {
    setPageTitle("Menu");
  }, []);

  const filteredMenus = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return menus.filter((menu) => {
      const matchesCategory =
        activeCategory === "Semua" || menu.category === activeCategory;
      const matchesQuery =
        !normalizedQuery ||
        [menu.name, menu.category, menu.badge, menu.description]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <div className="bg-stone-50">
      <section className="section-shell py-12 sm:py-16">
        <div className="max-w-3xl">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-orange-700 ring-1 ring-orange-100">
            <SlidersHorizontal aria-hidden="true" size={17} />
            Katalog Menu
          </p>
          <h1 className="heading-font text-4xl font-extrabold leading-tight text-stone-950 sm:text-5xl">
            Cari menu JagoKebab yang paling pas buat lapar kamu.
          </h1>
          <p className="mt-4 text-lg leading-8 text-stone-700">
            Gunakan search dan filter kategori untuk melihat kebab, paket hemat,
            minuman, sampai extra topping.
          </p>
        </div>
      </section>

      <section className="section-shell pb-14 sm:pb-20">
        <div className="grid gap-4 rounded-lg border border-orange-100 bg-white p-4 shadow-sm sm:p-5">
          <MenuSearch value={query} onChange={setQuery} />
          <MenuFilter
            activeCategory={activeCategory}
            categories={categories}
            onChange={setActiveCategory}
          />
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredMenus.map((menu) => (
            <MenuCard key={menu.id} menu={menu} />
          ))}
        </div>

        {filteredMenus.length === 0 ? (
          <div className="mt-8 rounded-lg border border-dashed border-orange-300 bg-white p-8 text-center">
            <h2 className="heading-font text-2xl font-extrabold text-stone-950">
              Menu tidak ditemukan
            </h2>
            <p className="mt-3 text-stone-600">
              Coba kata kunci lain atau pilih kategori "Semua".
            </p>
          </div>
        ) : null}
      </section>
    </div>
  );
}

export default Menu;
