import { ArrowRight, ShoppingBag } from "lucide-react";
import Button from "../common/Button.jsx";
import { assetPath } from "../../utils/assetPath.js";
import { grabOrderLink } from "../../utils/orderLinks.js";

function Hero() {
  return (
    <section className="relative isolate min-h-[78svh] overflow-hidden bg-stone-950 text-white">
      <img
        alt="Kebab jumbo JagoKebab dengan isian beef, sayuran, dan saus khas"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        fetchPriority="high"
        src={assetPath("images/hero/jagokebab-hero.png")}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-stone-950 via-stone-950/75 to-stone-950/20" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-stone-950 to-transparent" />

      <div className="section-shell flex min-h-[78svh] items-center pb-16 pt-24">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-orange-100 ring-1 ring-white/20 backdrop-blur">
            Isian melimpah, saus khas, order tinggal klik
          </p>
          <h1 className="heading-font text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            JagoKebab Jumbo, Rasa Nendang, Order Tinggal Klik.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-orange-50 sm:text-xl">
            Kebab lokal modern dengan tortilla panggang, isian melimpah, saus
            khas, dan harga yang masih ramah buat lapar dadakan.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={grabOrderLink} rel="noreferrer" target="_blank">
              <ShoppingBag aria-hidden="true" size={19} />
              Order Sekarang
            </Button>
            <Button to="/menu" variant="secondary">
              Lihat Menu
              <ArrowRight aria-hidden="true" size={18} />
            </Button>
          </div>

          <div className="mt-9 flex flex-wrap gap-3 text-sm font-bold text-orange-50">
            <span className="rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/20">
              Mulai Rp10.000
            </span>
            <span className="rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/20">
              Best seller jumbo
            </span>
            <span className="rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/20">
              Ambil sendiri atau delivery
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
