import { tx, type Village } from "../types";
import { f, sec, link } from "../fact";

const ch = "https://www.youtube.com/@golosi.prioryllia";

export const orilVillages: Village[] = [
  {
    slug: "tsarychanka",
    name: tx("Царичанка", "Tsarychanka", "Tsarytsjanka"),
    kind: "settlement",
    group: "tsarychanka",
    lead: tx(
      "Селище на Орелі, центр Царичанської громади. Перша згадка — 1604 рік. Близько 7 100 мешканців (2022).",
      "A settlement on the Oril and the centre of the Tsarychanka community. First mentioned in 1604. About 7,100 residents (2022).",
      "Een nederzetting aan de Oril en het centrum van de gemeente Tsarytsjanka. Eerste vermelding in 1604. Ongeveer 7.100 inwoners (2022).",
    ),
    chips: [
      tx("перша згадка 1604", "first mentioned 1604", "eerste vermelding 1604"),
      tx("близько 7 100 мешканців (2022)", "about 7,100 residents (2022)", "ongeveer 7.100 inwoners (2022)"),
      tx("Дніпровський район", "Dnipro district", "District Dnipro"),
    ],
    sections: [
      sec("history", "Історія", "History", "Geschiedenis", [
        f(
          "Царичанка вперше згадується 1604 року. Біля неї були зимівники запорожців Гаврила Сала й Олексія Кочерги. З 1677 року містечко було сотенним центром Полтавського полку.",
          "Tsarychanka was first mentioned in 1604. Nearby stood the winter camps of the Zaporozhian Cossacks Havrylo Salo and Oleksii Kocherha. From 1677 the town was a company centre of the Poltava Regiment.",
          "Tsarytsjanka wordt voor het eerst vermeld in 1604. In de buurt lagen de winterverblijven van de Zaporozjse kozakken Havrylo Salo en Oleksij Kotsjerha. Vanaf 1677 was het stadje een sotnja-centrum van het Poltava-regiment.",
          "wiki-tsarychanka",
        ),
        f(
          "Нагірну частину досі звуть Замок: колись її обносили земляні вали. З 1731 року Царичанка входила до Української укріпленої лінії. За переказом, назву дала річка з жовтою водою, забарвленою глиною схилів Калитви.",
          "The upper part is still called Zamok, 'the Castle': earthen ramparts once surrounded it. From 1731 Tsarychanka belonged to the Ukrainian fortified line. Tradition says the name comes from a river whose water was yellow from the clay of Kalytva.",
          "Het hoge deel heet nog altijd Zamok, 'het Kasteel': ooit omringd door aarden wallen. Vanaf 1731 hoorde Tsarytsjanka bij de Oekraïense verdedigingslinie. Volgens de overlevering komt de naam van een rivier waarvan het water geel was door de klei van Kalytva.",
          "hist-tsarychanka",
        ),
        f(
          "Царичанський район ліквідовано 2020 року. Села колишнього району тепер у Царичанській, Могилівській, Китайгородській і Ляшківській громадах Дніпровського району.",
          "Tsarychanka district was abolished in 2020. Villages of the former district now belong to the Tsarychanka, Mohyliv, Kytaihorod and Liashkivka communities of Dnipro district.",
          "Het district Tsarytsjanka is in 2020 opgeheven. De dorpen horen nu bij de gemeenten Tsarytsjanka, Mohyliv, Kytajhorod en Ljasjkivka in het district Dnipro.",
          "wiki-raion",
        ),
      ]),
      sec("sights", "Що побачити", "What to see", "Wat te zien", [
        f(
          "Свято-Покровський собор — окраса селища. Працюють комплексний музей історії (вул. Театральна, 16г, телефон (095) 786-71-66) і публічна бібліотека поруч.",
          "The Holy Protection Cathedral is the town's landmark. The complex history museum (Teatralna St 16g, phone (095) 786-71-66) and the public library stand nearby.",
          "De Pokrova-kathedraal is het sieraad van de plaats. Het geschiedenismuseum (Teatralna 16g, telefoon (095) 786-71-66) en de openbare bibliotheek liggen ernaast.",
          "wiki-tsarychanka",
        ),
        f(
          "У селищі працює завод мінеральної води «Царичанська» (вул. Царичанська, 147, телефон (05690) 3-20-81) і редакція газети «Приорільська правда».",
          "The town has the «Царичанська» mineral-water plant (Tsarychanska St 147, phone (05690) 3-20-81) and the editorial office of the newspaper «Приорільська правда».",
          "In de plaats werken de mineraalwaterfabriek «Царичанська» (Tsarytsjanska 147, telefoon (05690) 3-20-81) en de redactie van de krant «Приорільська правда».",
          "water",
        ),
        f(
          "Селищна рада: вул. Залізнична, 10, телефон (05690) 3-22-53. Сайт tsarichanka-gromada.gov.ua.",
          "The settlement council: Zaliznychna St 10, phone (05690) 3-22-53. Site: tsarichanka-gromada.gov.ua.",
          "De gemeenteraad: Zaliznytsjna 10, telefoon (05690) 3-22-53. Site: tsarichanka-gromada.gov.ua.",
          "passport-tsarychanka",
        ),
      ]),
      sec("faith", "Храм «Нове Життя»", "The «Нове Життя» church", "Kerk «Нове Життя»", [
        f(
          "Церква «Нове Життя» в Царичанці діє з 2003 року. Дім молитви на вул. Піонерській, 41а відкрито 2021 року. Пастор — Тарас Герасимчук.",
          "The «Нове Життя» church in Tsarychanka has worked since 2003. Its House of Prayer at Pionerska St 41a opened in 2021. The pastor is Taras Herasymchuk.",
          "Kerk «Нове Життя» in Tsarytsjanka bestaat sinds 2003. Het gebedshuis aan Pionerska 41a opende in 2021. De pastor is Taras Herasymtsjoek.",
          "chve-tsarychanka",
        ),
      ]),
    ],
    videos: [
      {
        title: tx(
          "Історичний поступ Царичанського району",
          "A film on the history of Tsarychanka district",
          "Een film over de geschiedenis van het district Tsarytsjanka",
        ),
        href: "https://www.youtube.com/watch?v=CVB_Rf85Z9Y",
      },
    ],
    links: [
      link("Сайт громади", "Community website", "Gemeentesite", "https://tsarichanka-gromada.gov.ua/"),
      link("Facebook", "Facebook", "Facebook", "https://www.facebook.com/tsarichanka.gromada/"),
      link("Telegram «Сирена»", "Telegram «Syrena»", "Telegram «Syrena»", "https://t.me/tsarichankagroadasirena"),
      link("Канал", "The channel", "Het kanaal", ch),
    ],
  },
  {
    slug: "dubove",
    name: tx("Дубове", "Dubove", "Doebove"),
    kind: "village",
    group: "tsarychanka",
    lead: tx(
      "Село Царичанської громади за 0,5 км від Царичанки, біля Турового й Тарасівки. Це не інше Дубове.",
      "A village of the Tsarychanka community, 0.5 km from Tsarychanka, near Turove and Tarasivka. This is not another Dubove.",
      "Een dorp van de gemeente Tsarytsjanka, 0,5 km van Tsarytsjanka, bij Toerove en Tarasivka. Dit is niet een ander Doebove.",
    ),
    chips: [
      tx("357 мешканців (перепис 2001)", "357 residents (2001 census)", "357 inwoners (volkstelling 2001)"),
      tx("285 мешканців у паспорті громади 2026", "285 residents in the 2026 community passport", "285 inwoners in het gemeentepaspoort van 2026"),
      tx("поруч урочище «Лелія»", "next to the Leliia tract", "naast het natuurgebied Lelija"),
    ],
    sections: [
      sec("place", "Де воно лежить", "Where it lies", "Waar het ligt", [
        f(
          "Дубове належить до Царичанської громади. Село лежить за 0,5 км від Царичанки і Тарасівки, за 1 км від Турового і за 2 км від правого берега Орелі. Поруч проходить дорога Т 0441. Могилівська громада села з такою назвою не має.",
          "Dubove belongs to the Tsarychanka community. It lies 0.5 km from Tsarychanka and Tarasivka, 1 km from Turove and 2 km from the right bank of the Oril. The T 0441 road runs past it. The Mohyliv community has no village of this name.",
          "Doebove hoort bij de gemeente Tsarytsjanka. Het ligt 0,5 km van Tsarytsjanka en Tarasivka, 1 km van Toerove en 2 km van de rechteroever van de Oril. De weg T 0441 loopt erlangs. De gemeente Mohyliv heeft geen dorp met deze naam.",
          "wiki-dubove",
        ),
        f(
          "За переписом 2001 року тут було 357 осіб; майже 97% назвали рідною мовою українську. Паспорт Царичанської громади 2026 року подає для Дубового 285 мешканців.",
          "The 2001 census counted 357 people; almost 97% named Ukrainian as their mother tongue. The 2026 passport of the Tsarychanka community lists 285 residents for Dubove.",
          "De volkstelling van 2001 telde 357 mensen; bijna 97% noemde Oekraïens de moedertaal. Het paspoort van de gemeente Tsarytsjanka uit 2026 vermeldt 285 inwoners voor Doebove.",
          "passport-tsarychanka",
        ),
      ]),
      sec("leliia", "Урочище «Лелія»", "The Leliia tract", "Het natuurgebied Lelija", [
        f(
          "Поруч, на північ від Турового і біля Дубового, лежить комплексна пам'ятка природи загальнодержавного значення «Лелія»: 30 га, створена 1975 року. Це не село Залелія.",
          "Nearby, north of Turove and by Dubove, lies the Leliia nature monument of national importance: 30 ha, created in 1975. It is not the village of Zaleliia.",
          "Vlakbij, ten noorden van Toerove en bij Doebove, ligt het natuurmonument Lelija van nationale betekenis: 30 ha, ingesteld in 1975. Het is niet het dorp Zalelija.",
          "esu-leliia",
        ),
        f(
          "На схилах Турової гори ростуть степові трави, серед них ковила Лессінга з Червоної книги. Уздовж верхнього краю схилу збереглися земляні укріплення Української лінії XVIII століття, а в заплаві — дубовий гай.",
          "Steppe grasses grow on the slopes of Turova Hill, among them Lessing's feather grass from the Red Book. Earthen works of the 18th-century Ukrainian line survive along the upper edge of the slope, and an oak grove stands in the floodplain.",
          "Op de hellingen van de Toerova-heuvel groeien steppegrassen, waaronder vedergras van Lessing uit het Rode Boek. Langs de bovenrand liggen aarden werken van de Oekraïense linie uit de 18e eeuw, en in de uiterwaard staat een eikenbos.",
          "wiki-leliia",
        ),
      ]),
    ],
    videos: [],
    links: [
      link("Урочище на сайті бібліотеки", "The tract on the library site", "Het gebied op de bibliotheeksite", "https://www.dnipro.libr.dp.ua/urochishe_zapovidna_zona"),
      link("Сторінка Турового", "Turove page", "Pagina Toerove", "/villages/turove/"),
      link("Канал", "The channel", "Het kanaal", ch),
    ],
  },
  {
    slug: "turove",
    name: tx("Турове", "Turove", "Toerove"),
    kind: "village",
    group: "tsarychanka",
    lead: tx(
      "Село на правому березі Орелі, за 0,5 км від Царичанки. Назва — від Турової гори. На північ лежить урочище «Лелія».",
      "A village on the right bank of the Oril, 0.5 km from Tsarychanka. The name comes from Turova Hill. The Leliia tract lies to the north.",
      "Een dorp op de rechteroever van de Oril, 0,5 km van Tsarytsjanka. De naam komt van de Toerova-heuvel. Het natuurgebied Lelija ligt ten noorden.",
    ),
    chips: [
      tx("218 мешканців (перепис 2001)", "218 residents (2001 census)", "218 inwoners (volkstelling 2001)"),
      tx("176 мешканців у паспорті громади 2026", "176 residents in the 2026 community passport", "176 inwoners in het gemeentepaspoort van 2026"),
      tx("Царичанська громада", "Tsarychanka community", "Gemeente Tsarytsjanka"),
    ],
    sections: [
      sec("place", "Річка і гора", "The river and the hill", "De rivier en de heuvel", [
        f(
          "Турове стоїть на правому березі Орелі. Вище за течією за 2,5 км — Помазанівка, нижче за 0,5 км — Царичанка, на протилежному березі — Новостроївка. Річка тут звивиста, з лиманами, старицями й заболоченими озерами.",
          "Turove stands on the right bank of the Oril. Pomazanivka is 2.5 km upstream, Tsarychanka is 0.5 km downstream, and Novostroivka is on the opposite bank. Here the river winds among lagoons, old channels and marshy lakes.",
          "Toerove ligt op de rechteroever van de Oril. Pomazanivka ligt 2,5 km stroomopwaarts, Tsarytsjanka 0,5 km stroomafwaarts, en Novostroijivka op de andere oever. Hier meandert de rivier tussen lagunes, oude armen en moerasmeren.",
          "wiki-turove",
        ),
        f(
          "Село дістало назву від Турової гори. Краєзнавці пов'язують ім'я гори або зі слов'янським Туром, або з туром — диким биком. Турова гора, як і Калитва, є пагорбом, який лишив льодовик.",
          "The village takes its name from Turova Hill. Local historians link the hill's name either to the Slavic god Tur or to the aurochs, the wild bull. Turova Hill, like Kalytva, is a hill left by the ice.",
          "Het dorp is genoemd naar de Toerova-heuvel. Heemkundigen verbinden de naam of met de Slavische god Toer, of met de oeros, de wilde stier. De Toerova-heuvel is, net als Kalytva, een heuvel die het ijs achterliet.",
          "libr-leliia",
        ),
        f(
          "За переписом 2001 року в Туровому було 218 осіб (202 назвали українську рідною). Паспорт громади 2026 року подає 176 мешканців.",
          "The 2001 census counted 218 people in Turove (202 named Ukrainian as their mother tongue). The 2026 community passport lists 176 residents.",
          "De volkstelling van 2001 telde 218 mensen in Toerove (202 noemden Oekraïens de moedertaal). Het gemeentepaspoort van 2026 vermeldt 176 inwoners.",
          "passport-tsarychanka",
        ),
      ]),
      sec("leliia", "Урочище «Лелія»", "The Leliia tract", "Het natuurgebied Lelija", [
        f(
          "На північ від села — комплексна пам'ятка природи «Лелія», 30 га, з 1975 року. Охороняються степ із ковилою Лессінга, залишки Української лінії на Туровій горі і дубовий гай у заплаві.",
          "North of the village is the Leliia nature monument, 30 ha, since 1975. It protects steppe with Lessing's feather grass, remains of the Ukrainian line on Turova Hill and an oak grove in the floodplain.",
          "Ten noorden van het dorp ligt het natuurmonument Lelija, 30 ha, sinds 1975. Het beschermt steppe met vedergras van Lessing, resten van de Oekraïense linie op de Toerova-heuvel en een eikenbos in de uiterwaard.",
          "esu-leliia",
        ),
      ]),
    ],
    videos: [],
    links: [
      link("Сторінка Дубового", "Dubove page", "Pagina Doebove", "/villages/dubove/"),
      link("Про урочище", "About the tract", "Over het gebied", "https://www.dnipro.libr.dp.ua/urochishe_zapovidna_zona"),
      link("Канал", "The channel", "Het kanaal", ch),
    ],
  },
  {
    slug: "lozuvatka",
    name: tx("Лозуватка", "Lozuvatka", "Lozoevatka"),
    kind: "village",
    group: "liashkivka",
    lead: tx(
      "Тихе село Ляшківської громади на правому березі Орелі: 75 дворів і 170 мешканців.",
      "A quiet village of the Liashkivka community on the right bank of the Oril: 75 households and 170 residents.",
      "Een rustig dorp van de gemeente Ljasjkivka op de rechteroever van de Oril: 75 huishoudens en 170 inwoners.",
    ),
    chips: [
      tx("75 домогосподарств", "75 households", "75 huishoudens"),
      tx("170 мешканців", "170 residents", "170 inwoners"),
      tx("0,7 км²", "0.7 km²", "0,7 km²"),
    ],
    sections: [
      sec("place", "Над річкою", "On the river", "Aan de rivier", [
        f(
          "Лозуватка — село Ляшківської громади Дніпровського району. Площа 0,699 км², 75 домогосподарств, 170 мешканців. Вище за течією за 1 км лежить Андріївка, нижче примикає Залелія.",
          "Lozuvatka is a village of the Liashkivka community in Dnipro district. It covers 0.699 km², with 75 households and 170 residents. Andriivka lies 1 km upstream, and Zaleliia adjoins it downstream.",
          "Lozoevatka is een dorp van de gemeente Ljasjkivka in het district Dnipro. Het is 0,699 km² groot, met 75 huishoudens en 170 inwoners. Andrijivka ligt 1 km stroomopwaarts, Zalelija grenst er stroomafwaarts aan.",
          "wiki-lozuvatka",
        ),
        f(
          "До 1997 року село підпорядковувалось Ляшківській сільській раді. З 18 квітня 1997 року воно належало до Залеліївської сільської ради, а від 2015 року — до Ляшківської громади. У матеріалах агентства розвитку Оріль біля Лозуватки й Помазанівки названо однією з найчистіших річок Європи.",
          "Until 1997 the village belonged to the Liashkivka village council. From 18 April 1997 it belonged to the Zaleliia council, and since 2015 to the Liashkivka community. A regional development note calls the Oril by Lozuvatka and Pomazanivka one of the cleanest rivers in Europe.",
          "Tot 1997 viel het dorp onder de dorpsraad van Ljasjkivka. Vanaf 18 april 1997 hoorde het bij de raad van Zalelija, en sinds 2015 bij de gemeente Ljasjkivka. Een regionale ontwikkelingsnota noemt de Oril bij Lozoevatka en Pomazanivka een van de schoonste rivieren van Europa.",
          "dia-liashkivka",
        ),
      ]),
    ],
    videos: [],
    links: [
      link("Сторінка Залелії", "Zaleliia page", "Pagina Zalelija", "/villages/zaleliia/"),
      link("Канал", "The channel", "Het kanaal", ch),
    ],
  },
  {
    slug: "zaleliia",
    name: tx("Залелія", "Zaleliia", "Zalelija"),
    kind: "village",
    group: "liashkivka",
    lead: tx(
      "Село Ляшківської громади за 1,5 км від правого берега Орелі. 381 мешканець, школа, ФАП, будинок культури і бібліотека. Не плутати з урочищем «Лелія».",
      "A village of the Liashkivka community, 1.5 km from the right bank of the Oril. 381 residents, a school, a first-aid post, a culture house and a library. Not the Leliia nature tract.",
      "Een dorp van de gemeente Ljasjkivka, 1,5 km van de rechteroever van de Oril. 381 inwoners, een school, een hulppost, een cultuurhuis en een bibliotheek. Niet het natuurgebied Lelija.",
    ),
    chips: [
      tx("381 мешканець", "381 residents", "381 inwoners"),
      tx("145 дворів", "145 households", "145 huishoudens"),
      tx("два бастіони Української лінії", "two bastions of the Ukrainian line", "twee bastions van de Oekraïense linie"),
    ],
    sections: [
      sec("place", "Село і річка", "The village and the river", "Het dorp en de rivier", [
        f(
          "Залелія лежить у Ляшківській громаді, за 1,5 км від правого берега Орелі. Вище за течією примикає Лозуватка. Тут річка звивиста й утворює лимани, стариці та заболочені озера. Площа 1,028 км², 145 домогосподарств, 381 мешканець.",
          "Zaleliia lies in the Liashkivka community, 1.5 km from the right bank of the Oril. Lozuvatka adjoins it upstream. Here the river winds and forms lagoons, oxbows and marshy lakes. Area 1.028 km², 145 households, 381 residents.",
          "Zalelija ligt in de gemeente Ljasjkivka, 1,5 km van de rechteroever van de Oril. Lozoevatka grenst er stroomopwaarts aan. Hier meandert de rivier en vormt lagunes, oude armen en moerasmeren. Oppervlak 1,028 km², 145 huishoudens, 381 inwoners.",
          "wiki-zaleliia",
        ),
        f(
          "До 1997 року село підпорядковувалось Ляшківській раді. 18 квітня 1997 року воно стало центром Залеліївської сільської ради. 14 серпня 2015 року ввійшло до Ляшківської громади.",
          "Until 1997 the village belonged to the Liashkivka council. On 18 April 1997 it became the seat of the Zaleliia village council. On 14 August 2015 it joined the Liashkivka community.",
          "Tot 1997 viel het dorp onder de raad van Ljasjkivka. Op 18 april 1997 werd het het centrum van de dorpsraad van Zalelija. Op 14 augustus 2015 ging het op in de gemeente Ljasjkivka.",
          "wiki-zaleliia",
        ),
        f(
          "Залелія і урочище «Лелія» — різні місця. Урочище лежить біля Дубового й Турового в Царичанській громаді.",
          "Zaleliia and the Leliia tract are different places. The tract lies by Dubove and Turove in the Tsarychanka community.",
          "Zalelija en het natuurgebied Lelija zijn verschillende plaatsen. Het gebied ligt bij Doebove en Toerove in de gemeente Tsarytsjanka.",
          "wiki-leliia",
        ),
      ]),
      sec("life", "Школа, культура, лінія", "School, culture, the line", "School, cultuur, de linie", [
        f(
          "У селі діють школа І–ІІ ступенів, лікарська амбулаторія, будинок культури і бібліотека. Залеліївська ЗОШ І–ІІ ступенів зазначена в довіднику шкіл; навчання українською.",
          "The village has a grades 1–9 school, a medical clinic, a culture house and a library. The Zaleliia grades 1–9 school is listed in the national school directory; teaching is in Ukrainian.",
          "In het dorp zijn een school voor de groepen 1–9, een medische post, een cultuurhuis en een bibliotheek. De school van Zalelija staat in de landelijke schoolgids; het onderwijs is in het Oekraïens.",
          "zaleliia-school",
        ),
        f(
          "На сторінці Ляшківської ради: фельдшерсько-акушерський пункт на вул. Центральній, 9е; сільський будинок культури на вул. Центральній, 8; поруч дитячий садок «Веселка». Бібліотека зареєстрована як комунальний заклад культури.",
          "The Liashkivka council page lists a feldsher post at Tsentralna St 9e, the village culture house at Tsentralna St 8, and the Veselka kindergarten nearby. The library is registered as a municipal culture institution.",
          "De pagina van de raad van Ljasjkivka noemt een hulppost aan Tsentralna 9e, het cultuurhuis aan Tsentralna 8 en de kleuterschool Veselka ernaast. De bibliotheek is geregistreerd als gemeentelijke cultuurinstelling.",
          "liashkivka-places",
        ),
        f(
          "Біля села збереглися два бастіони та польові укріплення Української укріпленої лінії 1731–1733 років.",
          "Two bastions and field fortifications of the Ukrainian fortified line of 1731–1733 survive near the village.",
          "Bij het dorp liggen twee bastions en veldversterkingen van de Oekraïense linie uit 1731–1733.",
          "dia-liashkivka",
        ),
        f(
          "2018 року серед найуспішніших господарств тодішнього району тижневик «ЕХО» назвав ДП «Націонал плюс» у Залелії.",
          "In 2018 the weekly «ЕХО» named the «Націонал плюс» enterprise in Zaleliia among the most successful farms of the then district.",
          "In 2018 noemde het weekblad «ЕХО» de onderneming «Націонал плюс» in Zalelija bij de succesvolste bedrijven van het toenmalige district.",
          "exo-2018",
        ),
      ]),
    ],
    videos: [],
    links: [
      link("Ляшківська громада", "Liashkivka community", "Gemeente Ljasjkivka", "https://lsilr.otg.dp.gov.ua"),
      link("Сторінка Лозуватки", "Lozuvatka page", "Pagina Lozoevatka", "/villages/lozuvatka/"),
      link("Канал", "The channel", "Het kanaal", ch),
    ],
  },
];
