import { tx, type Village } from "../types";
import { f, sec, link } from "../fact";

const ch = "https://www.youtube.com/@golosi.prioryllia";

export const restVillages: Village[] = [
  {
    slug: "protochi",
    name: tx("Проточі", "Protochi", "Protochi"),
    kind: "village",
    group: "mohyliv",
    lead: tx(
      "Село Могилівської громади навпроти Могилева, там, де канал зустрічає нове русло Орелі. Назва — від Протовчанської фортеці.",
      "A village of the Mohyliv community opposite Mohyliv, where the canal meets the new bed of the Oril. The name comes from the Protovchanska fortress.",
      "Een dorp van de gemeente Mohyliv tegenover Mohyliv, waar het kanaal de nieuwe bedding van de Oril ontmoet. De naam komt van het fort Protovtsjanska.",
    ),
    chips: [
      tx("перша згадка 1720", "first mentioned 1720", "eerste vermelding 1720"),
      tx("229 мешканців у довідці ради", "229 residents in the council note", "229 inwoners in de raadsnota"),
      tx("204 мешканці (1 січня 2021)", "204 residents (1 January 2021)", "204 inwoners (1 januari 2021)"),
    ],
    sections: [
      sec("place", "Фортеця і річка", "The fortress and the river", "Het fort en de rivier", [
        f(
          "Село назване через Протовчанську фортецю XVII століття, що була на цій землі. Перша письмова згадка — 1720 рік, тоді тут було 50 дворів. Площа 2 км², 160 домогосподарств. Довідка сільської ради, на яку спирається Вікіпедія, подає 229 мешканців. Паспорт громади на 1 січня 2021 року — 204.",
          "The village is named for the 17th-century Protovchanska fortress that stood on this land. The first written mention is 1720, when there were 50 households. Area 2 km², 160 households. The council note cited by Wikipedia gives 229 residents. The community passport of 1 January 2021 gives 204.",
          "Het dorp is genoemd naar het 17e-eeuwse fort Protovtsjanska dat op deze grond stond. De eerste schriftelijke vermelding is 1720, toen er 50 erven waren. Oppervlak 2 km², 160 huishoudens. De raadsnota die Wikipedia aanhaalt, geeft 229 inwoners. Het gemeentepaspoort van 1 januari 2021 geeft 204.",
          "wiki-protochi",
        ),
        f(
          "Проточі лежить у місці, де канал Дніпро — Донбас перетинає нове русло Орелі. Навпроти, через канал, — Могилів.",
          "Protochi lies where the Dnipro–Donbas canal crosses the new bed of the Oril. Mohyliv is opposite, across the canal.",
          "Protochi ligt waar het kanaal Dnipro–Donbas de nieuwe bedding van de Oril kruist. Mohyliv ligt ertegenover, aan de andere kant van het kanaal.",
          "wiki-protochi",
        ),
      ]),
    ],
    videos: [],
    links: [link("Сторінка Могилева", "Mohyliv page", "Pagina Mohyliv", "/villages/mohyliv/"), link("Канал", "The channel", "Het kanaal", ch)],
  },
  {
    slug: "plaveshchyna",
    name: tx("Плавещина", "Plaveshchyna", "Plavesjtsjyna"),
    kind: "village",
    group: "mohyliv",
    lead: tx(
      "Невелике село Могилівської громади серед заболочених озер. Яворницький згадує його як Половнищине.",
      "A small village of the Mohyliv community among marshy lakes. Yavornytsky mentions it as Polovnyshchyne.",
      "Een klein dorp van de gemeente Mohyliv tussen moerasmeren. Javornytsky noemt het Polovnysjtsjyne.",
    ),
    chips: [
      tx("144 мешканці в довідці ради", "144 residents in the council note", "144 inwoners in de raadsnota"),
      tx("114 мешканців (1 січня 2021)", "114 residents (1 January 2021)", "114 inwoners (1 januari 2021)"),
      tx("62 двори", "62 households", "62 huishoudens"),
    ],
    sections: [
      sec("place", "Серед озер", "Among the lakes", "Tussen de meren", [
        f(
          "Плавещина — село Могилівської громади площею 0,677 км², 62 домогосподарства. Довідка ради, на яку спирається Вікіпедія, подає 144 мешканці. Паспорт громади на 1 січня 2021 року — 114. Дмитро Яворницький згадує село як Половнищине Протовчанської паланки.",
          "Plaveshchyna is a village of the Mohyliv community, 0.677 km², 62 households. The council note cited by Wikipedia gives 144 residents. The community passport of 1 January 2021 gives 114. Dmytro Yavornytsky mentions the village as Polovnyshchyne of the Protovchanska palanka.",
          "Plavesjtsjyna is een dorp van de gemeente Mohyliv, 0,677 km², 62 huishoudens. De raadsnota die Wikipedia aanhaalt, geeft 144 inwoners. Het gemeentepaspoort van 1 januari 2021 geeft 114. Dmytro Javornytsky noemt het dorp Polovnysjtsjyne van de Protovtsjanska-palanka.",
          "wiki-plaveshchyna",
        ),
        f(
          "У каталозі баз відпочинку зазначена база «Оріль» у Плавещині, телефон +380 97 368 63 17.",
          "The catalogue of holiday bases lists the «Оріль» base in Plaveshchyna, phone +380 97 368 63 17.",
          "De catalogus van recreatieparken vermeldt park «Оріль» in Plavesjtsjyna, telefoon +380 97 368 63 17.",
          "promisto",
        ),
      ]),
    ],
    videos: [],
    links: [link("Канал", "The channel", "Het kanaal", ch)],
  },
  {
    slug: "lyskivka",
    name: tx("Лисківка", "Lyskivka", "Lyskivka"),
    kind: "village",
    group: "tsarychanka",
    lead: tx(
      "Село Царичанської громади на Прядівці, там, де річку перетинає канал. Нижче примикає до Могилева.",
      "A village of the Tsarychanka community on the Priadivka, where the canal crosses the river. Downstream it adjoins Mohyliv.",
      "Een dorp van de gemeente Tsarytsjanka aan de Prjadivka, waar het kanaal de rivier kruist. Stroomafwaarts grenst het aan Mohyliv.",
    ),
    chips: [
      tx("378 мешканців (2001)", "378 residents (2001)", "378 inwoners (2001)"),
      tx("304 мешканці в паспорті 2026", "304 residents in the 2026 passport", "304 inwoners in het paspoort van 2026"),
    ],
    sections: [
      sec("place", "На Прядівці", "On the Priadivka", "Aan de Prjadivka", [
        f(
          "Лисківка — село Царичанської громади. За переписом 2001 року тут було 378 осіб. Село стоїть на річці Прядівці в місці, де її перетинає канал Дніпро — Донбас, і нижче за течією примикає до Могилева.",
          "Lyskivka is a village of the Tsarychanka community. The 2001 census counted 378 people. The village stands on the Priadivka where the Dnipro–Donbas canal crosses it, and downstream it adjoins Mohyliv.",
          "Lyskivka is een dorp van de gemeente Tsarytsjanka. De volkstelling van 2001 telde 378 mensen. Het dorp ligt aan de Prjadivka waar het kanaal Dnipro–Donbas haar kruist, en grenst stroomafwaarts aan Mohyliv.",
          "wiki-lyskivka",
        ),
        f(
          "Паспорт Царичанської громади 2026 року подає для Лисківки 304 мешканці.",
          "The 2026 passport of the Tsarychanka community lists 304 residents for Lyskivka.",
          "Het paspoort van de gemeente Tsarytsjanka uit 2026 vermeldt 304 inwoners voor Lyskivka.",
          "passport-tsarychanka",
        ),
      ]),
    ],
    videos: [],
    links: [link("Канал", "The channel", "Het kanaal", ch)],
  },
  {
    slug: "tsybulkivka",
    name: tx("Цибульківка", "Tsybulkivka", "Tsyboelkivka"),
    kind: "village",
    group: "mohyliv",
    lead: tx(
      "Село Могилівської громади, до 1946 року — Закрівці. Засноване 1831 року. 391 мешканець.",
      "A village of the Mohyliv community, called Zakrivtsi until 1946. Founded in 1831. 391 residents.",
      "Een dorp van de gemeente Mohyliv, tot 1946 Zakrivtsi. Gesticht in 1831. 391 inwoners.",
    ),
    chips: [tx("засноване 1831", "founded 1831", "gesticht 1831"), tx("391 мешканець", "391 residents", "391 inwoners"), tx("142 двори", "142 households", "142 huishoudens")],
    sections: [
      sec("place", "Село і пам'ять", "The village and its memory", "Het dorp en zijn herinnering", [
        f(
          "Цибульківка (до 1946 року Закрівці) заснована 1831 року. Площа 0,86 км², 142 домогосподарства, 391 мешканець — цю цифру повторює і паспорт громади на 1 січня 2021 року. Навколо багато заболочених озер. Поблизу знайдено поселення неоліту й бронзи і 12 курганів.",
          "Tsybulkivka (Zakrivtsi until 1946) was founded in 1831. Area 0.86 km², 142 households, 391 residents — the same figure is in the community passport of 1 January 2021. Marshy lakes surround it. A Neolithic and a Bronze Age settlement and 12 mounds were found nearby.",
          "Tsyboelkivka (tot 1946 Zakrivtsi) is in 1831 gesticht. Oppervlak 0,86 km², 142 huishoudens, 391 inwoners — hetzelfde cijfer staat in het gemeentepaspoort van 1 januari 2021. Er liggen veel moerasmeren. Vlakbij zijn een nederzetting uit het neolithicum en de bronstijd en 12 grafheuvels gevonden.",
          "wiki-tsybulkivka",
        ),
        f(
          "У селі народився Федір Андрійович Кривоніс (1918–1981), повний кавалер ордена Слави. Є пам'ятний знак П. Усенку. Працюють школа І–ІІ ступенів, фельдшерський пункт, будинок культури і бібліотека.",
          "Fedir Andriiovych Kryvonis (1918–1981), a full holder of the Order of Glory, was born in the village. There is a memorial sign to P. Usenko. A grades 1–9 school, a feldsher post, a culture house and a library are at work.",
          "Fedir Andrijovytsj Kryvonis (1918–1981), drager van alle klassen van de Orde van de Glorie, werd in het dorp geboren. Er is een gedenkteken voor P. Oesenko. Er werken een school voor de groepen 1–9, een hulppost, een cultuurhuis en een bibliotheek.",
          "wiki-tsybulkivka",
        ),
      ]),
    ],
    videos: [],
    links: [link("Канал", "The channel", "Het kanaal", ch)],
  },
  {
    slug: "yehoryne",
    name: tx("Єгорине", "Yehoryne", "Jehoryne"),
    kind: "village",
    group: "mohyliv",
    lead: tx(
      "Село на правому березі Орелі, навпроти Могилева і поруч із Китайгородом.",
      "A village on the right bank of the Oril, opposite Mohyliv and next to Kytaihorod.",
      "Een dorp op de rechteroever van de Oril, tegenover Mohyliv en naast Kytajhorod.",
    ),
    chips: [tx("130 мешканців у довідці ради", "130 residents in the council note", "130 inwoners in de raadsnota"), tx("137 мешканців (1 січня 2021)", "137 residents (1 January 2021)", "137 inwoners (1 januari 2021)")],
    sections: [
      sec("place", "Навпроти Могилева", "Opposite Mohyliv", "Tegenover Mohyliv", [
        f(
          "Єгорине стоїть на правому березі Орелі. Вище за течією примикає Китайгород, на протилежному березі — Могилів, за 0,5 км — Салівка. Площа 0,911 км², 56 дворів. Довідка ради подає 130 мешканців, паспорт громади на 1 січня 2021 року — 137. Мовна таблиця 2001 року нараховує 183 особи.",
          "Yehoryne stands on the right bank of the Oril. Kytaihorod adjoins it upstream, Mohyliv is on the opposite bank, and Salivka is 0.5 km away. Area 0.911 km², 56 households. The council note gives 130 residents, the passport of 1 January 2021 gives 137. The 2001 language table totals 183 people.",
          "Jehoryne ligt op de rechteroever van de Oril. Kytajhorod grenst er stroomopwaarts aan, Mohyliv ligt op de andere oever en Salivka op 0,5 km. Oppervlak 0,911 km², 56 huishoudens. De raadsnota geeft 130 inwoners, het paspoort van 1 januari 2021 geeft 137. De taaltabel van 2001 telt 183 mensen.",
          "wiki-yehoryne",
        ),
      ]),
    ],
    videos: [],
    links: [link("Канал", "The channel", "Het kanaal", ch)],
  },
  {
    slug: "zubkivka",
    name: tx("Зубківка", "Zubkivka", "Zoebkivka"),
    kind: "village",
    group: "mohyliv",
    lead: tx("Мале село Могилівської громади серед озер — слідів старого русла. 41 мешканець.", "A small village of the Mohyliv community among lakes left by an old river bed. 41 residents.", "Een klein dorp van de gemeente Mohyliv tussen meren van een oude rivierbedding. 41 inwoners."),
    chips: [tx("41 мешканець", "41 residents", "41 inwoners"), tx("17 дворів", "17 households", "17 huishoudens")],
    sections: [
      sec("place", "Серед стариць", "Among the old channels", "Tussen de oude armen", [
        f(
          "Зубківка має площу 0,272 км², 17 домогосподарств і 41 мешканця — ту саму цифру подає паспорт громади на 1 січня 2021 року. Село лежить за 1 км від Рудки, Салівки і Новоселівки, серед заболочених озер.",
          "Zubkivka covers 0.272 km², with 17 households and 41 residents — the same figure is in the community passport of 1 January 2021. The village lies 1 km from Rudka, Salivka and Novoselivka, among marshy lakes.",
          "Zoebkivka is 0,272 km² groot, met 17 huishoudens en 41 inwoners — hetzelfde cijfer staat in het gemeentepaspoort van 1 januari 2021. Het dorp ligt 1 km van Roedka, Salivka en Novoselivka, tussen moerasmeren.",
          "wiki-zubkivka",
        ),
      ]),
    ],
    videos: [],
    links: [link("Канал", "The channel", "Het kanaal", ch)],
  },
  {
    slug: "novoselivka",
    name: tx("Новоселівка", "Novoselivka", "Novoselivka"),
    kind: "village",
    group: "mohyliv",
    lead: tx("Мале село Могилівської громади біля Цибульківки. 33 мешканці в довідці ради.", "A small village of the Mohyliv community near Tsybulkivka. 33 residents in the council note.", "Een klein dorp van de gemeente Mohyliv bij Tsyboelkivka. 33 inwoners in de raadsnota."),
    chips: [tx("33 мешканці", "33 residents", "33 inwoners"), tx("31 мешканець (1 січня 2021)", "31 residents (1 January 2021)", "31 inwoners (1 januari 2021)")],
    sections: [
      sec("place", "Біля Цибульківки", "Near Tsybulkivka", "Bij Tsyboelkivka", [
        f(
          "Новоселівка Могилівської громади має площу 0,268 км², 18 дворів і 33 мешканці за довідкою ради. Паспорт громади на 1 січня 2021 року подає 31 мешканця. Село лежить за 0,5 км від Плавещини і Цибульківки.",
          "Novoselivka of the Mohyliv community covers 0.268 km², with 18 households and 33 residents in the council note. The passport of 1 January 2021 lists 31 residents. The village lies 0.5 km from Plaveshchyna and Tsybulkivka.",
          "Novoselivka van de gemeente Mohyliv is 0,268 km² groot, met 18 huishoudens en 33 inwoners volgens de raadsnota. Het paspoort van 1 januari 2021 vermeldt 31 inwoners. Het dorp ligt 0,5 km van Plavesjtsjyna en Tsyboelkivka.",
          "wiki-novoselivka",
        ),
      ]),
    ],
    videos: [],
    links: [link("Канал", "The channel", "Het kanaal", ch)],
  },
  {
    slug: "salivka",
    name: tx("Салівка", "Salivka", "Salivka"),
    kind: "village",
    group: "mohyliv",
    lead: tx("Село Могилівської громади за 1,5 км від правого берега Орелі, між Єгориним і Цибульківкою.", "A village of the Mohyliv community, 1.5 km from the right bank of the Oril, between Yehoryne and Tsybulkivka.", "Een dorp van de gemeente Mohyliv, 1,5 km van de rechteroever van de Oril, tussen Jehoryne en Tsyboelkivka."),
    chips: [tx("139 мешканців у довідці ради", "139 residents in the council note", "139 inwoners in de raadsnota"), tx("127 мешканців (1 січня 2021)", "127 residents (1 January 2021)", "127 inwoners (1 januari 2021)")],
    sections: [
      sec("place", "Над старим руслом", "Above the old bed", "Boven de oude bedding", [
        f(
          "Салівка Дніпровського району — село Могилівської громади, не салівка на Полтавщині. Площа 0,537 км², 60 дворів, 139 мешканців за довідкою ради. Паспорт на 1 січня 2021 року подає 127. Село лежить за 1,5 км від правого берега Орелі, за 0,5 км від Єгориного і Цибульківки, серед озер старого русла.",
          "This Salivka, in Dnipro district, is the village of the Mohyliv community, not the Salivka in Poltava oblast. Area 0.537 km², 60 households, 139 residents in the council note. The passport of 1 January 2021 lists 127. It lies 1.5 km from the right bank of the Oril and 0.5 km from Yehoryne and Tsybulkivka, among lakes of the old bed.",
          "Deze Salivka, in het district Dnipro, is het dorp van de gemeente Mohyliv, niet de Salivka in oblast Poltava. Oppervlak 0,537 km², 60 huishoudens, 139 inwoners in de raadsnota. Het paspoort van 1 januari 2021 vermeldt 127. Het ligt 1,5 km van de rechteroever van de Oril en 0,5 km van Jehoryne en Tsyboelkivka, tussen meren van de oude bedding.",
          "wiki-salivka",
        ),
      ]),
    ],
    videos: [],
    links: [link("Канал", "The channel", "Het kanaal", ch)],
  },
  {
    slug: "katerynivka",
    name: tx("Катеринівка", "Katerynivka", "Katerynivka"),
    kind: "village",
    group: "mohyliv",
    lead: tx("Село Могилівської громади, відоме також як Капністівка. 84 мешканці в довідці ради.", "A village of the Mohyliv community, also known as Kapnistivka. 84 residents in the council note.", "Een dorp van de gemeente Mohyliv, ook bekend als Kapnistivka. 84 inwoners in de raadsnota."),
    chips: [tx("84 мешканці", "84 residents", "84 inwoners"), tx("50 мешканців (1 січня 2021)", "50 residents (1 January 2021)", "50 inwoners (1 januari 2021)")],
    sections: [
      sec("place", "Капністівка", "Kapnistivka", "Kapnistivka", [
        f(
          "Катеринівка (Капністівка) — село Могилівської громади площею 0,439 км², 38 дворів і 84 мешканці за довідкою ради. Паспорт громади на 1 січня 2021 року подає 50 мешканців.",
          "Katerynivka (Kapnistivka) is a village of the Mohyliv community, 0.439 km², 38 households and 84 residents in the council note. The community passport of 1 January 2021 lists 50 residents.",
          "Katerynivka (Kapnistivka) is een dorp van de gemeente Mohyliv, 0,439 km², 38 huishoudens en 84 inwoners volgens de raadsnota. Het gemeentepaspoort van 1 januari 2021 vermeldt 50 inwoners.",
          "wiki-katerynivka",
        ),
      ]),
    ],
    videos: [],
    links: [link("Канал", "The channel", "Het kanaal", ch)],
  },
  {
    slug: "molodizhne",
    name: tx("Молодіжне", "Molodizhne", "Molodizjne"),
    kind: "settlement",
    group: "mohyliv",
    lead: tx("Селище Могилівської громади. 1936 року радгосп переписали з Харківщини до Царичанського району.", "A settlement of the Mohyliv community. In 1936 a state farm was transferred here from Kharkiv region into Tsarychanka district.", "Een nederzetting van de gemeente Mohyliv. In 1936 werd een staatsboerderij vanuit de streek Charkiv naar het district Tsarytsjanka overgeschreven."),
    chips: [tx("671 мешканець у Вікіпедії", "671 residents on Wikipedia", "671 inwoners op Wikipedia"), tx("594 мешканці (1 січня 2021)", "594 residents (1 January 2021)", "594 inwoners (1 januari 2021)")],
    sections: [
      sec("place", "Селище громади", "The community's settlement", "De nederzetting van de gemeente", [
        f(
          "Молодіжне — єдине селище Могилівської громади, не село. Вікіпедія подає площу 0,611 км², 258 дворів і 671 мешканця. Паспорт громади на 1 січня 2021 року — 594 мешканці, за 20,1 км від Могилева. 1936 року радгосп імені Тельмана Укрсадовинтресту Кишеньківського району Харківської області переписали до Царичанського району.",
          "Molodizhne is the only settlement, not a village, of the Mohyliv community. Wikipedia gives an area of 0.611 km², 258 households and 671 residents. The passport of 1 January 2021 lists 594 residents, 20.1 km from Mohyliv. In 1936 the Telman state farm of the Kharkiv region's Kyshenky district was transferred into Tsarychanka district.",
          "Molodizjne is de enige nederzetting, geen dorp, van de gemeente Mohyliv. Wikipedia geeft 0,611 km², 258 huishoudens en 671 inwoners. Het paspoort van 1 januari 2021 vermeldt 594 inwoners, 20,1 km van Mohyliv. In 1936 werd de staatsboerderij Telman uit het district Kysjenky in de streek Charkiv overgeschreven naar het district Tsarytsjanka.",
          "wiki-molodizhne",
        ),
      ]),
    ],
    videos: [],
    links: [link("Канал", "The channel", "Het kanaal", ch)],
  },
  {
    slug: "liashkivka",
    name: tx("Ляшківка", "Liashkivka", "Ljasjkivka"),
    kind: "village",
    group: "liashkivka",
    lead: tx("Центр Ляшківської громади: дев'ять сіл над Оріллю, серед них Залелія і Лозуватка.", "Centre of the Liashkivka community: nine villages on the Oril, among them Zaleliia and Lozuvatka.", "Centrum van de gemeente Ljasjkivka: negen dorpen aan de Oril, waaronder Zalelija en Lozoevatka."),
    chips: [tx("990 мешканців (2022)", "990 residents (2022)", "990 inwoners (2022)"), tx("громада з 14 серпня 2015", "community since 14 August 2015", "gemeente sinds 14 augustus 2015")],
    sections: [
      sec("place", "Центр громади", "Centre of the community", "Centrum van de gemeente", [
        f(
          "Ляшківка — центр Ляшківської громади Дніпровського району. Вікіпедія подає 990 мешканців за даними 2022 року. Громаду утворено 14 серпня 2015 року з Ляшківської та Залеліївської рад. У ній дев'ять сіл: Ляшківка, Залелія, Шарівка, Орлівка, Назаренки, Нетесівка, Лозуватка, Помазанівка, Андріївка.",
          "Liashkivka is the centre of the Liashkivka community in Dnipro district. Wikipedia gives 990 residents for 2022. The community was formed on 14 August 2015 from the Liashkivka and Zaleliia councils. It has nine villages: Liashkivka, Zaleliia, Sharivka, Orlivka, Nazarenky, Netesivka, Lozuvatka, Pomazanivka and Andriivka.",
          "Ljasjkivka is het centrum van de gemeente Ljasjkivka in het district Dnipro. Wikipedia geeft 990 inwoners voor 2022. De gemeente ontstond op 14 augustus 2015 uit de raden van Ljasjkivka en Zalelija. Er zijn negen dorpen: Ljasjkivka, Zalelija, Sjarivka, Orlivka, Nazarenky, Netesivka, Lozoevatka, Pomazanivka en Andrijivka.",
          "dia-liashkivka",
        ),
        f(
          "Рада: вул. Центральна, 1. Сайт lsilr.otg.dp.gov.ua. У селі є ліцей, дитячий садок «Калинка», будинок культури і бібліотека. Біля села — декоративний сад на 40 га.",
          "The council is at Tsentralna St 1. Site: lsilr.otg.dp.gov.ua. The village has a lyceum, the Kalynka kindergarten, a culture house and a library. A decorative garden of 40 ha lies near the village.",
          "De raad zit aan Tsentralna 1. Site: lsilr.otg.dp.gov.ua. In het dorp zijn een lyceum, kleuterschool Kalynka, een cultuurhuis en een bibliotheek. Bij het dorp ligt een siertuin van 40 ha.",
          "liashkivka-places",
        ),
      ]),
    ],
    videos: [],
    links: [
      link("Сайт громади", "Community website", "Gemeentesite", "https://lsilr.otg.dp.gov.ua"),
      link("Facebook", "Facebook", "Facebook", "https://www.facebook.com/lyashkivska.gromada"),
      link("Канал", "The channel", "Het kanaal", ch),
    ],
  },
  {
    slug: "priadivka",
    name: tx("Прядівка", "Priadivka", "Prjadivka"),
    kind: "village",
    group: "tsarychanka",
    lead: tx("Село Царичанської громади на річці Прядівці. 1 577 мешканців (2023).", "A village of the Tsarychanka community on the Priadivka river. 1,577 residents (2023).", "Een dorp van de gemeente Tsarytsjanka aan de rivier Prjadivka. 1.577 inwoners (2023)."),
    chips: [tx("1 577 мешканців (2023)", "1,577 residents (2023)", "1.577 inwoners (2023)"), tx("з 1753 року в довідці громади", "from 1753 in the community note", "vanaf 1753 in de gemeentelijke nota")],
    sections: [
      sec("place", "Село і господарства", "The village and its farms", "Het dorp en de bedrijven", [
        f(
          "Прядівка — село Царичанської громади. Вікіпедія подає 1 577 мешканців за даними 2023 року. Історична довідка громади називає 1753 рік серед дат виникнення сіл краю.",
          "Priadivka is a village of the Tsarychanka community. Wikipedia gives 1,577 residents for 2023. The community's historical note includes 1753 among the dates when villages of the region arose.",
          "Prjadivka is een dorp van de gemeente Tsarytsjanka. Wikipedia geeft 1.577 inwoners voor 2023. De historische nota van de gemeente noemt 1753 bij de jaren waarin dorpen van de streek ontstonden.",
          "wiki-priadivka",
        ),
        f(
          "У селі працюють ТОВ «Господар» і ТОВ «Агрофірма Вікторія», обидва на вул. Центральній, 38.",
          "The village has «Господар» LLC and «Вікторія» farm LLC, both at Tsentralna St 38.",
          "In het dorp werken «Господар» en landbouwbedrijf «Вікторія», beide aan Tsentralna 38.",
          "exo-2018",
        ),
      ]),
    ],
    videos: [],
    links: [link("Канал", "The channel", "Het kanaal", ch)],
  },
  {
    slug: "babaikivka",
    name: tx("Бабайківка", "Babaikivka", "Babajkivka"),
    kind: "village",
    group: "tsarychanka",
    lead: tx("Село Царичанської громади на лівому березі Орелі, навпроти Турового. 1 173 мешканці.", "A village of the Tsarychanka community on the left bank of the Oril, opposite Turove. 1,173 residents.", "Een dorp van de gemeente Tsarytsjanka op de linkeroever van de Oril, tegenover Toerove. 1.173 inwoners."),
    chips: [tx("1 173 мешканці", "1,173 residents", "1.173 inwoners"), tx("604 двори", "604 households", "604 huishoudens")],
    sections: [
      sec("place", "Навпроти Турової гори", "Opposite Turova Hill", "Tegenover de Toerova-heuvel", [
        f(
          "Бабайківка — село Царичанської громади площею 5,13 км², 604 домогосподарства, 1 173 мешканці. Воно лежить на лівому березі Орелі навпроти Турового. Краєзнавчий нарис бібліотеки пов'язує назву з козаком Данилом Бабаєм і відносить постійне поселення до XVIII століття.",
          "Babaikivka is a village of the Tsarychanka community, 5.13 km², 604 households, 1,173 residents. It lies on the left bank of the Oril opposite Turove. A library essay links the name to the Cossack Danylo Babai and places the permanent settlement in the 18th century.",
          "Babajkivka is een dorp van de gemeente Tsarytsjanka, 5,13 km², 604 huishoudens, 1.173 inwoners. Het ligt op de linkeroever van de Oril tegenover Toerove. Een bibliotheekessay verbindt de naam met de kozak Danylo Babaj en plaatst de vaste nederzetting in de 18e eeuw.",
          "libr-leliia",
        ),
        f(
          "Історична довідка громади називає 1765 рік датою Бабайківки. У селі працює ТОВ «Царичанське агро» (вул. Свободи, 25).",
          "The community's historical note gives 1765 as the date for Babaikivka. «Царичанське агро» LLC works in the village (Svobody St 25).",
          "De historische nota van de gemeente noemt 1765 als jaartal voor Babajkivka. «Царичанське агро» werkt in het dorp (Svobody 25).",
          "hist-tsarychanka",
        ),
      ]),
    ],
    videos: [],
    links: [link("Сторінка Турового", "Turove page", "Pagina Toerove", "/villages/turove/"), link("Канал", "The channel", "Het kanaal", ch)],
  },
  {
    slug: "mykhailivka",
    name: tx("Михайлівка", "Mykhailivka", "Mychajlivka"),
    kind: "village",
    group: "tsarychanka",
    lead: tx("Село Царичанської громади, центр Михайлівського старостинського округу.", "A village of the Tsarychanka community, centre of the Mykhailivka starosta district.", "Een dorp van de gemeente Tsarytsjanka, centrum van het starosta-district Mychajlivka."),
    chips: [tx("355 мешканців у паспорті 2026", "355 residents in the 2026 passport", "355 inwoners in het paspoort van 2026")],
    sections: [
      sec("place", "Господарства", "Farms", "Bedrijven", [
        f(
          "Михайлівка входить до Царичанської громади. Паспорт громади 2026 року подає 355 мешканців. Історична довідка називає 1770 рік серед дат сіл краю. У селі працюють «Агрофірма Світанок» (вул. Вороного, 1) і СК «Дружба» (вул. Вороного, 39).",
          "Mykhailivka belongs to the Tsarychanka community. The 2026 community passport lists 355 residents. The historical note includes 1770 among the dates of the region's villages. «Світанок» farm (Voronoho St 1) and the «Дружба» cooperative (Voronoho St 39) work in the village.",
          "Mychajlivka hoort bij de gemeente Tsarytsjanka. Het gemeentepaspoort van 2026 vermeldt 355 inwoners. De historische nota noemt 1770 bij de jaartallen van de dorpen. In het dorp werken landbouwbedrijf «Світанок» (Voronoho 1) en coöperatie «Дружба» (Voronoho 39).",
          "passport-tsarychanka",
        ),
      ]),
    ],
    videos: [],
    links: [link("Канал", "The channel", "Het kanaal", ch)],
  },
  {
    slug: "yurivka",
    name: tx("Юр'ївка", "Yurivka", "Joerjivka"),
    kind: "village",
    group: "tsarychanka",
    lead: tx("Село Царичанської громади, центр Юр'ївського старостинського округу.", "A village of the Tsarychanka community, centre of the Yurivka starosta district.", "Een dorp van de gemeente Tsarytsjanka, centrum van het starosta-district Joerjivka."),
    chips: [tx("550 мешканців у паспорті 2026", "550 residents in the 2026 passport", "550 inwoners in het paspoort van 2026")],
    sections: [
      sec("place", "Господарства", "Farms", "Bedrijven", [
        f(
          "Юр'ївка входить до Царичанської громади. Паспорт 2026 року подає 550 мешканців. Історична довідка відносить виникнення села до першої половини XIX століття. Тут працюють СФГ «Нове», ФГ «Теліпко» (вул. Широка, 25) і ФГ «Гружинскас» (вул. Березівська, 8).",
          "Yurivka belongs to the Tsarychanka community. The 2026 passport lists 550 residents. The historical note places the village in the first half of the 19th century. The «Нове» farm, the Telipko farm (Shyroka St 25) and the Hruzhynskas farm (Berezivska St 8) work here.",
          "Joerjivka hoort bij de gemeente Tsarytsjanka. Het paspoort van 2026 vermeldt 550 inwoners. De historische nota plaatst het dorp in de eerste helft van de 19e eeuw. Hier werken boerderij «Нове», boerderij Telipko (Sjyroka 25) en boerderij Hroezjynskas (Berezivska 8).",
          "hist-tsarychanka",
        ),
      ]),
    ],
    videos: [],
    links: [link("Канал", "The channel", "Het kanaal", ch)],
  },
  {
    slug: "brodshchyna",
    name: tx("Бродщина", "Brodshchyna", "Brodsjtsjyna"),
    kind: "village",
    group: "poltava",
    lead: tx("Село Кобеляцької громади поруч із Красним. 275 мешканців. Колишня Малюванівка.", "A village of the Kobeliaky community next to Krasne. 275 residents. Formerly Maliuvanivka.", "Een dorp van de gemeente Kobeljaky naast Krasne. 275 inwoners. Vroeger Maljoevanivka."),
    chips: [tx("275 мешканців", "275 residents", "275 inwoners"), tx("Троїцька церква 1898", "Trinity church of 1898", "Drievuldigheidskerk van 1898")],
    sections: [
      sec("place", "Біля Красного", "Near Krasne", "Bij Krasne", [
        f(
          "Бродщина — село Кобеляцької міської громади Полтавського району, 275 мешканців. Його заснували в 1830–1840-х роках як Малюванівку. 1898 року збудували дерев'яну Троїцьку церкву. Звідси краєзнавець і педагог Федір Могиленко.",
          "Brodshchyna is a village of the Kobeliaky urban community in Poltava district, with 275 residents. It was founded in the 1830s–1840s as Maliuvanivka. A wooden Trinity church was built in 1898. Local historian and teacher Fedir Mohylenko came from here.",
          "Brodsjtsjyna is een dorp van de stadsgemeente Kobeljaky in het district Poltava, met 275 inwoners. Het is in de jaren 1830–1840 gesticht als Maljoevanivka. In 1898 werd een houten Drievuldigheidskerk gebouwd. Heemkundige en leraar Fedir Mohylenko kwam hiervandaan.",
          "wiki-brodshchyna",
        ),
      ]),
    ],
    videos: [],
    links: [link("Сторінка Красного", "Krasne page", "Pagina Krasne", "/villages/krasne/"), link("Канал", "The channel", "Het kanaal", ch)],
  },
];
