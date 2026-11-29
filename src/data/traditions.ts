import type { Tradition } from "./types";
import { f } from "./fact";

export const traditions: Tradition[] = [
  {
    id: "petrykivka",
    title: { uk: "Петриківський розпис", en: "Petrykivka painting", nl: "Petrykivka-schilderkunst" },
    place: "petrykivka",
    text: [
      f(
        "Жінки і чоловіки Петриківки розписують хати, речі й музичні інструменти фантастичними квітами. 5 грудня 2013 року цей розпис увійшов до списку ЮНЕСКО. У селищі його вчать від дитячого садка до коледжу, і громада охоче показує ремесло гостям.",
        "Women and men of Petrykivka paint houses, belongings and musical instruments with fantastic flowers. On 5 December 2013 the painting entered the UNESCO list. The settlement teaches it from kindergarten to college, and the community gladly shows the craft to guests.",
        "Vrouwen en mannen van Petrykivka beschilderen huizen, spullen en muziekinstrumenten met fantastische bloemen. Op 5 december 2013 kwam de schilderkunst op de UNESCO-lijst. De plaats onderwijst haar van de kleuterklas tot het college, en de gemeenschap toont het ambacht graag aan gasten.",
        "unesco",
      ),
      f(
        "Центр народного мистецтва «Петриківка» працює з 1998 року. Музей Федора Панка відкрито в грудні 2013-го в будинку культури.",
        "The Petrykivka Centre of Folk Art has worked since 1998. The Fedir Panko Museum opened in December 2013 in the culture house.",
        "Het Centrum voor volkskunst «Petrykivka» werkt sinds 1998. Het museum van Fedir Panko opende in december 2013 in het cultuurhuis.",
        "museum-panko",
      ),
    ],
  },
  {
    id: "fairs",
    title: { uk: "Ярмарки над Оріллю", en: "Fairs on the Oril", nl: "Jaarmarkten aan de Oril" },
    place: "mohyliv",
    text: [
      f(
        "1886 року в Могилеві, де жили 4 697 осіб, відбувалися два ярмарки на рік. Того самого року в Магдалинівці, тодішньому волосному центрі, також були два ярмарки і святковий базар.",
        "In 1886 Mohyliv, then a village of 4,697 people, held two fairs a year. The same year Magdalynivka, then a volost centre, also had two fairs and a holiday market.",
        "In 1886 had Mohyliv, toen een dorp van 4.697 mensen, twee jaarmarkten per jaar. Hetzelfde jaar had Magdalynivka, toen een volost-centrum, ook twee jaarmarkten en een feestdagmarkt.",
        "esu-mohyliv",
      ),
    ],
  },
  {
    id: "berries",
    title: { uk: "Ягідний фестиваль", en: "The berry festival", nl: "Het bessenfestival" },
    place: "mohyliv",
    text: [
      f(
        "Кооператив «Перший ягідний» з 2017 року збирає в Могилеві малину, полуницю, ожину й лохину. 21 вересня 2019 року в селі пройшов фестиваль ягід, а молодь висадила самшитовий тризуб.",
        "Since 2017 the «Перший ягідний» cooperative has grown raspberries, strawberries, blackberries and blueberries in Mohyliv. A berry festival was held in the village on 21 September 2019, and young people planted a boxwood trident.",
        "Sinds 2017 teelt coöperatie «Перший ягідний» in Mohyliv frambozen, aardbeien, bramen en blauwe bessen. Op 21 september 2019 was er een bessenfestival, en jongeren plantten een buxus-drietand.",
        "exo-berries",
      ),
    ],
  },
  {
    id: "football",
    title: { uk: "«Колос Приорілля»", en: "«Kolos Pryorillia»", nl: "«Kolos Pryorillja»" },
    place: "petrykivka",
    text: [
      f(
        "Міжрайонний футбольний турнір збирав команди Царичанського, Петриківського і Магдалинівського районів. 2016 року «Оріон» із Могилева виграв його втретє, а «Сталь» із Китайгорода — другу групу. Нагороди вручали 12 листопада в Петриківці.",
        "The inter-district football tournament brought together teams from the Tsarychanka, Petrykivka and Magdalynivka districts. In 2016 «Оріон» of Mohyliv won it for the third time, and «Сталь» of Kytaihorod won the second group. The awards were given on 12 November in Petrykivka.",
        "Het interdistrictstoernooi bracht teams uit de districten Tsarytsjanka, Petrykivka en Magdalynivka samen. In 2016 won «Оріон» uit Mohyliv voor de derde keer, en «Сталь» uit Kytajhorod won de tweede groep. De prijzen werden op 12 november in Petrykivka uitgereikt.",
        "exo-kolos",
      ),
    ],
  },
  {
    id: "forest",
    title: { uk: "Шкільне лісництво", en: "The school forestry", nl: "De schoolbosbouw" },
    place: "mohyliv",
    text: [
      f(
        "З 1970 року учні Могилівського ліцею доглядають ліс, розсадник і заказник лікарських рослин. Цю справу почав учитель Олексій Вівташ, а довгі роки вела Тамара Назаренко. 2001 року школа посіла перше місце на всеукраїнському зльоті учнівських лісництв.",
        "Since 1970 pupils of Mohyliv Lyceum have tended a forest, a nursery and a medicinal-plant reserve. Teacher Oleksii Vivtash began the work, and Tamara Nazarenko led it for many years. In 2001 the school took first place at the national rally of school forestries.",
        "Sinds 1970 verzorgen leerlingen van het lyceum van Mohyliv een bos, een kwekerij en een kruidenreservaat. Leraar Oleksij Vivtasj begon het werk, en Tamara Nazarenko leidde het jarenlang. In 2001 werd de school eerste op de landelijke bijeenkomst van schoolbosbouwen.",
        "forestry",
      ),
    ],
  },
  {
    id: "churches",
    title: { uk: "Три храми Китайгорода", en: "The three churches of Kytaihorod", nl: "De drie kerken van Kytajhorod" },
    place: "kytaihorod",
    text: [
      f(
        "За чотири роки, з 1754 по 1757, у Китайгороді постали Успенська церква, Варваринська церква-дзвіниця і Миколаївський храм. Вони стоять одним ансамблем над Оріллю, біля гори Калитва.",
        "In four years, from 1754 to 1757, Kytaihorod raised the Dormition church, the St Barbara church-belfry and the St Nicholas church. They stand as one ensemble above the Oril, by Kalytva Hill.",
        "In vier jaar, van 1754 tot 1757, verrezen in Kytajhorod de Ontslapeniskerk, de Varvara-kerk met klokkentoren en de Nicolaaskerk. Ze staan als één ensemble boven de Oril, bij de heuvel Kalytva.",
        "libr-churches",
      ),
    ],
  },
  {
    id: "line",
    title: { uk: "Українська лінія", en: "The Ukrainian line", nl: "De Oekraïense linie" },
    place: "rudka",
    text: [
      f(
        "Земляні вали XVIII століття й досі читаються в краєвиді: редути біля Могилева, бастіони біля Залелії, Борисоглібська фортеця в Рудці, залишки лінії в урочищі «Лелія» біля Турового й Дубового.",
        "Eighteenth-century earthen ramparts can still be read in the landscape: redoubts by Mohyliv, bastions by Zaleliia, the Borysohlib fortress in Rudka, and remains of the line in the Leliia tract by Turove and Dubove.",
        "Aarden wallen uit de 18e eeuw zijn nog in het landschap te lezen: redoutes bij Mohyliv, bastions bij Zalelija, het fort Borysohlib in Roedka, en resten van de linie in het gebied Lelija bij Toerove en Doebove.",
        "wiki-rudka",
      ),
    ],
  },
];
