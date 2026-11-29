import { tx, type Village, type VideoLink } from "../types";
import { f, sec, link } from "../fact";

const ch = "https://www.youtube.com/@golosi.prioryllia";

const v = (
  titleUk: string,
  titleEn: string,
  titleNl: string,
  href: string,
): VideoLink => ({ title: tx(titleUk, titleEn, titleNl), href });

export const coreVillages: Village[] = [
  {
    slug: "mohyliv",
    name: tx("Могилів", "Mohyliv", "Mohyliv"),
    kind: "village",
    group: "mohyliv",
    lead: tx(
      "Центр Могилівської громади на Орелі, між річкою та каналом Дніпро — Донбас, за 10 км на південь від Царичанки.",
      "Centre of the Mohyliv community on the Oril, between the river and the Dnipro–Donbas canal, 10 km south of Tsarychanka.",
      "Centrum van de gemeente Mohyliv aan de Oril, tussen de rivier en het kanaal Dnipro–Donbas, 10 km ten zuiden van Tsarytsjanka.",
    ),
    chips: [
      tx("12 населених пунктів у громаді", "12 settlements in the community", "12 plaatsen in de gemeente"),
      tx("3 362 мешканці (1 січня 2021)", "3,362 residents (1 January 2021)", "3.362 inwoners (1 januari 2021)"),
      tx("Дніпропетровська область", "Dnipropetrovsk oblast", "Oblast Dnipropetrovsk"),
    ],
    sections: [
      sec("history", "Історія", "History", "Geschiedenis", [
        f(
          "1718 року в джерелах згадано хутір запорозького старшини Могили. Село лежить на Орелі. Назву пояснюють і козацькими могилами, і іменами козаків Могили та Лева.",
          "Records of 1718 mention the farmstead of the Zaporozhian officer Mohyla. The village stands on the Oril. The name is explained both by Cossack burial mounds and by the names of the Cossacks Mohyla and Lev.",
          "Bronnen uit 1718 noemen de hoeve van de Zaporozjse officier Mohyla. Het dorp ligt aan de Oril. De naam wordt verklaard door kozakkengraven én door de namen van de kozakken Mohyla en Lev.",
          "wiki-mohyliv",
        ),
        f(
          "У XVIII столітті село входило до Протовчанської паланки Запорозької Січі, згодом було волосним центром. 1886 року тут жили 4 697 осіб, діяли школа, церква та два ярмарки.",
          "In the 18th century the village belonged to the Protovchanska palanka of the Zaporozhian Sich and later was a volost centre. In 1886 it had 4,697 residents, a school, a church and two fairs.",
          "In de 18e eeuw hoorde het dorp bij de Protovtsjanska-palanka van de Zaporozjse Sitsj en later was het een volost-centrum. In 1886 woonden er 4.697 mensen, met een school, een kerk en twee jaarmarkten.",
          "esu-mohyliv",
        ),
        f(
          "Сьогодні Могилів — адміністративний центр громади з 12 населених пунктів. За паспортом громади на 1 січня 2021 року в самому селі було 3 362 мешканці. Громаду утворено 28 серпня 2015 року.",
          "Today Mohyliv is the administrative centre of a community of 12 settlements. The community passport lists 3,362 residents in the village on 1 January 2021. The community was formed on 28 August 2015.",
          "Vandaag is Mohyliv het bestuurlijk centrum van een gemeente met 12 plaatsen. Het gemeentepaspoort telt 3.362 inwoners in het dorp op 1 januari 2021. De gemeente ontstond op 28 augustus 2015.",
          "wiki-hromada",
        ),
      ]),
      sec("quarters", "Кутки", "Quarters", "Wijken", [
        f(
          "Селище — найдавніший куток. Сиротівка й Аршава — давні хутори, що злилися з селом. На Сиротівці була «червона школа». Гулидівщина, Проданівщина, Шашківщина, Павликівщина і Ковалівка — назви родових місцин.",
          "Selyshche is the oldest quarter. Syrotivka and Arshava are old hamlets that grew into the village; Syrotivka had the 'red school'. Hulydivshchyna, Prodanivshchyna, Shashkivshchyna, Pavlykivshchyna and Kovalivka are names of old family lands.",
          "Selysjtsje is de oudste wijk. Syrotivka en Arsjava zijn oude gehuchten die met het dorp zijn vergroeid; op Syrotivka stond de 'rode school'. Hoelydivsjtsjyna, Prodanivsjtsjyna, Sjasjkivsjtsjyna, Pavlykivsjtsjyna en Kovalivka zijn namen van oude familiegronden.",
          "book",
        ),
        f(
          "Дрюківка — колишній козацький зимівник. На мапі 1869 року це «хутір Дрюківка». Тепер тут винарня «Дрюківські вина». Ці кутки не є окремими селами.",
          "Driukivka is a former Cossack winter camp, marked as 'Driukivka farmstead' on an 1869 map. The «Дрюківські вина» winery stands there now. These quarters are not separate villages.",
          "Drjoekivka is een voormalig kozakkenwinterverblijf, op een kaart van 1869 aangeduid als hoeve Drjoekivka. Hier staat nu wijnmakerij «Дрюківські вина». Deze wijken zijn geen aparte dorpen.",
          "book",
        ),
      ]),
      sec("sights", "Пам'ятки і природа", "Landmarks and nature", "Bezienswaardigheden en natuur", [
        f(
          "Біля села збереглися вали Української укріпленої лінії — редути початку XVIII століття, пам'ятка національного значення — і кургани доби бронзи.",
          "Ramparts of the Ukrainian fortified line survive near the village: early 18th-century redoubts, a national heritage site, together with Bronze Age burial mounds.",
          "Bij het dorp liggen wallen van de Oekraïense verdedigingslinie: redoutes uit het begin van de 18e eeuw, een nationaal monument, en grafheuvels uit de bronstijd.",
          "wiki-mohyliv",
        ),
        f(
          "Оріль тут звивиста, з лиманами й старицями. Поруч озеро Біловід — місце, де колись текла річка. Є дубовий гай і дитячий табір імені Володі Дубініна в сосновому лісі, від 1972 року.",
          "Here the Oril winds among lagoons and old channels. Nearby is Lake Bilovid, a place where the river once flowed. There is an oak grove and the Volodia Dubynin children's camp in a pine forest, opened in 1972.",
          "Hier meandert de Oril tussen lagunes en oude armen. Dichtbij ligt het meer Bilovid, waar de rivier ooit stroomde. Er is een eikenbos en sinds 1972 het kinderkamp Volodja Doebinin in een dennenbos.",
          "esu-mohyliv",
        ),
        f(
          "Герб громади затверджено 14 листопада 2018 року: срібна ламана балка у вигляді редуту і три проліски. Балка нагадує вали Української лінії, проліски — луки, степ і три води: Оріль, Біловід і канал.",
          "The community arms were approved on 14 November 2018: a silver zigzag bar in the shape of a redoubt and three squills. The bar recalls the ramparts of the Ukrainian line; the flowers stand for meadows, steppe and three waters: the Oril, Bilovid and the canal.",
          "Het gemeentewapen is op 14 november 2018 vastgesteld: een zilveren zigzagbalk in de vorm van een redoute en drie sneeuwklokjes. De balk herinnert aan de Oekraïense linie; de bloemen staan voor weiden, steppe en drie wateren: de Oril, Bilovid en het kanaal.",
          "wiki-hromada",
        ),
        f(
          "2019 року на агрофестивалі «Я-гідний» молодь висадила кущі самшиту у формі тризуба. Композицію занесено до Книги рекордів України.",
          "At the 2019 «Я-гідний» agro-festival young people planted boxwood in the shape of the trident. The planting was entered in Ukraine's Book of Records.",
          "Op het agrofestival «Я-гідний» van 2019 plantten jongeren een buxus in de vorm van de drietand. De aanplant kwam in het Oekraïense recordboek.",
          "yt-boxwood",
        ),
      ]),
      sec("school", "Школа", "School", "School", [
        f(
          "Могилівський ліцей імені І. М. Шишканя — опорний заклад із початковою школою та гімназією. Адреса: вул. Костичева, 1А. Телефон (05690) 2-41-16. Сайт mogiliv.klasna.com.",
          "Mohyliv Lyceum named after I. M. Shyshkan is a hub school with a primary school and a gymnasium. Address: Kostycheva St 1A. Phone (05690) 2-41-16. Site: mogiliv.klasna.com.",
          "Het lyceum I. M. Sjysjkan van Mohyliv is een steunpuntschool met basisschool en gymnasium. Adres: Kostytsjeva 1A. Telefoon (05690) 2-41-16. Site: mogiliv.klasna.com.",
          "aikom",
        ),
        f(
          "Шкільне лісництво заснував 1970 року вчитель біології та географії Олексій Панасович Вівташ: 20 га лісу, 2 га розсадника, заказник лікарських рослин. З 1987 по 2017 рік його вела Тамара Володимирівна Назаренко. 2001 року школа посіла 1 місце на Всеукраїнському зльоті учнівських лісництв.",
          "Biology and geography teacher Oleksii Panasovych Vivtash founded the school forestry in 1970: 20 ha of forest, a 2 ha nursery and a medicinal-plant reserve. Tamara Volodymyrivna Nazarenko led it from 1987 to 2017. In 2001 the school took first place at the national rally of school forestries.",
          "Leraar biologie en aardrijkskunde Oleksij Panasovytsj Vivtasj stichtte de schoolbosbouw in 1970: 20 ha bos, 2 ha kwekerij en een kruidenreservaat. Tamara Volodymyivna Nazarenko leidde die van 1987 tot 2017. In 2001 werd de school eerste op de landelijke bijeenkomst van schoolbosbouwen.",
          "forestry",
        ),
      ]),
      sec("care", "Медицина і безпека", "Care and safety", "Zorg en veiligheid", [
        f(
          "Нову амбулаторію загальної практики-сімейної медицини відкрито 5 серпня 2021 року: два сімейні лікарі, окремий вхід для батьків із дітьми, кабінет щеплень.",
          "A new family-medicine clinic opened on 5 August 2021: two family doctors, a separate entrance for parents with children and a vaccination room.",
          "Een nieuwe huisartsenpraktijk opende op 5 augustus 2021: twee huisartsen, een aparte ingang voor ouders met kinderen en een vaccinatiekamer.",
          "yt-clinic",
        ),
        f(
          "У селі працює геріатричний пансіонат. Найближча лікарня — Царичанська центральна, вул. Царичанська, 134А, телефон (05690) 3-21-76.",
          "The village has a geriatric boarding home. The nearest hospital is Tsarychanka Central Hospital, Tsarychanska St 134A, phone (05690) 3-21-76.",
          "In het dorp is een geriatrisch pension. Het dichtstbijzijnde ziekenhuis is het centrale ziekenhuis van Tsarytsjanka, Tsarytsjanska 134A, telefoon (05690) 3-21-76.",
          "hospital",
        ),
      ]),
      sec("faith", "Храми", "Churches", "Kerken", [
        f(
          "Свято-Воскресенський храм стоїть на вулиці Панікахи. Священник Гавриїл Коробчанський служив у церкві села в 1907–1917 роках.",
          "The Holy Resurrection Church stands on Panikakha Street. Priest Havryil Korobchanskyi served the village church in 1907–1917.",
          "De Heilig-Opstandingskerk staat aan de Panikacha-straat. Priester Havryil Korobtsjansky diende de dorpskerk in 1907–1917.",
          "esu-mohyliv",
        ),
        f(
          "Храм ікони Божої Матері «Семистрільна» (вул. Центральна, 63-В) закладено 2016 року й освячено 28 вересня 2021 року.",
          "The church of the 'Seven Arrows' icon of the Mother of God (Tsentralna St 63-V) was founded in 2016 and consecrated on 28 September 2021.",
          "De kerk van de icoon 'Zevenpijlige' (Tsentralna 63-V) werd in 2016 gesticht en op 28 september 2021 gewijd.",
          "uoc-seven",
        ),
        f(
          "Церква «Нове Життя» (християни віри євангельської) працює в Могилеві. 11 серпня 2024 року в колишній лікарні відкрито Дім молитви і ветеранський центр для реабілітації військових та їхніх сімей.",
          "The «Нове Життя» Evangelical church works in Mohyliv. On 11 August 2024 a House of Prayer and a veterans' centre for the rehabilitation of soldiers and their families opened in the former hospital.",
          "De evangelische kerk «Нове Життя» werkt in Mohyliv. Op 11 augustus 2024 openden in het voormalige ziekenhuis een gebedshuis en een veteranencentrum voor de revalidatie van militairen en hun gezinnen.",
          "chve-mohyliv",
        ),
      ]),
      sec("farms", "Господарства", "Farms and makers", "Bedrijven", [
        f(
          "Насіннєвий завод MAS Seeds Україна (у селі його звуть «Майсадур») стоїть на вул. Луганській, 50. Французька кооперативна група Maïsadour збудувала його 2010 року; другу чергу введено 27 серпня 2014 року. Завод доробляє насіння кукурудзи, соняшнику й ріпаку.",
          "The MAS Seeds Ukraine plant (villagers call it 'Maisadur') stands at Luhanska St 50. The French cooperative Maïsadour built it in 2010; the second phase opened on 27 August 2014. It finishes maize, sunflower and rapeseed seed.",
          "De zaadfabriek MAS Seeds Oekraïne (in het dorp 'Majsadoer') staat aan Loehanska 50. De Franse coöperatie Maïsadour bouwde haar in 2010; de tweede fase ging op 27 augustus 2014 open. Ze bewerkt zaad van maïs, zonnebloem en koolzaad.",
          "masseeds",
        ),
        f(
          "Кооператив «Перший ягідний» (вул. Центральна, 58А) створено 2017 року за ініціативою Андрія Оселедця: малина, полуниця, ожина, лохина та інші ягоди, близько 30 га і 12 виробників. Телефон +38 067 397 38 63. Фестиваль ягід проходив 21 вересня 2019 року.",
          "The «Перший ягідний» cooperative (Tsentralna St 58A) was founded in 2017 on the initiative of Andrii Oseledets: raspberries, strawberries, blackberries, blueberries and other berries, about 30 ha and 12 growers. Phone +38 067 397 38 63. A berry festival was held on 21 September 2019.",
          "Coöperatie «Перший ягідний» (Tsentralna 58A) ontstond in 2017 op initiatief van Andrij Oseledets: frambozen, aardbeien, bramen, blauwe bessen en andere vruchten, circa 30 ha en 12 telers. Telefoon +38 067 397 38 63. Het bessenfestival was op 21 september 2019.",
          "exo-berries",
        ),
        f(
          "Винарня «Дрюківські вина» Юрія Колесника (вул. Приорільська, 7) робить крафтові сухі вина. Дегустації — п'ятницею, суботою і неділею за записом. Телефони +380 67 561 36 69 і +380 99 366 08 62.",
          "Yurii Kolesnyk's «Дрюківські вина» winery (Pryorilska St 7) makes craft dry wines. Tastings are on Friday, Saturday and Sunday by appointment. Phones +380 67 561 36 69 and +380 99 366 08 62.",
          "Wijnmakerij «Дрюківські вина» van Joerij Kolesnyk (Pryorilska 7) maakt ambachtelijke droge wijnen. Proeverijen zijn op vrijdag, zaterdag en zondag op afspraak. Telefoon +380 67 561 36 69 en +380 99 366 08 62.",
          "wine-site",
        ),
        f(
          "ПП «Сирота» (вул. Приорільська, 30) виробляє і переробляє молоко. Телефони +38 067 719 45 50 і +38 050 971 57 00.",
          "«Сирота» (Pryorilska St 30) produces and processes milk. Phones +38 067 719 45 50 and +38 050 971 57 00.",
          "«Сирота» (Pryorilska 30) produceert en verwerkt melk. Telefoon +38 067 719 45 50 en +38 050 971 57 00.",
          "syrota",
        ),
      ]),
      sec("sport", "Футбол", "Football", "Voetbal", [
        f(
          "Команда «Оріон» (Могилів) утретє виграла міжрайонний турнір «Колос Приорілля» 2016 року. Нагородження відбулося 12 листопада в Петриківці. Поруч грали команди Царичанського, Петриківського та Магдалинівського районів.",
          "«Оріон» of Mohyliv won the inter-district tournament «Kolos Pryorillia» for the third time in 2016. The awards were held on 12 November in Petrykivka. Teams from the Tsarychanka, Petrykivka and Magdalynivka districts played.",
          "«Оріон» uit Mohyliv won in 2016 voor de derde keer het toernooi «Kolos Pryorillja». De prijsuitreiking was op 12 november in Petrykivka. Er speelden teams uit de districten Tsarytsjanka, Petrykivka en Magdalynivka.",
          "exo-kolos",
        ),
      ]),
    ],
    videos: [
      v("Проморолик Могилівської громади", "A short film of the Mohyliv community", "Een korte film van de gemeente Mohyliv", "https://www.youtube.com/watch?v=jnY4TR3L8Yg"),
      v("Леся Степовичка про книгу «Могилів наш козацький»", "Lesia Stepovychka on the book about Mohyliv", "Lesja Stepovytsjka over het boek over Mohyliv", "https://www.youtube.com/watch?v=Ah0YkU72Fvg"),
      v("Презентація книги в Укрінформі", "The book presented at Ukrinform", "Boekpresentatie bij Oekrinform", "https://www.youtube.com/watch?v=P22ftYOXCLQ"),
      v("Село Могилів з висоти", "The village from above", "Het dorp van bovenaf", "https://www.youtube.com/watch?v=35FHin9LhKw"),
      v("Біловід — озеро, де колись текла Оріль", "Bilovid, a lake where the Oril once flowed", "Bilovid, een meer waar de Oril ooit stroomde", "https://www.youtube.com/watch?v=_0jaUxNy3kw"),
      v("Нова амбулаторія", "The new clinic", "De nieuwe praktijk", "https://www.youtube.com/watch?v=89xbExE_F8I"),
      v("Самшитовий тризуб", "The boxwood trident", "De buxus-drietand", "https://www.youtube.com/watch?v=x2vnDKAMwJc"),
    ],
    links: [
      link("Сайт громади", "Community website", "Gemeentesite", "https://mogylivskaotg.gov.ua/"),
      link("Facebook громади", "Community on Facebook", "Gemeente op Facebook", "https://www.facebook.com/hromada.mohyliv"),
      link("Книга про село (PDF)", "The village book (PDF)", "Het dorpsboek (PDF)", "https://lira.dp.ua/pdf/mogil%D1%96v-nash-kozaczkij.pdf"),
      link("Канал «Голоси Приорілля»", "The channel", "Het kanaal", ch),
    ],
  },
  {
    slug: "syrotivka",
    name: tx("Сиротівка", "Syrotivka", "Syrotivka"),
    kind: "quarter",
    group: "mohyliv",
    lead: tx(
      "Куток Могилева, колишній хутір, що злився з селом. Окремим населеним пунктом не є.",
      "A quarter of Mohyliv, a former hamlet that grew into the village. It is not a separate settlement.",
      "Een wijk van Mohyliv, een voormalig gehucht dat met het dorp is vergroeid. Geen aparte plaats.",
    ),
    chips: [tx("Куток села Могилів", "A quarter of Mohyliv", "Een wijk van Mohyliv")],
    sections: [
      sec("place", "Що це за місце", "What this place is", "Wat deze plaats is", [
        f(
          "У книзі «Могилів наш козацький» Феодосій Шандиба називає Сиротівку серед давніх хуторів, які заселяли козаки і які згодом стали кутками одного села. Поруч згадуються Аршава і Селище — найдавніший куток.",
          "In the book «Могилів наш козацький» Feodosii Shandyba names Syrotivka among the old hamlets settled by Cossacks, which later became quarters of one village. He also names Arshava and Selyshche, the oldest quarter.",
          "In het boek «Могилів наш козацький» noemt Feodosij Sjandyba Syrotivka bij de oude gehuchten die kozakken bewoonden en die later wijken van één dorp werden. Hij noemt ook Arsjava en Selysjtsje, de oudste wijk.",
          "book",
        ),
        f(
          "На Сиротівці була «червона школа». Окремої сторінки в реєстрі населених пунктів цей куток не має: шукайте його на сторінці Могилева.",
          "Syrotivka had the 'red school'. The quarter has no separate entry in the register of settlements: look for it on the Mohyliv page.",
          "Op Syrotivka stond de 'rode school'. De wijk heeft geen eigen regel in het register van plaatsen: zoek haar op de pagina van Mohyliv.",
          "book",
        ),
      ]),
    ],
    videos: [],
    links: [link("Сторінка Могилева", "Mohyliv page", "Pagina Mohyliv", "/villages/mohyliv/")],
  },
  {
    slug: "driukivka",
    name: tx("Дрюківка", "Driukivka", "Drjoekivka"),
    kind: "quarter",
    group: "mohyliv",
    lead: tx(
      "Куток Могилева на місці козацького зимівника. Тут працює винарня «Дрюківські вина».",
      "A quarter of Mohyliv on the site of a Cossack winter camp. The «Дрюківські вина» winery works here.",
      "Een wijk van Mohyliv op de plek van een kozakkenwinterverblijf. Hier werkt wijnmakerij «Дрюківські вина».",
    ),
    chips: [
      tx("Куток села Могилів", "A quarter of Mohyliv", "Een wijk van Mohyliv"),
      tx("вул. Приорільська, 7", "Pryorilska St 7", "Pryorilska 7"),
    ],
    sections: [
      sec("place", "Зимівник і винарня", "The winter camp and the winery", "Het winterverblijf en de wijnmakerij", [
        f(
          "На мапі 1869 року позначено «хутір Дрюківка». У книзі про село це колишній козацький зимівник, тепер куток Могилева, а не окреме село.",
          "An 1869 map marks 'Driukivka farmstead'. In the village book it is a former Cossack winter camp, now a quarter of Mohyliv, not a separate village.",
          "Op een kaart van 1869 staat 'hoeve Drjoekivka'. In het dorpsboek is het een voormalig kozakkenwinterverblijf, nu een wijk van Mohyliv en geen apart dorp.",
          "book",
        ),
        f(
          "Юрій Колесник вирощує виноград і робить сухі вина сортів Каберне, Рислінг, Ркацителі, Мускат Оттонель, Цитронний Магарача та інших. Дегустації щоп'ятниці, щосуботи й щонеділі за записом. Телефони +380 67 561 36 69 і +380 99 366 08 62. Сайт driukivskivyna.com.",
          "Yurii Kolesnyk grows grapes and makes dry wines from Cabernet, Riesling, Rkatsiteli, Muscat Ottonel, Citronny Magarach and other varieties. Tastings are Friday, Saturday and Sunday by appointment. Phones +380 67 561 36 69 and +380 99 366 08 62. Site: driukivskivyna.com.",
          "Joerij Kolesnyk teelt druiven en maakt droge wijnen van Cabernet, Riesling, Rkatsiteli, Muscat Ottonel, Citronny Magaratsj en andere rassen. Proeverijen zijn vrijdag, zaterdag en zondag op afspraak. Telefoon +380 67 561 36 69 en +380 99 366 08 62. Site: driukivskivyna.com.",
          "epravda-wine",
        ),
      ]),
    ],
    videos: [
      v(
        "Козацька садиба і виноградник: сюжети ДніпроTV",
        "A Cossack homestead and a vineyard, DniproTV",
        "Een kozakkenhoeve en een wijngaard, DniproTV",
        "https://dnipro.tv/projects/vidchui-dnipro/kozatska-istoriia-stara-sadyba-i-vynohradnyk-ekskursiia-vynorobneiu-na-dnipropetrovshchyni/",
      ),
    ],
    links: [
      link("Сайт винарні", "Winery website", "Site van de wijnmakerij", "https://driukivskivyna.com/"),
      link("Сторінка Могилева", "Mohyliv page", "Pagina Mohyliv", "/villages/mohyliv/"),
    ],
  },
  {
    slug: "hulydivshchyna",
    name: tx("Гулидівщина", "Hulydivshchyna", "Hoelydivsjtsjyna"),
    kind: "quarter",
    group: "mohyliv",
    lead: tx(
      "Не окреме село, а куток Могилева. Назва зберегла давню родову місцину.",
      "Not a separate village, but a quarter of Mohyliv. The name keeps an old family place.",
      "Geen apart dorp, maar een wijk van Mohyliv. De naam bewaart een oude familieplek.",
    ),
    chips: [tx("Куток села Могилів", "A quarter of Mohyliv", "Een wijk van Mohyliv")],
    sections: [
      sec("place", "Назва", "The name", "De naam", [
        f(
          "Феодосій Шандиба в книзі «Могилів наш козацький» згадує Гулидівщину серед кутків села разом із Проданівщиною, Шашківщиною, Павликівщиною і Ковалівкою. Це назви хуторів, які злилися з Могилевом. Написання «Гулибдівщина» — розмовне; у книзі — Гулидівщина.",
          "In «Могилів наш козацький» Feodosii Shandyba lists Hulydivshchyna among the village quarters, with Prodanivshchyna, Shashkivshchyna, Pavlykivshchyna and Kovalivka. They are names of hamlets that merged into Mohyliv. The spelling 'Hulybdivshchyna' is the spoken form; the book uses Hulydivshchyna.",
          "In «Могилів наш козацький» noemt Feodosij Sjandyba Hoelydivsjtsjyna bij de wijken, samen met Prodanivsjtsjyna, Sjasjkivsjtsjyna, Pavlykivsjtsjyna en Kovalivka. Het zijn namen van gehuchten die in Mohyliv zijn opgegaan. De spelling 'Hoelybdivsjtsjyna' is spreektaal; het boek schrijft Hoelydivsjtsjyna.",
          "book",
        ),
      ]),
    ],
    videos: [],
    links: [link("Сторінка Могилева", "Mohyliv page", "Pagina Mohyliv", "/villages/mohyliv/")],
  },
];
