import { Clock, Flame, HandCoins, Salad, Sparkles } from "lucide-react";
import SectionTitle from "../common/SectionTitle.jsx";

const reasons = [
  {
    title: "Isian melimpah",
    description: "Porsi padat dengan daging, sayur fresh, dan saus yang terasa.",
    icon: Salad,
    tone: "text-green-700 bg-green-100",
  },
  {
    title: "Saus khas",
    description: "Rasa creamy, gurih, dan pedas yang bisa kamu request.",
    icon: Sparkles,
    tone: "text-orange-700 bg-orange-100",
  },
  {
    title: "Harga ramah",
    description: "Pilihan menu mulai dari camilan hemat sampai porsi jumbo.",
    icon: HandCoins,
    tone: "text-amber-800 bg-amber-100",
  },
  {
    title: "Order cepat",
    description: "Klik tombol, chat WhatsApp, lalu tinggal konfirmasi pesanan.",
    icon: Clock,
    tone: "text-sky-800 bg-sky-100",
  },
  {
    title: "Pedas bisa custom",
    description: "Mild, medium, sampai hot buat kamu yang suka tantangan.",
    icon: Flame,
    tone: "text-red-700 bg-red-100",
  },
];

function WhyChooseUs() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="section-shell">
        <SectionTitle
          align="center"
          description="JagoKebab dibuat buat kamu yang butuh makanan cepat, enak, dan tetap berasa serius kualitasnya."
          eyebrow="Kenapa JagoKebab"
          title="Bukan cuma kebab lewat doang"
        />
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <article
                key={reason.title}
                className="rounded-lg border border-orange-100 bg-orange-50 p-5"
              >
                <span className={`grid size-11 place-items-center rounded-full ${reason.tone}`}>
                  <Icon aria-hidden="true" size={21} />
                </span>
                <h3 className="heading-font mt-5 text-lg font-extrabold text-stone-950">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {reason.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
