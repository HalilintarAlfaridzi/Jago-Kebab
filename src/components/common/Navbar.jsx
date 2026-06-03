import { Menu, MessageCircle, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { createGeneralWhatsAppLink } from "../../utils/whatsappLink.js";
import Button from "./Button.jsx";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "Promo", to: "/promo" },
  { label: "About", to: "/about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

function linkClass({ isActive }) {
  return [
    "rounded-full px-3 py-2 text-sm font-semibold transition",
    isActive ? "bg-orange-100 text-orange-800" : "text-stone-700 hover:bg-stone-100",
  ].join(" ");
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const orderLink = createGeneralWhatsAppLink();

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur">
      <nav className="section-shell flex min-h-16 items-center justify-between gap-4">
        <NavLink
          aria-label="JagoKebab home"
          className="focus-ring flex items-center gap-2 rounded-full"
          to="/"
          onClick={() => setOpen(false)}
        >
          <span className="grid size-10 place-items-center rounded-full bg-stone-950 text-orange-300">
            <ShoppingBag aria-hidden="true" size={20} />
          </span>
          <span className="heading-font text-xl font-extrabold text-stone-950">
            JagoKebab
          </span>
        </NavLink>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} className={linkClass} to={link.to}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <Button
            href={orderLink}
            rel="noreferrer"
            target="_blank"
            variant="primary"
          >
            <MessageCircle aria-hidden="true" size={18} />
            Order Sekarang
          </Button>
        </div>

        <button
          aria-expanded={open}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          className="focus-ring grid size-11 place-items-center rounded-full bg-white text-stone-900 shadow-sm lg:hidden"
          type="button"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-stone-200 bg-white lg:hidden">
          <div className="section-shell grid gap-2 py-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                className={linkClass}
                to={link.to}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            <Button
              className="mt-2"
              href={orderLink}
              rel="noreferrer"
              target="_blank"
              onClick={() => setOpen(false)}
            >
              <MessageCircle aria-hidden="true" size={18} />
              Order Sekarang
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}

export default Navbar;
