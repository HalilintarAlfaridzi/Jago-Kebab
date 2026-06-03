import { Image } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { galleryItems } from "../data/galleryData.js";
import { cn } from "../utils/cn.js";
import { setPageTitle } from "../utils/pageTitle.js";

const galleryCategories = [
  "Semua",
  ...Array.from(new Set(galleryItems.map((item) => item.category))),
];

function Gallery() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  useEffect(() => {
    setPageTitle("Galeri");
  }, []);

  const visibleItems = useMemo(() => {
    if (activeCategory === "Semua") return galleryItems;
    return galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="bg-stone-50">
      <section className="section-shell py-12 sm:py-16">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-orange-700 ring-1 ring-orange-100">
          <Image aria-hidden="true" size={17} />
          Galeri JagoKebab
        </p>
        <h1 className="heading-font max-w-3xl text-4xl font-extrabold leading-tight text-stone-950 sm:text-5xl">
          Foto menu dan proses masak yang bikin order lebih yakin.
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-stone-700">
          Lihat kebab, paket, minuman, dan proses persiapan dari satu halaman.
        </p>
      </section>

      <section className="section-shell pb-14 sm:pb-20">
        <div className="flex gap-2 overflow-x-auto pb-4">
          {galleryCategories.map((category) => {
            const active = category === activeCategory;

            return (
              <button
                key={category}
                className={cn(
                  "focus-ring min-h-10 shrink-0 rounded-full px-4 text-sm font-bold transition",
                  active
                    ? "bg-stone-950 text-white"
                    : "bg-white text-stone-700 ring-1 ring-orange-100 hover:bg-orange-100 hover:text-orange-800",
                )}
                type="button"
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="overflow-hidden rounded-lg border border-orange-100 bg-white shadow-sm"
            >
              <img
                alt={item.alt}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
                src={item.image}
              />
              <figcaption className="flex items-center justify-between gap-3 p-4">
                <span className="heading-font font-extrabold text-stone-950">
                  {item.title}
                </span>
                <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700">
                  {item.category}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Gallery;
