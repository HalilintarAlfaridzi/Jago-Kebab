import { assetPath } from "../utils/assetPath.js";

export const categories = [
  "Semua",
  "Kebab",
  "Burger",
  "Paket Hemat",
  "Minuman",
  "Extra Topping",
];

export const menus = [
  {
    id: 1,
    slug: "kebab-jumbo-beef",
    name: "Kebab Jumbo Beef",
    category: "Kebab",
    price: 18000,
    image: assetPath("images/menu/kebab-jumbo-beef.png"),
    badge: "Best Seller",
    spicyLevel: "Medium",
    description:
      "Kebab ukuran jumbo dengan beef panggang, sayuran fresh, saus khas JagoKebab, dan tortilla renyah.",
    toppings: ["Beef", "Sayur fresh", "Saus khas", "Mayonnaise"],
    addOns: ["Extra cheese", "Extra beef", "Es teh"],
    cocokUntuk: "Pelanggan yang mau porsi kenyang tanpa banyak mikir.",
    isBestSeller: true,
  },
  {
    id: 2,
    slug: "kebab-chicken-cheese",
    name: "Kebab Chicken Cheese",
    category: "Kebab",
    price: 17000,
    image: assetPath("images/menu/kebab-chicken-cheese.png"),
    badge: "Recommended",
    spicyLevel: "Mild",
    description:
      "Isian ayam panggang, keju lumer, sayuran fresh, mayo, dan saus orange khas yang creamy.",
    toppings: ["Chicken", "Cheese", "Sayur fresh", "Mayo"],
    addOns: ["Extra cheese", "Saus pedas", "Es teh"],
    cocokUntuk: "Kamu yang suka rasa creamy, gurih, dan tetap ringan.",
    isBestSeller: true,
  },
  {
    id: 3,
    slug: "kebab-spicy-lava",
    name: "Kebab Spicy Lava",
    category: "Kebab",
    price: 19000,
    image: assetPath("images/menu/kebab-spicy-lava.png"),
    badge: "Spicy",
    spicyLevel: "Hot",
    description:
      "Kebab beef dengan saus pedas lava, mayo, sayuran segar, dan tortilla panggang yang wangi.",
    toppings: ["Beef", "Saus lava", "Sayur fresh", "Mayonnaise"],
    addOns: ["Extra beef", "Extra saus lava", "Es teh"],
    cocokUntuk: "Pecinta pedas yang cari kebab nendang.",
    isBestSeller: true,
  },
  {
    id: 4,
    slug: "kebab-mini",
    name: "Kebab Mini",
    category: "Kebab",
    price: 10000,
    image: assetPath("images/menu/kebab-jumbo-beef.png"),
    badge: "Hemat",
    spicyLevel: "Mild",
    description:
      "Versi mini yang tetap padat rasa, cocok buat camilan berat atau lapar tipis-tipis.",
    toppings: ["Beef", "Sayur fresh", "Saus khas"],
    addOns: ["Extra cheese", "Es teh"],
    cocokUntuk: "Pelajar, anak kos, atau kamu yang mau ngemil cepat.",
    isBestSeller: false,
  },
  {
    id: 5,
    slug: "burger-kebab",
    name: "Burger Kebab",
    category: "Burger",
    price: 15000,
    image: assetPath("images/menu/burger-kebab.png"),
    badge: "New",
    spicyLevel: "Medium",
    description:
      "Burger bun lembut dengan beef kebab, lettuce, tomat, bawang, keju, dan saus khas.",
    toppings: ["Beef kebab", "Cheese", "Lettuce", "Saus khas"],
    addOns: ["Extra beef", "Extra cheese", "Es teh"],
    cocokUntuk: "Yang pengin rasa kebab dalam format burger.",
    isBestSeller: false,
  },
  {
    id: 6,
    slug: "paket-kebab-es-teh",
    name: "Paket Kebab + Es Teh",
    category: "Paket Hemat",
    price: 22000,
    image: assetPath("images/promo/paket-duo-jago.png"),
    badge: "Paket Hemat",
    spicyLevel: "Custom",
    description:
      "Satu kebab pilihan plus es teh dingin. Praktis buat makan siang, pulang sekolah, atau lembur.",
    toppings: ["Kebab pilihan", "Es teh", "Saus khas"],
    addOns: ["Extra cheese", "Upgrade jumbo"],
    cocokUntuk: "Order cepat yang sudah lengkap makan dan minum.",
    isBestSeller: true,
  },
  {
    id: 7,
    slug: "es-teh-jago",
    name: "Es Teh Jago",
    category: "Minuman",
    price: 5000,
    image: assetPath("images/menu/es-teh.png"),
    badge: "Fresh",
    spicyLevel: "-",
    description:
      "Es teh manis dingin yang pas buat nemenin kebab pedas atau paket hemat.",
    toppings: ["Teh", "Es batu", "Gula"],
    addOns: ["Tambah cup"],
    cocokUntuk: "Pasangan wajib buat menu pedas.",
    isBestSeller: false,
  },
  {
    id: 8,
    slug: "extra-cheese",
    name: "Extra Cheese",
    category: "Extra Topping",
    price: 4000,
    image: assetPath("images/menu/kebab-chicken-cheese.png"),
    badge: "Add-on",
    spicyLevel: "-",
    description:
      "Tambahan keju lumer untuk bikin kebab lebih creamy dan gurih.",
    toppings: ["Cheese"],
    addOns: ["Extra saus", "Extra beef"],
    cocokUntuk: "Kamu yang selalu merasa keju belum cukup.",
    isBestSeller: false,
  },
];

export function getMenuBySlug(slug) {
  return menus.find((menu) => menu.slug === slug);
}

export function getRelatedMenus(currentMenu, limit = 3) {
  if (!currentMenu) return [];

  return menus
    .filter(
      (menu) =>
        menu.slug !== currentMenu.slug && menu.category === currentMenu.category,
    )
    .concat(menus.filter((menu) => menu.slug !== currentMenu.slug))
    .filter(
      (menu, index, allMenus) =>
        allMenus.findIndex((item) => item.slug === menu.slug) === index,
    )
    .slice(0, limit);
}
