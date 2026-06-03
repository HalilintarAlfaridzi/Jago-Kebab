import {
  Clock,
  HelpCircle,
  Instagram,
  MapPin,
  Music2,
  ShoppingBag,
} from "lucide-react";
import { useEffect } from "react";
import Button from "../components/common/Button.jsx";
import SectionTitle from "../components/common/SectionTitle.jsx";
import { grabOrderLink } from "../utils/orderLinks.js";
import { setPageTitle } from "../utils/pageTitle.js";

const faqs = [
  {
    question: "Apakah bisa pesan lewat Grab?",
    answer:
      "Bisa. Klik tombol order, nanti kamu diarahkan ke Grab untuk lanjut pesan.",
  },
  {
    question: "Apakah bisa ambil sendiri?",
    answer:
      "Bisa kalau opsi pickup tersedia di Grab outlet kamu.",
  },
  {
    question: "Apakah ada paket hemat?",
    answer:
      "Ada. Cek halaman Promo untuk melihat paket aktif dan langsung order lewat Grab.",
  },
];

function Contact() {
  useEffect(() => {
    setPageTitle("Kontak dan Lokasi");
  }, []);

  return (
    <div className="bg-stone-50">
      <section className="section-shell py-12 sm:py-16">
        <SectionTitle
          description="Semua info penting untuk order, ambil pesanan, cek jam buka, dan cari lokasi."
          eyebrow="Kontak & Lokasi"
          title="Order cepat dan datang ke outlet dengan mudah"
        />
      </section>

      <section className="section-shell grid gap-6 pb-14 sm:pb-20 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="grid gap-4">
          <article className="rounded-lg border border-orange-100 bg-white p-6 shadow-sm">
            <span className="grid size-11 place-items-center rounded-full bg-green-100 text-green-700">
              <ShoppingBag aria-hidden="true" size={22} />
            </span>
            <h2 className="heading-font mt-5 text-2xl font-extrabold text-stone-950">
              Grab
            </h2>
            <p className="mt-2 leading-7 text-stone-600">
              Order menu dan ambil promo langsung lewat Grab.
            </p>
            <Button
              className="mt-5"
              href={grabOrderLink}
              rel="noreferrer"
              target="_blank"
            >
              <ShoppingBag aria-hidden="true" size={18} />
              Order via Grab
            </Button>
          </article>

          <article className="rounded-lg border border-orange-100 bg-white p-6 shadow-sm">
            <div className="grid gap-4">
              <div className="flex gap-3">
                <MapPin className="mt-1 text-orange-700" size={20} />
                <div>
                  <h3 className="font-extrabold text-stone-950">Alamat</h3>
                  <p className="mt-1 text-stone-600">Jl. Kebab Jago No. 18</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="mt-1 text-orange-700" size={20} />
                <div>
                  <h3 className="font-extrabold text-stone-950">Jam buka</h3>
                  <p className="mt-1 text-stone-600">
                    Senin - Minggu, 10.00 - 22.00 WIB
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Instagram className="mt-1 text-orange-700" size={20} />
                <div>
                  <h3 className="font-extrabold text-stone-950">Instagram</h3>
                  <p className="mt-1 text-stone-600">@jagokebab.id</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Music2 className="mt-1 text-orange-700" size={20} />
                <div>
                  <h3 className="font-extrabold text-stone-950">TikTok</h3>
                  <p className="mt-1 text-stone-600">@jagokebab</p>
                </div>
              </div>
            </div>
          </article>
        </div>

        <div className="overflow-hidden rounded-lg border border-orange-100 bg-white shadow-sm">
          <iframe
            className="h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Bandung%20Indonesia&output=embed"
            title="Lokasi JagoKebab"
          />
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="section-shell">
          <SectionTitle
            description="Jawaban cepat untuk pertanyaan yang paling sering muncul sebelum order."
            eyebrow="FAQ"
            title="Yang sering ditanyakan"
          />
          <div className="mt-8 grid gap-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-lg border border-orange-100 bg-orange-50 p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-extrabold text-stone-950">
                  <span className="flex items-center gap-2">
                    <HelpCircle aria-hidden="true" size={19} />
                    {faq.question}
                  </span>
                  <span className="text-orange-700 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-7 text-stone-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
