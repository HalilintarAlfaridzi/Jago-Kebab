import { CheckCircle2, Flame, Leaf, ShoppingBag } from "lucide-react";
import { useEffect } from "react";
import Button from "../components/common/Button.jsx";
import SectionTitle from "../components/common/SectionTitle.jsx";
import { assetPath } from "../utils/assetPath.js";
import { grabOrderLink } from "../utils/orderLinks.js";
import { setPageTitle } from "../utils/pageTitle.js";

const commitments = [
  {
    title: "Bahan terasa fresh",
    description: "Sayur, saus, dan isian dipilih untuk rasa yang tetap clean.",
    icon: Leaf,
  },
  {
    title: "Rasa berani",
    description: "Saus khas jadi karakter utama tanpa bikin menu susah dipilih.",
    icon: Flame,
  },
  {
    title: "Order simpel",
    description: "Frontend-only, langsung Grab, tidak perlu akun website.",
    icon: CheckCircle2,
  },
];

function About() {
  useEffect(() => {
    setPageTitle("Tentang JagoKebab");
  }, []);

  return (
    <div className="bg-stone-50">
      <section className="section-shell grid gap-9 py-12 sm:py-16 lg:grid-cols-[0.95fr_1fr] lg:items-center">
        <div>
          <p className="mb-3 text-sm font-extrabold uppercase text-orange-700">
            Tentang Brand
          </p>
          <h1 className="heading-font text-4xl font-extrabold leading-tight text-stone-950 sm:text-5xl">
            JagoKebab hadir buat lapar dadakan yang butuh solusi cepat.
          </h1>
          <p className="mt-5 text-lg leading-8 text-stone-700">
            Kami fokus pada kebab lokal yang terasa penuh, mudah dipilih, dan
            gampang dipesan. Tidak ada proses ribet, cukup lihat menu, klik
            order, lalu lanjut ke Grab.
          </p>
          <Button
            className="mt-7"
            href={grabOrderLink}
            rel="noreferrer"
            target="_blank"
          >
            <ShoppingBag aria-hidden="true" size={18} />
            Order via Grab
          </Button>
        </div>
        <img
          alt="Proses menyiapkan kebab JagoKebab"
          className="aspect-[4/3] w-full rounded-lg object-cover shadow-xl shadow-orange-950/10"
          src={assetPath("images/gallery/proses-kebab.png")}
        />
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="section-shell">
          <SectionTitle
            description="JagoKebab dibuat supaya bisnis makanan kecil terlihat serius, jelas, dan lebih dipercaya pelanggan baru."
            eyebrow="Cerita Singkat"
            title="Brand lokal yang dibuat praktis tapi tetap niat"
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
            <p className="text-lg leading-8 text-stone-700">
              JagoKebab dimulai dari ide sederhana: kebab yang mengenyangkan
              seharusnya gampang ditemukan, gampang dibandingkan, dan gampang
              dipesan. Karena itu website ini tidak dibuat sebagai toko online
              penuh, tapi sebagai katalog promosi yang langsung mendorong order
              lewat Grab.
            </p>
            <p className="text-lg leading-8 text-stone-700">
              Dengan menu card, detail menu, promo, foto makanan, review, dan
              informasi lokasi, pelanggan bisa memutuskan lebih cepat tanpa
              harus tanya daftar menu satu per satu.
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell py-14 sm:py-20">
        <div className="grid gap-4 md:grid-cols-3">
          {commitments.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-lg border border-orange-100 bg-white p-6"
              >
                <span className="grid size-11 place-items-center rounded-full bg-stone-950 text-orange-300">
                  <Icon aria-hidden="true" size={21} />
                </span>
                <h2 className="heading-font mt-5 text-xl font-extrabold text-stone-950">
                  {item.title}
                </h2>
                <p className="mt-2 leading-7 text-stone-600">{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default About;
