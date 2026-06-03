import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { galleryItems } from "../../data/galleryData.js";
import SectionTitle from "../common/SectionTitle.jsx";

function GalleryPreview() {
  return (
    <section className="bg-stone-50 py-14 sm:py-20">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionTitle
            description="Foto menu, paket, dan proses masak yang bikin pilihan lebih jelas."
            eyebrow="Galeri"
            title="Biar kebayang sebelum order"
          />
          <Link
            className="focus-ring inline-flex w-fit items-center gap-2 rounded-full px-1 py-2 font-bold text-orange-700 transition hover:text-orange-900"
            to="/gallery"
          >
            Lihat galeri
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {galleryItems.slice(0, 4).map((item) => (
            <Link
              key={item.id}
              className="focus-ring group block overflow-hidden rounded-lg"
              to="/gallery"
            >
              <img
                alt={item.alt}
                className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
                src={item.image}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GalleryPreview;
