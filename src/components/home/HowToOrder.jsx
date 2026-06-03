import { CheckCircle2, ClipboardList, MapPin, MessageCircle } from "lucide-react";
import SectionTitle from "../common/SectionTitle.jsx";

const steps = [
  {
    title: "Pilih Menu",
    description: "Cari menu favorit dari katalog atau promo yang tersedia.",
    icon: ClipboardList,
  },
  {
    title: "Klik Order",
    description: "Tombol order otomatis menyiapkan format pesan WhatsApp.",
    icon: CheckCircle2,
  },
  {
    title: "Chat WhatsApp",
    description: "Isi jumlah, catatan pedas, nama, dan alamat atau ambil tempat.",
    icon: MessageCircle,
  },
  {
    title: "Ambil Pesanan",
    description: "Konfirmasi waktu ambil atau tunggu pesanan sampai tujuan.",
    icon: MapPin,
  },
];

function HowToOrder() {
  return (
    <section className="bg-sky-50 py-14 sm:py-20">
      <div className="section-shell">
        <SectionTitle
          description="Alurnya dibuat singkat supaya kamu tidak perlu login, checkout, atau isi form panjang."
          eyebrow="Cara Order"
          title="Dari pilih menu sampai chat cuma beberapa klik"
        />
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <article
                key={step.title}
                className="rounded-lg border border-orange-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-stone-950 text-orange-300">
                    <Icon aria-hidden="true" size={21} />
                  </span>
                  <span className="heading-font text-3xl font-extrabold text-orange-200">
                    {index + 1}
                  </span>
                </div>
                <h3 className="heading-font mt-5 text-lg font-extrabold text-stone-950">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowToOrder;
