import { tx, type Village } from "../types";
import { f, sec, link } from "../fact";

const ch = "https://www.youtube.com/@golosi.prioryllia";

export const townVillages: Village[] = [
  {
    slug: "kytaihorod",
    name: tx("Китайгород", "Kytaihorod", "Kytajhorod"),
    kind: "village",
    group: "kytaihorod",
    lead: tx(
      "Центр Китайгородської громади біля підніжжя гори Калитва. Три муровані храми XVIII століття і вал над Оріллю.",
      "Centre of the Kytaihorod community at the foot of Kalytva Hill. Three 18th-century stone churches and a rampart above the Oril.",
      "Centrum van de gemeente Kytajhorod aan de voet van de heuvel Kalytva. Drie stenen kerken uit de 18e eeuw en een wal boven de Oril.",
    ),
    chips: [
      tx("2 384 мешканці", "2,384 residents", "2.384 inwoners"),
      tx("перша згадка 1667", "first mentioned 1667", "eerste vermelding 1667"),
      tx("три храми за чотири роки", "three churches in four years", "drie kerken in vier jaar"),
    ],
    sections: [
      sec("history", "Історія", "History", "Geschiedenis", [
        f(
          "Перша письмова згадка — 1667 рік. За переказом, укріплене містечко на кручі Орелі звалося Китай-городом від червоного полотнища «китайки», яке здіймали над валом. У XVIII столітті село входило до Протовчанської паланки.",
          "The first written mention is 1667. Tradition says the fortified town on the Oril bluff was called Kytai-horod after the red 'kytaika' cloth raised above the rampart. In the 18th century the village belonged to the Protovchanska palanka.",
          "De eerste schriftelijke vermelding is 1667. Volgens de overlevering heette het versterkte stadje op de steilrand van de Oril Kytai-horod naar de rode doek 'kytaika' die boven de wal werd gehesen. In de 18e eeuw hoorde het dorp bij de Protovtsjanska-palanka.",
          "wiki-kytaihorod",
        ),
        f(
          "Українська Вікіпедія подає населення 2 384 особи. 13 липня 2017 року утворено Китайгородську громаду, до якої увійшла і Рудка. З 2020 року село в Дніпровському районі.",
          "Ukrainian Wikipedia lists 2,384 residents. The Kytaihorod community was formed on 13 July 2017 and includes Rudka. Since 2020 the village has been in Dnipro district.",
          "De Oekraïense Wikipedia vermeldt 2.384 inwoners. De gemeente Kytajhorod ontstond op 13 juli 2017 en omvat ook Roedka. Sinds 2020 ligt het dorp in het district Dnipro.",
          "wiki-kytaihorod",
        ),
      ]),
      sec("churches", "Три храми", "Three churches", "Drie kerken", [
        f(
          "На одній площі стоять три муровані храми: Успенська церква (1754), Варваринська церква-дзвіниця (1756) і Миколаївська церква (1757). Їх збудували за ініціативою і коштом китайгородського сотника Павла Єфремовича Семенова. Цеглу козаки везли з верховіть Дніпра на човнах.",
          "Three stone churches share one square: the Dormition church (1754), the St Barbara church-belfry (1756) and the St Nicholas church (1757). They were built on the initiative and at the cost of the Kytaihorod sotnyk Pavlo Yefremovych Semenov. Cossacks brought the brick from the upper Dnipro by boat.",
          "Op één plein staan drie stenen kerken: de Ontslapeniskerk (1754), de Varvara-kerk met klokkentoren (1756) en de Nicolaaskerk (1757). Ze zijn gebouwd op initiatief en op kosten van sotnik Pavlo Jefremovytsj Semenov. Kozakken brachten de baksteen per boot van de boven-Dnipro.",
          "libr-churches",
        ),
        f(
          "Миколаївський храм — однобанева тетраконхова споруда. У барабані, на склепіннях і стінах збереглися розписи, крізь які подекуди проступає живопис XVIII століття.",
          "The St Nicholas church is a single-domed tetraconch. Paintings survive in the drum, on the vaults and on the walls, and in places an earlier 18th-century layer shows through.",
          "De Nicolaaskerk is een eenkoepelige tetraconch. In de tamboer, op de gewelven en op de muren zijn schilderingen bewaard, en hier en daar schemert een oudere laag uit de 18e eeuw door.",
          "wiki-mykolaiv",
        ),
      ]),
      sec("kalytva", "Гора Калитва", "Kalytva Hill", "De heuvel Kalytva", [
        f(
          "Калитва — пагорб на правому березі Орелі, навпроти Могилева, у межах Китайгорода. Висота 145 м над рівнем моря і 81 м над околицями, довжина до 5 км. З 14 жовтня 1982 року це заповідне урочище.",
          "Kalytva is a hill on the right bank of the Oril, across from Mohyliv, within Kytaihorod. It rises 145 m above sea level and 81 m above the surroundings, and runs for up to 5 km. It has been a protected tract since 14 October 1982.",
          "Kalytva is een heuvel op de rechteroever van de Oril, tegenover Mohyliv, binnen Kytajhorod. Hij is 145 m boven zeeniveau en 81 m boven de omgeving, en tot 5 km lang. Sinds 14 oktober 1982 is het een beschermd natuurgebied.",
          "wiki-kalytva",
        ),
        f(
          "Пагорб виштовхнув льодовик. У ньому трапляються брили граніту й базальту. Біля Орелі знайшли череп мамонта, який тепер у музеї Яворницького. З 1934 по 1967 рік схили засадив лісом Панас Трохимович Бутенко; біля підніжжя йому стоїть вдячний камінь. На горі є курган Майдан і джерело з каплицею.",
          "The ice sheet pushed the hill up. It holds granite and basalt boulders. A mammoth skull found by the Oril is now in the Yavornytsky Museum. From 1934 to 1967 Panas Trokhymovych Butenko planted the slopes with forest, and a grateful stone stands at the foot. On the hill are the Maidan mound and a spring with a chapel.",
          "Het ijs duwde de heuvel omhoog. Er liggen blokken graniet en basalt. Een mammoetschedel die bij de Oril is gevonden, staat nu in het Javornytsky-museum. Van 1934 tot 1967 beplantte Panas Trochymovytsj Boetenko de hellingen met bos; aan de voet staat een gedenksteen. Op de heuvel liggen de grafheuvel Majdan en een bron met een kapel.",
          "libr-kalytva",
        ),
      ]),
      sec("people", "Люди", "People", "Mensen", [
        f(
          "У Китайгороді 18 серпня 1922 року народився живописець Василь Іванович Макатуха (1922–2006), член Спілки художників з 1959 року. Він закінчив Дніпропетровське художнє училище і Київський художній інститут, писав пейзажі, натюрморти й портрети.",
          "Painter Vasyl Ivanovych Makatukha (1922–2006) was born in Kytaihorod on 18 August 1922 and joined the Artists' Union in 1959. He graduated from the Dnipropetrovsk art school and the Kyiv Art Institute and painted landscapes, still lifes and portraits.",
          "Schilder Vasyl Ivanovytsj Makatoecha (1922–2006) werd op 18 augustus 1922 in Kytajhorod geboren en werd in 1959 lid van de Kunstenaarsbond. Hij studeerde aan de kunstschool van Dnipropetrovsk en het Kunstinstituut van Kyiv en schilderde landschappen, stillevens en portretten.",
          "esu-makatukha",
        ),
        f(
          "Футбольна команда «Сталь» (Китайгород) виграла другу групу турніру «Колос Приорілля» 2016 року.",
          "The football team «Сталь» of Kytaihorod won group II of the 2016 «Kolos Pryorillia» tournament.",
          "Voetbalteam «Сталь» uit Kytajhorod won groep II van het toernooi «Kolos Pryorillja» in 2016.",
          "exo-kolos",
        ),
      ]),
    ],
    videos: [],
    links: [
      link("Храми в нарисі бібліотеки", "The churches in a library essay", "De kerken in een bibliotheekessay", "https://www.dnipro.libr.dp.ua/Kytaygorod_charch"),
      link("Маршрут на Калитву", "A walk up Kalytva", "Een wandeling op Kalytva", "https://www.tropa.dp.ua/extreme/weekend/kalitva.html"),
      link("Сторінка Рудки", "Rudka page", "Pagina Roedka", "/villages/rudka/"),
      link("Канал", "The channel", "Het kanaal", ch),
    ],
  },
  {
    slug: "rudka",
    name: tx("Рудка", "Rudka", "Roedka"),
    kind: "village",
    group: "kytaihorod",
    lead: tx(
      "Село Китайгородської громади, засноване 1730 року. Тягнеться на 5 км уздовж давнього русла Орелі. 818 мешканців (2001).",
      "A village of the Kytaihorod community, founded in 1730. It stretches 5 km along an old bed of the Oril. 818 residents (2001).",
      "Een dorp van de gemeente Kytajhorod, gesticht in 1730. Het strekt zich 5 km uit langs een oude bedding van de Oril. 818 inwoners (2001).",
    ),
    chips: [
      tx("засноване 1730", "founded 1730", "gesticht 1730"),
      tx("818 мешканців (2001)", "818 residents (2001)", "818 inwoners (2001)"),
      tx("Борисоглібська фортеця", "Borysohlib fortress", "Fort Borysohlib"),
    ],
    sections: [
      sec("history", "Як постало село", "How the village began", "Hoe het dorp ontstond", [
        f(
          "Рудка заснована 1730 року: козацькому отаману Івану Руді виділили землі на болотах — з садами, рибою і дичиною. Назва може походити і від прізвища отамана, і від слова «рудка» — болото.",
          "Rudka was founded in 1730, when Cossack ataman Ivan Ruda received land on the marshes, rich in orchards, fish and game. The name may come from the ataman's surname or from 'rudka', a word for a marsh.",
          "Roedka is in 1730 gesticht, toen kozakkenataman Ivan Roeda grond op de moerassen kreeg, rijk aan boomgaarden, vis en wild. De naam kan van de achternaam van de ataman komen of van 'roedka', een woord voor moeras.",
          "wiki-rudka",
        ),
        f(
          "Село витягнулося на п'ять кілометрів уздовж болота, яке колись було одним із русел, якими Оріль ішла до Дніпра. Воно примикає до Китайгорода. За переписом 2001 року тут було 818 осіб. До 2017 року Рудка була центром власної сільської ради.",
          "The village stretches five kilometres along a marsh that was once a channel by which the Oril reached the Dnipro. It adjoins Kytaihorod. The 2001 census counted 818 people. Until 2017 Rudka was the seat of its own village council.",
          "Het dorp strekt zich vijf kilometer uit langs een moeras dat ooit een bedding was waardoor de Oril de Dnipro bereikte. Het grenst aan Kytajhorod. De volkstelling van 2001 telde 818 mensen. Tot 2017 was Roedka het centrum van een eigen dorpsraad.",
          "wiki-rudka",
        ),
      ]),
      sec("sights", "Вали, кургани, Шевченко", "Ramparts, mounds, Shevchenko", "Wallen, grafheuvels, Sjevtsjenko", [
        f(
          "На землях села збереглися половецько-козацькі кургани і залишки Борисоглібської фортеці Української укріпленої лінії 1730-х років. У центрі стоїть пам'ятник Тарасові Шевченку.",
          "Polovtsian and Cossack mounds and the remains of the Borysohlib fortress of the Ukrainian fortified line of the 1730s survive on the village lands. A monument to Taras Shevchenko stands in the centre.",
          "Op de dorpsgronden liggen Polovtsische en kozakkengrafheuvels en resten van het fort Borysohlib van de Oekraïense linie uit de jaren 1730. In het centrum staat een monument voor Taras Sjevtsjenko.",
          "wiki-rudka",
        ),
      ]),
    ],
    videos: [],
    links: [
      link("Сторінка Китайгорода", "Kytaihorod page", "Pagina Kytajhorod", "/villages/kytaihorod/"),
      link("Канал", "The channel", "Het kanaal", ch),
    ],
  },
  {
    slug: "petrykivka",
    name: tx("Петриківка", "Petrykivka", "Petrykivka"),
    kind: "settlement",
    group: "petrykivka",
    lead: tx(
      "Селище на Чаплинці, яка за 6 км впадає в Оріль. Звідси пішов петриківський розпис, з 2013 року в списку ЮНЕСКО.",
      "A settlement on the Chaplynka, which joins the Oril 6 km downstream. Petrykivka painting began here and has been on the UNESCO list since 2013.",
      "Een nederzetting aan de Tsjaplynka, die 6 km verder in de Oril uitmondt. Hier ontstond de Petrykivka-schilderkunst, sinds 2013 op de UNESCO-lijst.",
    ),
    chips: [
      tx("4 913 мешканців (2001)", "4,913 residents (2001)", "4.913 inwoners (2001)"),
      tx("ЮНЕСКО, 5 грудня 2013", "UNESCO, 5 December 2013", "UNESCO, 5 december 2013"),
      tx("центр з 1998 року", "centre since 1998", "centrum sinds 1998"),
    ],
    sections: [
      sec("place", "Над Чаплинкою", "On the Chaplynka", "Aan de Tsjaplynka", [
        f(
          "Петриківка лежить на річці Чаплинці, притоці Орелі. За переписом 2001 року тут було 4 913 осіб. З 2017 року селище — центр Петриківської громади. За переказом, його заснував запорозький козак Петрик. За Нової Січі воно входило до Протовчанської паланки, тієї самої, що й Могилів.",
          "Petrykivka lies on the Chaplynka, a tributary of the Oril. The 2001 census counted 4,913 people. Since 2017 the settlement has been the centre of the Petrykivka community. Tradition says the Zaporozhian Cossack Petryk founded it. Under the New Sich it belonged to the Protovchanska palanka, the same one as Mohyliv.",
          "Petrykivka ligt aan de Tsjaplynka, een zijrivier van de Oril. De volkstelling van 2001 telde 4.913 mensen. Sinds 2017 is de nederzetting het centrum van de gemeente Petrykivka. Volgens de overlevering stichtte de Zaporozjse kozak Petryk haar. Onder de Nieuwe Sitsj hoorde zij bij de Protovtsjanska-palanka, net als Mohyliv.",
          "wiki-petrykivka",
        ),
      ]),
      sec("art", "Розпис", "The painting", "De schilderkunst", [
        f(
          "5 грудня 2013 року петриківський розпис внесено до Репрезентативного списку нематеріальної культурної спадщини людства ЮНЕСКО. Це декоративний розпис фантастичними квітами й іншими природними мотивами. Півень у ньому означає вогонь і духовне пробудження, птахи — світло, злагоду і щастя. У школах селища розпис викладають від садка до коледжу.",
          "On 5 December 2013 Petrykivka decorative painting was inscribed on UNESCO's Representative List of the Intangible Cultural Heritage of Humanity. It is ornamental painting of fantastic flowers and other natural motifs. The rooster stands for fire and spiritual awakening, birds for light, harmony and happiness. Schools in the settlement teach it from kindergarten to college.",
          "Op 5 december 2013 werd de decoratieve schilderkunst van Petrykivka opgenomen op de Representatieve Lijst van het immaterieel cultureel erfgoed van de mensheid van UNESCO. Het is een schilderkunst van fantastische bloemen en andere natuurmotieven. De haan staat voor vuur en geestelijk ontwaken, vogels voor licht, harmonie en geluk. Scholen in de plaats onderwijzen haar van de kleuterklas tot het college.",
          "unesco",
        ),
        f(
          "Розпис зародився в середині XIX століття. До Національного переліку елементів нематеріальної культурної спадщини України його внесено 2012 року. Після війни осередок відродив Федір Панко: 1958 року відкрито цех підлакового розпису, згодом фабрику «Дружба», і дитячу художню школу.",
          "The painting arose in the mid-19th century. It entered Ukraine's National Register of Intangible Cultural Heritage in 2012. After the war Fedir Panko revived the centre: in 1958 a lacquer-painting workshop opened, later the Druzhba factory, and a children's art school.",
          "De schilderkunst ontstond in het midden van de 19e eeuw. In 2012 kwam zij op de Nationale lijst van immaterieel cultureel erfgoed van Oekraïne. Na de oorlog deed Fedir Panko het centrum herleven: in 1958 opende een werkplaats voor lakschildering, later de fabriek Druzhba, en een kinder-kunstschool.",
          "vue-petrykivka",
        ),
        f(
          "Творче об'єднання «Петриківка» постало 1991 року. Центр народного мистецтва «Петриківка» працює з 1998 року як спадкоємець експериментального цеху. Його очолив Андрій Пікуш. Центр готував номінацію до ЮНЕСКО і досі вчить майстрів та гостей.",
          "The «Петриківка» creative association was formed in 1991. The Petrykivka Centre of Folk Art has worked since 1998 as the heir of the experimental workshop. Andrii Pikush became its head. The centre prepared the UNESCO nomination and still teaches makers and guests.",
          "De creatieve vereniging «Петриківка» ontstond in 1991. Het Centrum voor volkskunst «Petrykivka» werkt sinds 1998 als opvolger van de experimentele werkplaats. Andrij Pikoesj werd de leider. Het centrum bereidde de UNESCO-nominatie voor en onderwijst nog altijd makers en gasten.",
          "center-petrykivka",
        ),
        f(
          "Музей Федора Панка відкрито в грудні 2013 року в будинку культури. У збірці — роботи родини майстра, зокрема серія «Легенда про петриківську вишню» і портрет Петра Калнишевського, а також роботи його доньки Валентини Панко.",
          "The Fedir Panko Museum opened in December 2013 in the culture house. The collection holds works owned by the artist's family, including the series 'The legend of the Petrykivka cherry' and a portrait of Petro Kalnyshevskyi, and works by his daughter Valentyna Panko.",
          "Het museum van Fedir Panko opende in december 2013 in het cultuurhuis. De collectie bevat werk van de familie van de meester, onder meer de reeks 'De legende van de Petrykivka-kers' en een portret van Petro Kalnysjevsky, en werk van zijn dochter Valentyna Panko.",
          "museum-panko",
        ),
      ]),
      sec("link", "Зв'язок із Приоріллям", "A link with the Oril valley", "Een band met het Orilgebied", [
        f(
          "12 листопада 2016 року в Петриківці нагороджували команди турніру «Колос Приорілля». «Оріон» із Могилева став переможцем утретє.",
          "On 12 November 2016 the «Kolos Pryorillia» awards were held in Petrykivka. «Оріон» of Mohyliv won for the third time.",
          "Op 12 november 2016 was de prijsuitreiking van «Kolos Pryorillja» in Petrykivka. «Оріон» uit Mohyliv won voor de derde keer.",
          "exo-kolos",
        ),
      ]),
    ],
    videos: [],
    links: [
      link("Сторінка ЮНЕСКО", "UNESCO page", "UNESCO-pagina", "https://ich.unesco.org/en/RL/petrykivka-decorative-painting-as-a-phenomenon-of-the-ukrainian-ornamental-folk-art-00893"),
      link("Центр «Петриківка»", "The Petrykivka Centre", "Centrum «Petrykivka»", "https://petrykivka.org/centers/tsentr-narodnoho-mystectva/"),
      link("Музей Федора Панка", "Fedir Panko Museum", "Museum Fedir Panko", "https://petrykivka.org/centers/muzei-fedora-panka/"),
      link("Канал", "The channel", "Het kanaal", ch),
    ],
  },
  {
    slug: "magdalynivka",
    name: tx("Магдалинівка", "Magdalynivka", "Magdalynivka"),
    kind: "settlement",
    group: "magdalynivka",
    lead: tx(
      "Селище на річці Чаплинці, притоці Орелі. Центр Магдалинівської громади Самарівського району. Засноване 1778 року.",
      "A settlement on the Chaplynka, a tributary of the Oril. Centre of the Magdalynivka community in Samarivskyi district. Founded in 1778.",
      "Een nederzetting aan de Tsjaplynka, een zijrivier van de Oril. Centrum van de gemeente Magdalynivka in het district Samarivsky. Gesticht in 1778.",
    ),
    chips: [
      tx("засноване 1778", "founded 1778", "gesticht 1778"),
      tx("6 493 мешканці (2001)", "6,493 residents (2001)", "6.493 inwoners (2001)"),
      tx("на Чаплинці", "on the Chaplynka", "aan de Tsjaplynka"),
    ],
    sections: [
      sec("history", "Як постало селище", "How the settlement began", "Hoe de nederzetting ontstond", [
        f(
          "Магдалинівка стоїть на Чаплинці, яка впадає в Оріль. Перші поселенці прийшли з Полтавщини, найімовірніше з Нових Санжар, 1778 року: тоді тут було 98 осіб. 1783 року село згадане в межових книгах Азовської губернії в складі Царичанського повіту. Воно належало майору Андрію Магденку.",
          "Magdalynivka stands on the Chaplynka, which flows into the Oril. The first settlers came from Poltava region, most likely from Novi Sanzhary, in 1778, when 98 people lived here. In 1783 the village is mentioned in the land books of Azov gubernia, within Tsarychanka county. It belonged to Major Andrii Magdenko.",
          "Magdalynivka ligt aan de Tsjaplynka, die in de Oril uitmondt. De eerste bewoners kwamen in 1778 uit de streek Poltava, zeer waarschijnlijk uit Novi Sanzjary: toen woonden er 98 mensen. In 1783 staat het dorp in de landboeken van het gouvernement Azov, in het district Tsarytsjanka. Het behoorde aan majoor Andrij Magdenko.",
          "wiki-magdalynivka",
        ),
        f(
          "Назву пов'язують із прізвищем Магденків. Інша версія — від свята Марії Магдалини. 1821 року І. Магденко звів церкву святого Миколая. 1886 року слобода була волосним центром: 120 дворів, церква, поштова станція, дві крамниці, цегельний завод, два ярмарки і базар.",
          "The name is linked to the Magdenko family. Another version derives it from the feast of Mary Magdalene. In 1821 I. Magdenko built the church of St Nicholas. In 1886 the sloboda was a volost centre: 120 households, a church, a post station, two shops, a brickworks, two fairs and a market.",
          "De naam wordt verbonden met de familie Magdenko. Een andere versie leidt haar af van het feest van Maria Magdalena. In 1821 bouwde I. Magdenko de Nicolaaskerk. In 1886 was de sloboda een volost-centrum: 120 erven, een kerk, een poststation, twee winkels, een steenfabriek, twee jaarmarkten en een markt.",
          "esu-magdalynivka",
        ),
        f(
          "За переписом 2001 року Вікіпедія подає 6 493 мешканці. Енциклопедія сучасної України для того ж перепису називає 6 821 особу, а на 2016 рік — близько 6 тисяч. Селище є центром громади з кількох десятків сіл у Самарівському районі.",
          "For the 2001 census Wikipedia gives 6,493 residents. The Encyclopedia of Modern Ukraine gives 6,821 for the same census and about 6,000 for 2016. The settlement is the centre of a community of several dozen villages in Samarivskyi district.",
          "Voor de volkstelling van 2001 geeft Wikipedia 6.493 inwoners. De Encyclopedie van het hedendaagse Oekraïne noemt 6.821 voor dezelfde telling en ongeveer 6.000 voor 2016. De nederzetting is het centrum van een gemeente met enkele tientallen dorpen in het district Samarivsky.",
          "wiki-mag-hromada",
        ),
      ]),
      sec("life", "Храми, музей, маслозавод", "Churches, museum, the dairy", "Kerken, museum, de zuivelfabriek", [
        f(
          "У селищі є церкви святого Миколая і Марії Магдалини, історико-краєзнавчий музей імені Д. Кулакова, будинок культури, музична школа і спорткомплекс «Мрія». Головне підприємство, за енциклопедією, — Магдалинівський маслозавод.",
          "The settlement has churches of St Nicholas and of Mary Magdalene, the D. Kulakov local-history museum, a culture house, a music school and the Mriia sports complex. The encyclopedia names the Magdalynivka butter plant as the main enterprise.",
          "In de nederzetting zijn kerken van de heilige Nicolaas en van Maria Magdalena, het heemkundig museum D. Koelakov, een cultuurhuis, een muziekschool en sportcomplex Mrija. De encyclopedie noemt de boterfabriek van Magdalynivka als belangrijkste bedrijf.",
          "esu-magdalynivka",
        ),
        f(
          "Серед уродженців енциклопедія називає режисера, заслуженого діяча мистецтв України В. Божка і співачку, заслужену артистку України О. Мовчан.",
          "Among people born here the encyclopedia names the film director V. Bozhko, Honoured Worker of Arts of Ukraine, and the singer O. Movchan, Honoured Artist of Ukraine.",
          "Onder de geboren inwoners noemt de encyclopedie filmregisseur V. Bozjko, Geëerd Kunstenaar van Oekraïne, en zangeres O. Movtsjan, Geëerd Artieste van Oekraïne.",
          "esu-magdalynivka",
        ),
        f(
          "Команди колишнього Магдалинівського району грали в турнірі «Колос Приорілля» разом із Царичанщиною і Петриківщиною. Нагородження 2016 року відбулося в Петриківці.",
          "Teams from the former Magdalynivka district played in the «Kolos Pryorillia» tournament together with Tsarychanka and Petrykivka. The 2016 awards were held in Petrykivka.",
          "Teams uit het voormalige district Magdalynivka speelden in het toernooi «Kolos Pryorillja» samen met Tsarytsjanka en Petrykivka. De prijsuitreiking van 2016 was in Petrykivka.",
          "exo-kolos",
        ),
      ]),
    ],
    videos: [],
    links: [
      link("Сторінка в ЕСУ", "Encyclopedia article", "Encyclopedie-artikel", "https://esu.com.ua/article-60202"),
      link("Канал", "The channel", "Het kanaal", ch),
    ],
  },
  {
    slug: "novopidkriazh",
    name: tx("Новопідкряж", "Novopidkriazh", "Novopidkriazj"),
    kind: "village",
    group: "mohyliv",
    lead: tx(
      "Село Могилівської громади на каналі Дніпро — Донбас, навпроти Могилева. Перша згадка — 1778 рік. 891 мешканець (2021).",
      "A village of the Mohyliv community on the Dnipro–Donbas canal, opposite Mohyliv. First mentioned in 1778. 891 residents (2021).",
      "Een dorp van de gemeente Mohyliv aan het kanaal Dnipro–Donbas, tegenover Mohyliv. Eerste vermelding in 1778. 891 inwoners (2021).",
    ),
    chips: [
      tx("перша згадка 1778", "first mentioned 1778", "eerste vermelding 1778"),
      tx("891 мешканець (2021)", "891 residents (2021)", "891 inwoners (2021)"),
      tx("за 0,5 км — Супина", "Supyna is 0.5 km away", "Soepyna ligt op 0,5 km"),
    ],
    sections: [
      sec("history", "Зимівник на Орелі", "A winter camp on the Oril", "Een winterverblijf aan de Oril", [
        f(
          "Новопідкряж уперше згадано 1778 року. Село виникло як запорозький зимівник Протовчанської паланки в другій половині XVIII століття. Навколо — давні кургани. У ХІХ столітті село звалося також Патлахівка.",
          "Novopidkriazh was first mentioned in 1778. The village began as a Zaporozhian winter camp of the Protovchanska palanka in the second half of the 18th century. Ancient mounds stand around it. In the 19th century it was also called Patlakhivka.",
          "Novopidkriazj wordt voor het eerst vermeld in 1778. Het dorp ontstond als Zaporozjs winterverblijf van de Protovtsjanska-palanka in de tweede helft van de 18e eeuw. Er liggen oude grafheuvels. In de 19e eeuw heette het ook Patlachivka.",
          "news-novopidkriazh",
        ),
        f(
          "Село стоїть на правому березі каналу Дніпро — Донбас, навпроти Могилева. За 0,5 км — Супина. Паспорт громади і Вікіпедія подають 891 мешканця на 2021 рік. Мовний розподіл перепису 2001 року нараховує 1 089 осіб, з них 98% назвали рідною українську.",
          "The village stands on the right bank of the Dnipro–Donbas canal, opposite Mohyliv. Supyna is 0.5 km away. The community passport and Wikipedia give 891 residents for 2021. The 2001 language table counts 1,089 people, 98% of whom named Ukrainian as their mother tongue.",
          "Het dorp ligt op de rechteroever van het kanaal Dnipro–Donbas, tegenover Mohyliv. Soepyna ligt op 0,5 km. Het gemeentepaspoort en Wikipedia geven 891 inwoners voor 2021. De taaltabel van 2001 telt 1.089 mensen, van wie 98% Oekraïens de moedertaal noemde.",
          "wiki-novopidkriazh",
        ),
      ]),
      sec("life", "Школа і господарство", "School and farming", "School en landbouw", [
        f(
          "У селі є школа, будинок культури і фельдшерсько-акушерський пункт. Вікіпедія згадує фермерське господарство «Василенко» і виноградник Сухорукова. 2011 року місцева молодь створила футбольний клуб «Новопідкряж».",
          "The village has a school, a culture house and a feldsher post. Wikipedia mentions the Vasylenko farm and Sukhorukov's vineyard. In 2011 local young people founded the Novopidkriazh football club.",
          "In het dorp zijn een school, een cultuurhuis en een hulppost. Wikipedia noemt de boerderij Vasylenko en de wijngaard van Soechoroekov. In 2011 richtten jongeren de voetbalclub Novopidkriazj op.",
          "wiki-novopidkriazh",
        ),
      ]),
    ],
    videos: [],
    links: [
      link("Нарис на сайті громади", "Essay on the community site", "Essay op de gemeentesite", "https://mogylivskaotg.gov.ua/news/davnya-istoriya-sela-novopidkryazh--2021-08-13"),
      link("Сторінка Супини", "Supyna page", "Pagina Soepyna", "/villages/supyna/"),
      link("Канал", "The channel", "Het kanaal", ch),
    ],
  },
  {
    slug: "supyna",
    name: tx("Супина", "Supyna", "Soepyna"),
    kind: "village",
    group: "mohyliv",
    lead: tx(
      "Невелике село Могилівської громади за пів кілометра від Новопідкряжа, біля дороги Т 0441.",
      "A small village of the Mohyliv community, half a kilometre from Novopidkriazh, by the T 0441 road.",
      "Een klein dorp van de gemeente Mohyliv, een halve kilometer van Novopidkriazj, aan de weg T 0441.",
    ),
    chips: [
      tx("128 мешканців (1 січня 2021)", "128 residents (1 January 2021)", "128 inwoners (1 januari 2021)"),
      tx("Могилівська громада", "Mohyliv community", "Gemeente Mohyliv"),
      tx("садиба «Шинок»", "the Shynok homestead", "hoeve Sjynok"),
    ],
    sections: [
      sec("place", "Біля Новопідкряжа", "By Novopidkriazh", "Bij Novopidkriazj", [
        f(
          "Супина входить до Могилівської громади і лежить за 0,5 км від Новопідкряжа, біля автошляху Т 0441. Паспорт громади на 1 січня 2021 року подає 128 мешканців і відстань 13,9 км до центру громади.",
          "Supyna belongs to the Mohyliv community and lies 0.5 km from Novopidkriazh, by the T 0441 road. The community passport of 1 January 2021 lists 128 residents and a distance of 13.9 km to the community centre.",
          "Soepyna hoort bij de gemeente Mohyliv en ligt 0,5 km van Novopidkriazj, aan de weg T 0441. Het gemeentepaspoort van 1 januari 2021 vermeldt 128 inwoners en een afstand van 13,9 km tot het gemeentecentrum.",
          "passport-mohyliv",
        ),
        f(
          "Мовна таблиця перепису 2001 року на сторінці Вікіпедії нараховує 157 осіб, з них 94% назвали рідною українську. Одне речення тієї самої сторінки називає 990 осіб; воно не сходиться з таблицею і з пізнішим паспортом, тому тут наведені таблиця і паспорт.",
          "The 2001 language table on the Wikipedia page totals 157 people, 94% of whom named Ukrainian as their mother tongue. One sentence on the same page says 990; it does not match the table or the later passport, so this page follows the table and the passport.",
          "De taaltabel van 2001 op de Wikipedia-pagina telt 157 mensen, van wie 94% Oekraïens de moedertaal noemde. Eén zin op dezelfde pagina zegt 990; die klopt niet met de tabel of met het latere paspoort, daarom volgen wij de tabel en het paspoort.",
          "wiki-supyna",
        ),
      ]),
      sec("stay", "Садиба", "A place to stay", "Een plek om te verblijven", [
        f(
          "У каталозі баз відпочинку Царичанщини зазначена садиба «Шинок» у Супині, телефон +380 98 349 03 05. Перед приїздом номер варто перевірити.",
          "The catalogue of holiday bases in the Tsarychanka area lists the Shynok homestead in Supyna, phone +380 98 349 03 05. Check the number before you travel.",
          "De catalogus van recreatieparken in de streek Tsarytsjanka vermeldt hoeve Sjynok in Soepyna, telefoon +380 98 349 03 05. Controleer het nummer voor u reist.",
          "promisto",
        ),
      ]),
    ],
    videos: [],
    links: [
      link("Сторінка Новопідкряжа", "Novopidkriazh page", "Pagina Novopidkriazj", "/villages/novopidkriazh/"),
      link("Канал", "The channel", "Het kanaal", ch),
    ],
  },
  {
    slug: "kobeliaky",
    name: tx("Кобеляки", "Kobeliaky", "Kobeljaky"),
    kind: "town",
    group: "poltava",
    lead: tx(
      "Місто на Ворсклі біля гирла Кобелячки, центр Кобеляцької громади Полтавського району. Поруч — Красне.",
      "A town on the Vorskla where the Kobeliachka joins it, centre of the Kobeliaky community in Poltava district. Krasne is nearby.",
      "Een stad aan de Vorskla bij de monding van de Kobeljatsjka, centrum van de gemeente Kobeljaky in het district Poltava. Krasne ligt in de buurt.",
    ),
    chips: [
      tx("на картах XVII століття", "on 17th-century maps", "op kaarten uit de 17e eeuw"),
      tx("сотенний центр із 1648", "a company centre from 1648", "sotnja-centrum vanaf 1648"),
      tx("Полтавська область", "Poltava oblast", "Oblast Poltava"),
    ],
    sections: [
      sec("history", "Місто на Ворсклі", "A town on the Vorskla", "Een stad aan de Vorskla", [
        f(
          "Кобеляки стоять на Ворсклі біля гирла Кобелячки. Місто позначене на картах 1620–1630-х років. З 1648 року це сотенний центр Полтавського полку з фортецею. Тепер воно центр Кобеляцької міської громади Полтавського району.",
          "Kobeliaky stands on the Vorskla where the Kobeliachka joins it. The town is marked on maps of the 1620s and 1630s. From 1648 it was a fortified company centre of the Poltava Regiment. It is now the centre of the Kobeliaky urban community in Poltava district.",
          "Kobeljaky ligt aan de Vorskla bij de monding van de Kobeljatsjka. De stad staat op kaarten uit de jaren 1620–1630. Vanaf 1648 was het een versterkt sotnja-centrum van het Poltava-regiment. Nu is het het centrum van de stadsgemeente Kobeljaky in het district Poltava.",
          "wiki-kobeliaky",
        ),
        f(
          "Серед уродженців — кібернетик Олексій Івахненко, композитор і бандурист Григорій Китастий, лікар Микола Касьян і актор Євген Золотаренко. 1991 року тут заснували гурт «The ВЙО». Тижневик «ЕХО» виходить у Кобеляках: вул. Михайлівська, 51, телефон (097) 903-92-67.",
          "People born here include the cybernetics scientist Oleksii Ivakhnenko, the composer and bandurist Hryhorii Kytastyi, the physician Mykola Kasian and the actor Yevhen Zolotarenko. The band «The ВЙО» was founded here in 1991. The weekly «ЕХО» is published in Kobeliaky: Mykhailivska St 51, phone (097) 903-92-67.",
          "Hier geboren zijn cyberneticus Oleksij Ivachnenko, componist en banduraspeler Hryhorij Kytastyj, arts Mykola Kasjan en acteur Jevhen Zolotarenko. De band «The ВЙО» is hier in 1991 opgericht. Het weekblad «ЕХО» verschijnt in Kobeljaky: Mychajlivska 51, telefoon (097) 903-92-67.",
          "exo-about",
        ),
      ]),
    ],
    videos: [],
    links: [
      link("Тижневик «ЕХО»", "The weekly «ЕХО»", "Weekblad «ЕХО»", "https://exo.in.ua/exo"),
      link("Сторінка Красного", "Krasne page", "Pagina Krasne", "/villages/krasne/"),
      link("Канал", "The channel", "Het kanaal", ch),
    ],
  },
  {
    slug: "krasne",
    name: tx("Красне", "Krasne", "Krasne"),
    kind: "village",
    group: "poltava",
    lead: tx(
      "Село Кобеляцької громади на Полтавщині. Назва — від гори Красної: красне значить гарне. 626 мешканців.",
      "A village of the Kobeliaky community in Poltava oblast. The name comes from Krasna Hill: krasne means beautiful. 626 residents.",
      "Een dorp van de gemeente Kobeljaky in oblast Poltava. De naam komt van de heuvel Krasna: krasne betekent mooi. 626 inwoners.",
    ),
    chips: [
      tx("626 мешканців", "626 residents", "626 inwoners"),
      tx("музей з 1959 року", "a museum since 1959", "een museum sinds 1959"),
      tx("поруч Глинський заказник", "the Hlynsk reserve is nearby", "reservaat Hlynsk ligt vlakbij"),
    ],
    sections: [
      sec("place", "Красиве село", "A village named for beauty", "Een dorp dat naar schoonheid is genoemd", [
        f(
          "Красне — село Кобеляцької міської громади Полтавського району. Населення 626 осіб. Назву дала гора Красна: «красне» означає гарне.",
          "Krasne is a village of the Kobeliaky urban community in Poltava district. Population 626. The name comes from Krasna Hill: 'krasne' means beautiful.",
          "Krasne is een dorp van de stadsgemeente Kobeljaky in het district Poltava. 626 inwoners. De naam komt van de heuvel Krasna: 'krasne' betekent mooi.",
          "wiki-krasne",
        ),
        f(
          "1959 року вчитель історії Б. І. Попруга створив історико-краєзнавчий музей. 1972 року він став народним. Поруч — Глинський заказник.",
          "In 1959 history teacher B. I. Popruha founded a local-history museum. In 1972 it became a people's museum. The Hlynsk reserve is nearby.",
          "In 1959 richtte geschiedenisleraar B. I. Poproeha een heemkundig museum op. In 1972 werd het een volksmuseum. Het reservaat Hlynsk ligt vlakbij.",
          "wiki-krasne",
        ),
      ]),
    ],
    videos: [],
    links: [
      link("Сторінка Кобеляк", "Kobeliaky page", "Pagina Kobeljaky", "/villages/kobeliaky/"),
      link("Сторінка Бродщини", "Brodshchyna page", "Pagina Brodsjtsjyna", "/villages/brodshchyna/"),
      link("Канал", "The channel", "Het kanaal", ch),
    ],
  },
];
