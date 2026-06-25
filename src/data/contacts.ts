export const contacts = {
  name: "Beauty bar Baby",
  city: "Муром",
  address: "Владимирская область, Муром, Советская улица, 75",
  phone: "+7 905 057-75-59",
  workingHours: "ежедневно 09:00-21:00",
  yandexMapsUrl:
    "https://yandex.ru/maps/org/byuti_bar_beybi/130196208780/?ll=42.036619%2C55.574294&z=16",
  telegramUrl: "https://t.me/Baby_beautybar_murom",
  whatsappUrl: "",
  vkUrl: "https://vk.com/baby_beautybar_murom",
};

export const phoneHref = `tel:${contacts.phone.replace(/[^\d+]/g, "")}`;
export const bookingUrl = "/contacts";
