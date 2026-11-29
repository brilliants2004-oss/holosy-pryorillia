import type { DirectoryItem, DirType } from "./types";

const d = (
  id: string,
  name: string,
  type: DirType,
  place: string,
  address: string,
  phone: string,
  source: string,
  links: { label: string; href: string }[] = [],
): DirectoryItem => ({ id, name, type, place, address, phone, source, links });

export const directory: DirectoryItem[] = [
  d("triumf", "Кафе-ресторан «Тріумф»", "food", "tsarychanka", "вул. Піонерська, 2", "+380 68 396 53 69", "ig-triumf", [
    { label: "Instagram", href: "https://www.instagram.com/cafe_triumf" },
    { label: "triumph.webx.page", href: "https://triumph.webx.page" },
  ]),
  d("malva", "Ресторан «Мальва»", "food", "tsarychanka", "вул. Театральна, 19-А", "+380 50 342 34 31", "maps"),
  d("pizzaday", "Pizza Day", "food", "tsarychanka", "вул. Центральна, 118з", "0 800 33 44 55", "pizzaday", [
    { label: "pizzaday.ua", href: "https://pizzaday.ua/" },
  ]),
  d("leo", "Бістро «LeoPizza»", "food", "tsarychanka", "вул. Театральна, 19", "+380 97 070 02 06", "leo", [
    { label: "Меню", href: "https://bistroleopizza.choiceqr.com" },
  ]),
  d("kraft", "Kraft Sushy", "food", "tsarychanka", "вул. Першотравнева, 3", "+380 97 554 26 56", "fb-kraft", [
    { label: "Facebook", href: "https://facebook.com/103743871650151" },
  ]),
  d("kava", "Кав'ярня KAVA MAN", "food", "tsarychanka", "вул. Театральна, 21", "", "maps"),
  d("wine", "Винарня «Дрюківські вина»", "food", "driukivka", "вул. Приорільська, 7, Могилів", "+380 67 561 36 69", "wine-site", [
    { label: "Сайт", href: "https://driukivskivyna.com/" },
  ]),
  d("atb", "АТБ-Маркет", "shop", "tsarychanka", "вул. Центральна, 118з", "0 800 500 415", "atb", [
    { label: "atbmarket.com", href: "https://www.atbmarket.com/" },
  ]),
  d("mall", "ТЦ «Царичанка»", "shop", "tsarychanka", "вул. Центральна, 118з", "+380 50 756 88 80", "fb-mall", [
    { label: "Facebook", href: "https://facebook.com/106323244845690" },
  ]),
  d("pharmacy", "Аптека «Бажаємо здоров'я»", "shop", "tsarychanka", "вул. Центральна, 109А", "(05690) 3-23-41", "maps"),
  d("medservice", "Аптека «Мед-Сервіс»", "shop", "tsarychanka", "вул. Кірова, 134А", "+380 96 925 15 73", "maps"),
  d("nektar", "Продмаркет «Нектар»", "shop", "mohyliv", "вул. Панікахи, 4", "", "maps"),
  d("kachan", "Магазин «Качан»", "shop", "mohyliv", "вул. Панікахи, 4", "", "maps"),
  d("dvor", "База відпочинку «Орільський двір»", "stay", "mohyliv", "вул. Берегова, 160-а", "+380 97 050 32 31", "oril-dvor", [
    { label: "Сайт", href: "https://ua.orelskiydvor.com/kontakty" },
  ]),
  d("lis", "Готель «Лісовий Берег»", "stay", "mohyliv", "вул. Лагерна, 1А", "+380 97 922 01 22", "lisovyi", [
    { label: "Сайт", href: "http://lisovuy-bereh.com.ua/" },
  ]),
  d("kayak", "Сплав на байдарках", "stay", "mohyliv", "старт за публічною карткою", "+380 67 611 61 81", "kayak", [
    { label: "6116181.com", href: "https://6116181.com" },
  ]),
  d("mlyn", "Готель «Старий Млин»", "stay", "tsarychanka", "вул. Центральна, 105Г", "+380 98 718 23 96", "maps"),
  d("oril-base", "База відпочинку «Оріль»", "stay", "plaveshchyna", "Плавещина", "+380 97 368 63 17", "promisto"),
  d("shynok", "Садиба «Шинок»", "stay", "supyna", "Супина", "+380 98 349 03 05", "promisto"),
  d("mas", "MAS Seeds Україна", "agro", "mohyliv", "вул. Луганська, 50", "", "masseeds", [
    { label: "masseeds.ua", href: "https://www.masseeds.ua/" },
  ]),
  d("berries", "СК «Перший ягідний»", "agro", "mohyliv", "вул. Центральна, 58А", "+38 067 397 38 63", "berries-reg"),
  d("syrota", "ПП «Сирота»", "agro", "mohyliv", "вул. Приорільська, 30", "+38 067 719 45 50", "syrota"),
  d("orion", "ПП «Оріон-Агрос»", "agro", "mohyliv", "вул. Панікахи, 110А", "", "orion"),
  d("monika", "ФГ «МОНІКА»", "agro", "mohyliv", "вул. Староселівська, 51а", "", "monia"),
  d("water", "Завод «Царичанська»", "agro", "tsarychanka", "вул. Царичанська, 147", "(05690) 3-20-81", "water", [
    { label: "tsarychanska.ua", href: "https://tsarychanska.ua/" },
  ]),
  d("kolos", "Агрофірма «Колос»", "agro", "tsarychanka", "вул. Шкільна, 2", "+380 50 363 18 04", "exo-2018"),
  d("svitanok", "Агрофірма «Світанок»", "agro", "mykhailivka", "вул. Вороного, 1", "+380 50 320 56 57", "exo-2018"),
  d("druzhba", "СК «Дружба»", "agro", "mykhailivka", "вул. Вороного, 39", "", "exo-2018"),
  d("viktoriia", "Агрофірма «Вікторія»", "agro", "priadivka", "вул. Центральна, 38", "+380 97 728 05 27", "exo-2018"),
  d("hospodar", "ТОВ «Господар»", "agro", "priadivka", "вул. Центральна, 38", "+380 67 634 32 74", "exo-2018"),
  d("ts-agro", "ТОВ «Царичанське агро»", "agro", "babaikivka", "вул. Свободи, 25", "+380 67 522 03 52", "exo-2018"),
  d("nove", "СФГ «Нове»", "agro", "yurivka", "Юр'ївка", "", "hist-tsarychanka"),
  d("telipko", "ФГ «Теліпко»", "agro", "yurivka", "вул. Широка, 25", "", "hist-tsarychanka"),
  d("hruzh", "ФГ «Гружинскас»", "agro", "yurivka", "вул. Березівська, 8", "", "hist-tsarychanka"),
  d("natsional", "ДП «Націонал плюс»", "agro", "zaleliia", "Залелія", "", "exo-2018"),
  d("vasylenko", "ФГ «Василенко»", "agro", "novopidkriazh", "Новопідкряж", "", "wiki-novopidkriazh"),
  d("council-ts", "Царичанська селищна рада", "org", "tsarychanka", "вул. Залізнична, 10", "(05690) 3-22-53", "passport-tsarychanka", [
    { label: "Сайт", href: "https://tsarichanka-gromada.gov.ua/" },
    { label: "Facebook", href: "https://www.facebook.com/tsarichanka.gromada/" },
    { label: "Telegram", href: "https://t.me/tsarichankagroadasirena" },
  ]),
  d("council-mo", "Могилівська сільська рада", "org", "mohyliv", "вул. Панікахи, 3", "(098) 414-87-56", "contacts-mohyliv", [
    { label: "Сайт", href: "https://mogylivskaotg.gov.ua/" },
    { label: "Facebook", href: "https://www.facebook.com/hromada.mohyliv" },
  ]),
  d("council-li", "Ляшківська сільська рада", "org", "liashkivka", "вул. Центральна, 1", "", "site-liashkivka", [
    { label: "Сайт", href: "https://lsilr.otg.dp.gov.ua" },
    { label: "Facebook", href: "https://www.facebook.com/lyashkivska.gromada" },
  ]),
  d("lyceum", "Могилівський ліцей ім. І. М. Шишканя", "org", "mohyliv", "вул. Костичева, 1А", "(05690) 2-41-16", "aikom", [
    { label: "Сайт", href: "http://mogiliv.klasna.com" },
  ]),
  d("culture-mo", "Могилівський будинок культури", "org", "mohyliv", "вул. Дніпровська, 1", "", "esu-mohyliv"),
  d("museum", "Комплексний музей історії", "org", "tsarychanka", "вул. Театральна, 16г", "(095) 786-71-66", "wiki-tsarychanka"),
  d("library", "Публічна бібліотека", "org", "tsarychanka", "вул. Театральна, 16Г", "(05690) 3-24-95", "passport-tsarychanka"),
  d("hospital", "Царичанська центральна лікарня", "org", "tsarychanka", "вул. Царичанська, 134А", "(05690) 3-21-76", "hospital", [
    { label: "tslik.dp.ua", href: "https://www.tslik.dp.ua/" },
  ]),
  d("pravda", "Газета «Приорільська правда»", "org", "tsarychanka", "вул. 14-ї Гвардійської дивізії, 6", "+380 66 344 42 37", "pravda-reg"),
  d("exo", "Тижневик «ЕХО»", "org", "kobeliaky", "вул. Михайлівська, 51", "(097) 903-92-67", "exo-about", [
    { label: "Сайт", href: "https://exo.in.ua/exo" },
    { label: "Facebook", href: "https://www.facebook.com/exo.in.ua/" },
    { label: "Instagram", href: "https://www.instagram.com/exo.in.ua/" },
  ]),
  d("school-za", "Залеліївська школа І–ІІ ступенів", "org", "zaleliia", "с. Залелія", "", "zaleliia-school", [
    { label: "Освіта.UA", href: "https://osvita.ua/school/school-ukraine/33673/" },
  ]),
  d("lib-za", "Залеліївська сільська бібліотека", "org", "zaleliia", "с. Залелія", "", "zaleliia-library"),
  d("club-za", "Будинок культури Залелії", "org", "zaleliia", "вул. Центральна, 8", "", "liashkivka-places"),
  d("fap-za", "ФАП Залелії", "org", "zaleliia", "вул. Центральна, 9е", "", "liashkivka-places"),
  d("center-pe", "Центр народного мистецтва «Петриківка»", "org", "petrykivka", "смт Петриківка", "", "center-petrykivka", [
    { label: "petrykivka.org", href: "https://petrykivka.org/centers/tsentr-narodnoho-mystectva/" },
  ]),
  d("panko", "Музей Федора Панка", "org", "petrykivka", "будинок культури", "", "museum-panko", [
    { label: "petrykivka.org", href: "https://petrykivka.org/centers/muzei-fedora-panka/" },
  ]),
  d("faith-ts", "Церква «Нове Життя», Дім молитви", "faith", "tsarychanka", "вул. Піонерська, 41а", "", "chve-tsarychanka", [
    { label: "chve.org.ua", href: "https://www.chve.org.ua/20-rokiv-cerkvi-carychanka-23/" },
  ]),
  d("faith-mo", "Церква «Нове Життя» і ветеранський центр", "faith", "mohyliv", "колишня лікарня", "", "chve-mohyliv", [
    { label: "chve.org.ua", href: "https://www.chve.org.ua/dm-veteranskyy-centr-mogyliv-dp-2024/" },
  ]),
  d("seven", "Храм ікони «Семистрільна»", "faith", "mohyliv", "вул. Центральна, 63-В", "", "uoc-seven", [
    { label: "Новина про освячення", href: "https://uoc-news.church/2021/09/28/u-kamyanskij-jeparxiji-v-seli-mogiliv-mitropolit-volodimir-osvyativ-xram/" },
  ]),
  d("voskres", "Свято-Воскресенський храм", "faith", "mohyliv", "вул. Панікахи", "", "esu-mohyliv"),
  d("usp", "Успенська церква", "faith", "kytaihorod", "храмовий комплекс, 1754", "", "libr-churches"),
  d("varvara", "Варваринська церква-дзвіниця", "faith", "kytaihorod", "храмовий комплекс, 1756", "", "libr-churches"),
  d("mykola", "Миколаївський храм", "faith", "kytaihorod", "храмовий комплекс, 1757", "", "wiki-mykolaiv"),
  d("mykola-ma", "Церква святого Миколая", "faith", "magdalynivka", "Магдалинівка", "", "esu-magdalynivka"),
  d("magda", "Церква Марії Магдалини", "faith", "magdalynivka", "Магдалинівка", "", "esu-magdalynivka"),
  d("channel", "Канал «Голоси Приорілля»", "org", "mohyliv", "YouTube", "", "yt-channel", [
    { label: "YouTube", href: "https://www.youtube.com/@golosi.prioryllia" },
  ]),
];
