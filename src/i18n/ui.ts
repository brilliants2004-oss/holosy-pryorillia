import { tx, type GroupId, type Lang, type L, type PersonCategory, type DirType, type VillageKind } from "../data/types";

export const ui = {
  siteName: tx("Голоси Приорілля", "Voices of Pryorillia", "Stemmen van Pryorillia"),
  tagline: tx(
    "Села над Оріллю: історія, люди, традиції й живий довідник.",
    "Villages on the Oril: history, people, traditions and a living directory.",
    "Dorpen aan de Oril: geschiedenis, mensen, tradities en een levende gids.",
  ),
  hero: tx(
    "Відкритий сайт про Царичанку, Могилів, Петриківку і села колишніх Царичанського та Петриківського країв, а також про Кобеляки й Красне на Полтавщині. Українською, англійською і нідерландською. Кожен факт має джерело.",
    "An open site about Tsarychanka, Mohyliv, Petrykivka and the villages of the former Tsarychanka and Petrykivka lands, plus Kobeliaky and Krasne in Poltava oblast. In Ukrainian, English and Dutch. Every fact has a source.",
    "Een open site over Tsarytsjanka, Mohyliv, Petrykivka en de dorpen van de voormalige streken Tsarytsjanka en Petrykivka, plus Kobeljaky en Krasne in oblast Poltava. In het Oekraïens, Engels en Nederlands. Elk feit heeft een bron.",
  ),
  choose: tx("Оберіть село", "Choose a village", "Kies een dorp"),
  chooseLead: tx(
    "Сторінки згруповані за громадами, щоб не сплутати однойменні місця. Кутки Могилева позначені окремо: це не самостійні села.",
    "Pages are grouped by community, so places that share a name stay distinct. Quarters of Mohyliv are marked separately: they are not villages of their own.",
    "Pagina's zijn gegroepeerd per gemeente, zodat plaatsen met dezelfde naam uit elkaar blijven. Wijken van Mohyliv staan apart: het zijn geen zelfstandige dorpen.",
  ),
  searchVillages: tx("Пошук села", "Search villages", "Zoek een dorp"),
  searchPh: tx("назва села…", "village name…", "naam van het dorp…"),
  allGroups: tx("Усі громади", "All communities", "Alle gemeenten"),
  noVillage: tx("Такого села в списку немає.", "No village matches that.", "Geen dorp met die naam."),
  read: tx("Читати", "Read", "Lezen"),
  villages: tx("Села", "Villages", "Dorpen"),
  map: tx("Карта", "Map", "Kaart"),
  mapLead: tx(
    "Усі точки з відкритого списку: села, крамниці, господарства, школи, храми, пам’ятки. Назви подані так, як у джерелі. Карта — OpenStreetMap, без ключа.",
    "Every point from the open list: villages, shops, farms, schools, churches and landmarks. Names are kept as in the source. The map is OpenStreetMap, with no API key.",
    "Alle punten uit de open lijst: dorpen, winkels, bedrijven, scholen, kerken en bezienswaardigheden. Namen blijven zoals in de bron. De kaart is OpenStreetMap, zonder API-sleutel.",
  ),
  inVillage: tx("Що є в селі", "In this village", "In dit dorp"),
  inVillageEmpty: tx(
    "У цьому списку для цього місця немає окремих точок.",
    "This list has no separate points for this place.",
    "Deze lijst heeft geen aparte punten voor deze plaats.",
  ),
  onMap: tx("на карті", "on the map", "op de kaart"),
  googleMaps: tx("Google Maps", "Google Maps", "Google Maps"),
  openStreetMap: tx("OpenStreetMap", "OpenStreetMap", "OpenStreetMap"),
  layers: tx("Шари", "Layers", "Lagen"),
  villagePage: tx("Сторінка села", "Village page", "Dorp-pagina"),
  allOnMap: tx("Усі точки на карті", "All points on the map", "Alle punten op de kaart"),
  ourOffice: tx("Наш офіс", "Our office", "Ons kantoor"),
  officeName: tx("Офіс «Голоси Приорілля»", "Voices of Prioryllia office", "Kantoor Stemmen van Pryorillia"),
  officeAddress: tx(
    "вулиця Панікахи, 3, с. Могилів, Дніпропетровська обл.",
    "3 Panikakhy Street, Mohyliv, Dnipropetrovsk oblast",
    "Panikachastraat 3, Mohyliv, oblast Dnipropetrovsk",
  ),
  officeBlurb: tx(
    "Тут збираємо голоси, історії та фото Приорілля.",
    "Here we gather the voices, stories and photos of Pryorillia.",
    "Hier verzamelen we de stemmen, verhalen en foto's van Pryorillia.",
  ),
  openOnMap: tx("Відкрити на карті", "Open on the map", "Open op de kaart"),
  googleMap: tx("Google Карта", "Google Map", "Google-kaart"),
  officeLayer: tx("Офіс", "Office", "Kantoor"),
  people: tx("Люди", "People", "Mensen"),
  traditions: tx("Традиції", "Traditions", "Tradities"),
  directory: tx("Довідник", "Directory", "Gids"),
  sources: tx("Джерела", "Sources", "Bronnen"),
  transparency: tx("Прозорість", "Transparency", "Openheid"),
  about: tx("Про сайт", "About", "Over"),
  home: tx("Головна", "Home", "Home"),
  video: tx("Відео", "Video", "Video"),
  videoEmpty: tx(
    "Окремого плейлиста цього місця на каналі ще немає. Коли він з’явиться, посилання буде в цьому розділі.",
    "This place does not have its own playlist on the channel yet. When it does, the link will appear in this section.",
    "Deze plaats heeft nog geen eigen afspeellijst op het kanaal. Zodra die er is, staat de link in deze rubriek.",
  ),
  videoMore: tx(
    "Нові сюжети збиратимуться в плейлист каналу. Поки що тут лише вже опубліковані ролики.",
    "New films will be gathered in a channel playlist. For now, only films that are already public are listed.",
    "Nieuwe films komen in een afspeellijst van het kanaal. Voorlopig staan hier alleen films die al openbaar zijn.",
  ),
  watchChannel: tx("Канал «Голоси Приорілля»", "Channel «Голоси Приорілля»", "Kanaal «Голоси Приорілля»"),
  also: tx("Поруч у цій громаді", "Also in this community", "Ook in deze gemeente"),
  allVillages: tx("Усі села", "All villages", "Alle dorpen"),
  source: tx("джерело", "source", "bron"),
  factsNote: tx(
    "Телефони й години краще перевірити перед візитом. Довідник неповний і містить лише публічні контакти закладів.",
    "Check phones and hours before a visit. The directory is incomplete and lists only public contacts of organisations.",
    "Controleer telefoon en openingstijden vooraf. De gids is onvolledig en vermeldt alleen openbare contacten van organisaties.",
  ),
  dirSearch: tx("Пошук у довіднику", "Search the directory", "Zoeken in de gids"),
  dirPh: tx("назва, вулиця, село…", "name, street, village…", "naam, straat, dorp…"),
  place: tx("Населений пункт", "Place", "Plaats"),
  type: tx("Тип", "Type", "Type"),
  all: tx("Усе", "All", "Alles"),
  allPlaces: tx("Усі місця", "All places", "Alle plaatsen"),
  phone: tx("Телефон", "Phone", "Telefoon"),
  address: tx("Адреса", "Address", "Adres"),
  links: tx("Посилання", "Links", "Links"),
  shown: tx("Показано", "Showing", "Getoond"),
  nothing: tx("Нічого не знайдено.", "Nothing matches.", "Niets gevonden."),
  peopleLead: tx(
    "Люди, чий зв’язок із краєм підтверджено відкритими джерелами: письменники, науковці, майстри, вчителі, господарі.",
    "People whose link to the region is confirmed in open sources: writers, scholars, makers, teachers and farmers.",
    "Mensen van wie de band met de streek in open bronnen staat: schrijvers, geleerden, makers, leraren en boeren.",
  ),
  traditionsLead: tx(
    "Те, чим край живе з покоління в покоління: розпис, храми, ярмарки, шкільний ліс і футбол над Оріллю.",
    "What the region keeps from one generation to the next: painting, churches, fairs, a school forest and football on the Oril.",
    "Wat de streek van generatie op generatie bewaart: schilderkunst, kerken, jaarmarkten, een schoolbos en voetbal aan de Oril.",
  ),
  aboutLead: tx(
    "Неофіційний відкритий сайт каналу. Без реєстрації. Ми раді уточненням, якщо вони спираються на публічне джерело.",
    "An unofficial open site of the channel. No registration. Corrections are welcome when they rest on a public source.",
    "Een niet-officiële open site van het kanaal. Geen registratie. Verbeteringen zijn welkom als ze op een openbare bron steunen.",
  ),
  contact: tx("Контакт", "Contact", "Contact"),
  backTop: tx("Нагору", "Back to top", "Naar boven"),
  langLabel: tx("Мова", "Language", "Taal"),
  notFound: tx("Такої сторінки немає.", "This page does not exist.", "Deze pagina bestaat niet."),
  notFoundLead: tx("Поверніться до списку сіл.", "Return to the village list.", "Ga terug naar de lijst met dorpen."),
  quarterNote: tx("Куток, не окреме село", "A quarter, not a separate village", "Een wijk, geen apart dorp"),
  related: tx("Дивіться також", "See also", "Zie ook"),
};

export const groupLabel: Record<GroupId, L> = {
  mohyliv: tx("Могилівська громада", "Mohyliv community", "Gemeente Mohyliv"),
  tsarychanka: tx("Царичанська громада", "Tsarychanka community", "Gemeente Tsarytsjanka"),
  kytaihorod: tx("Китайгородська громада", "Kytaihorod community", "Gemeente Kytajhorod"),
  liashkivka: tx("Ляшківська громада", "Liashkivka community", "Gemeente Ljasjkivka"),
  petrykivka: tx("Петриківка", "Petrykivka", "Petrykivka"),
  magdalynivka: tx("Магдалинівка", "Magdalynivka", "Magdalynivka"),
  poltava: tx("Полтавщина", "Poltava oblast", "Oblast Poltava"),
};

export const groupOrder: GroupId[] = [
  "mohyliv",
  "tsarychanka",
  "kytaihorod",
  "liashkivka",
  "petrykivka",
  "magdalynivka",
  "poltava",
];

export const kindLabel: Record<VillageKind, L> = {
  village: tx("село", "village", "dorp"),
  settlement: tx("селище", "settlement", "nederzetting"),
  town: tx("місто", "town", "stad"),
  quarter: tx("куток", "quarter", "wijk"),
};

export const categoryLabel: Record<PersonCategory, L> = {
  culture: tx("Культура", "Culture", "Cultuur"),
  science: tx("Наука", "Science", "Wetenschap"),
  heroes: tx("Пам'ять", "Memory", "Herinnering"),
  community: tx("Школа і громада", "School and community", "School en gemeenschap"),
  makers: tx("Господарі", "Makers and farmers", "Makers en boeren"),
};

export const dirLabel: Record<DirType, L> = {
  food: tx("Кафе і їжа", "Food", "Eten"),
  shop: tx("Крамниці", "Shops", "Winkels"),
  stay: tx("Відпочинок", "Stays", "Verblijf"),
  agro: tx("Господарства", "Farms", "Bedrijven"),
  org: tx("Громада і культура", "Community", "Gemeente"),
  faith: tx("Храми", "Churches", "Kerken"),
};

export function pick(value: L, lang: Lang): string {
  return value[lang];
}
