import { assetPath } from "../utils/assetPath.js";

export const promos = [
  {
    id: 1,
    title: "Paket Duo Jago",
    description: "2 Kebab Beef + 2 Es Teh",
    price: 40000,
    oldPrice: 46000,
    image: assetPath("images/promo/paket-duo-jago.png"),
    badge: "Hemat",
    terms: "Berlaku setiap hari selama stok bahan tersedia.",
  },
  {
    id: 2,
    title: "Paket Lapar Dadakan",
    description: "1 Kebab Jumbo Beef + 1 Es Teh",
    price: 22000,
    oldPrice: 23000,
    image: assetPath("images/promo/paket-duo-jago.png"),
    badge: "Favorit",
    terms: "Level pedas bisa request lewat catatan order Grab.",
  },
  {
    id: 3,
    title: "Cheese Upgrade",
    description: "Tambah extra cheese untuk menu kebab apa pun",
    price: 3000,
    oldPrice: 4000,
    image: assetPath("images/menu/kebab-chicken-cheese.png"),
    badge: "Add-on",
    terms: "Berlaku khusus pembelian kebab.",
  },
];
