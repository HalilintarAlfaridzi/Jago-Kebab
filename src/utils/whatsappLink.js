const phoneNumber = "6281234567890";

function buildLink(message) {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message.trim())}`;
}

export function createWhatsAppLink(menuName = "Order JagoKebab") {
  return buildLink(`
Halo JagoKebab, saya mau pesan:

Menu: ${menuName}
Jumlah: 1
Catatan:
Nama:
Alamat / Ambil di tempat:
`);
}

export function createPromoWhatsAppLink(promoName) {
  return buildLink(`
Halo JagoKebab, saya mau ambil promo:

Promo: ${promoName}
Jumlah:
Nama:
Catatan:
`);
}

export function createGeneralWhatsAppLink() {
  return buildLink(`
Halo JagoKebab, saya mau tanya menu dan order hari ini.

Nama:
Pesanan:
Ambil di tempat / Alamat:
`);
}
