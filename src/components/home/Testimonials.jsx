import { Star } from "lucide-react";
import { testimonials } from "../../data/testimonialData.js";
import SectionTitle from "../common/SectionTitle.jsx";

function Testimonials() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="section-shell">
        <SectionTitle
          align="center"
          description="Review singkat dari pelanggan yang cari makanan cepat, kenyang, dan mudah dipesan."
          eyebrow="Review Pelanggan"
          title="Yang sudah coba bilang begini"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="rounded-lg border border-orange-100 bg-orange-50 p-6"
            >
              <div className="flex gap-1 text-amber-500">
                {Array.from({ length: item.rating }).map((_, index) => (
                  <Star key={index} aria-hidden="true" fill="currentColor" size={18} />
                ))}
              </div>
              <p className="mt-5 leading-7 text-stone-700">"{item.comment}"</p>
              <div className="mt-5">
                <p className="font-extrabold text-stone-950">{item.name}</p>
                <p className="text-sm text-stone-500">{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
