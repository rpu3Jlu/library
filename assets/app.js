(()=>{var y=(n,a=document)=>a.querySelector(n),H=(n,a=document)=>Array.from(a.querySelectorAll(n));var M=[{id:"economics",subject:"economics",ru:"Экономика",uz:"Iqtisodiyot",icon:"chart",subs:["finance","insurance","management","marketing","economic history","macroeconomics","microeconomics"]},{id:"programming",subject:"computer programming",ru:"Программирование",uz:"Dasturlash",icon:"code",subs:["information technology","management information systems","python","javascript","algorithms","databases"]},{id:"law",subject:"law",ru:"Право",uz:"Huquq",icon:"scale",subs:["constitutional law","civil law","criminal law","international law","conflict of laws","comparative law","maritime law","jurisprudence","political science"]}],$n=[{code:"rus",ru:"Русский",uz:"Rus tili"},{code:"uzb",ru:"Узбекский",uz:"O'zbek tili"},{code:"eng",ru:"Английский",uz:"Ingliz tili"},{code:"ger",ru:"Немецкий",uz:"Nemis tili"}],wn=["textbook","lectures","monograph","journal","collection","laws","business","popular","stories","guide"],Q=Object.freeze({pageSize:20,debounceMs:400,minQueryLength:3,defaultFullOnly:!0,minYear:1450});var yt={"about.badge":"Указ Петра I","about.f1k":"Девиз","about.f1v":"Hic tuta perennat — «Здесь в безопасности пребывает»","about.f2k":"Кампусы","about.f2v":"Васильевский остров и Петергоф","about.f3k":"Библиотека","about.f3v":"Научная библиотека им. М. Горького","about.f4k":"Филиал","about.f4v":"Ташкент, Узбекистан","about.kicker":"Об университете","about.p1":"СПбГУ ведёт свою историю от указа Петра I 1724 года, по которому вместе с Академией наук были учреждены университет и гимназия. Сегодня это один из ведущих классических университетов России.","about.p2":"Сердце университета — здание Двенадцати коллегий на Васильевском острове, крупнейший памятник петровского барокко, построенный в 1722–1744 годах по проекту Доменико Трезини. Основные кампусы расположены на Васильевском острове и в Петергофе.","about.p3":"Университет объединяет 24 факультета и института, более 32 тысяч студентов и научные школы мирового уровня — от математики и физики до экономики и права.","about.title":"Санкт-Петербургский государственный университет","act.archive":"Открыть на archive.org","act.continue":"Продолжить","act.details":"Подробнее","act.detailsOf":"Подробнее о книге","act.fragment":"Фрагмент на Open Library","act.ol":"Открыть на Open Library","act.openPdf":"Открыть PDF","act.pdf":"Скачать PDF","act.read":"Читать","act.readFree":"Читать бесплатно","badge.fragment":"Только фрагмент","badge.full":"Полная книга","badge.local":"Фонд института","badge.none":"Нет эл. версии","badge.pdf":"PDF · {n} стр.","branch.addr":"ул. Шахрисабз, 16 · м. «Ойбек»","branch.bach":"Бакалавриат","branch.credit":"Фото: © СПбГУ, spbu.ru и econ.spbu.ru","branch.cta":"Сайт филиала","branch.kicker":"Филиал в Узбекистане","branch.mag":"Магистратура","branch.note":"Программы — по данным сайта tashkent.spbu.ru (ноябрь 2026). Условия приёма уточняйте на сайте филиала.","branch.p":"Первый филиал СПбГУ за рубежом открылся в Ташкенте в 2023 году. Обучение ведётся на русском языке по программам Санкт-Петербургского университета, выпускники получают диплом СПбГУ. Направления филиала — экономика, программирование и право — совпадают с разделами нашей библиотеки.","branch.photo1":"Филиал СПбГУ в Ташкенте: начало занятий, октябрь 2023","branch.photo2":"Филиал СПбГУ в Ташкенте, 2023","branch.photo3":"«Молодёжный диалог» в филиале, август 2023","branch.since":"С 2023 года","branch.title":"Филиал СПбГУ в Ташкенте","c.addr":"Адрес","c.hours":"Поступление","c.mail":"Эл. почта","c.phone":"Телефон","c.site":"Сайт","cat.crumb":"Каталог","cat.desc":"Фонд института и книги Open Library. Поиск по названию, автору и тексту страниц — на русском, узбекском и английском, кириллицей или латиницей.","cat.genres":"Жанры","cat.subs":"Темы","cat.title":"Каталог книг","cont.title":"Продолжить чтение","contact.kicker":"Контакты","contact.sub":"Адреса, телефоны и соцсети университета в Санкт-Петербурге и филиала в Ташкенте.","contact.title":"Как с нами связаться","doc.title":"Электронная библиотека СПбГУ","empty.fullOff":"Показать книги с ограниченным доступом","empty.reset":"Сбросить фильтры","empty.text":"Попробуйте изменить запрос:","empty.tip1":"проверьте написание или используйте более общее слово;","empty.tip2":"введите английское название — в Open Library больше всего книг на английском;","empty.tip3":"расширьте диапазон лет или выберите «Все языки».","empty.tipScript":"пишите кириллицей или латиницей — поиск понимает оба варианта;","empty.title":"Ничего не найдено","err.badKey":"Некорректный идентификатор книги.","err.http":"Open Library вернул ошибку. Повторите попытку.","err.network":"Не удалось связаться с Open Library. Проверьте интернет или повторите позже.","err.notFound":"Книга не найдена в Open Library.","err.offline":"Нет подключения к интернету. Проверьте сеть и повторите попытку.","err.parse":"Open Library прислал некорректный ответ.","err.partial":"Книги из Open Library не загрузились. Ниже — результаты из фонда института.","err.rateLimited":"Слишком много запросов к Open Library. Подождите минуту и повторите.","err.retry":"Повторить","err.server":"Сервис Open Library временно недоступен. Повторите попытку позже.","err.timeout":"Open Library не ответил за 10 секунд. Попробуйте ещё раз чуть позже.","err.title":"Не удалось загрузить книги","err.unknown":"Что-то пошло не так. Повторите попытку.","f.about":"Учебный проект электронной библиотеки для студентов и абитуриентов: книги по экономике, программированию и праву в свободном доступе.","f.disclaimer":"Неофициальный учебный проект, не является ресурсом СПбГУ. Официальный сайт — spbu.ru","f.field":"Искать в","f.from":"с","f.full":"Только полные книги","f.fullHint":"Можно читать целиком","f.ia":"Полные тексты — Internet Archive","f.lang":"Язык книги","f.langAll":"Все языки","f.ol":"Данные о книгах предоставлены","f.photos":"Фото","f.reset":"Сбросить","f.sections":"Разделы","f.sort":"Сортировка","f.source":"Источник","f.to":"по","f.toggle":"Фильтры","f.type":"Тип издания","f.typeNote":"Тип издания указан только у книг фонда института, поэтому книги Open Library скрыты.","f.years":"Годы издания","fame.1d":"История университета начинается с указа 1724 года об учреждении Академии наук вместе с университетом и гимназией.","fame.1t":"Указ Петра I","fame.2d":"Профессор университета Дмитрий Менделеев открыл периодический закон химических элементов.","fame.2t":"Периодический закон","fame.3d":"В 1896 году на территории университета Александр Попов публично продемонстрировал передачу радиосигнала.","fame.3t":"Рождение радио","fame.4d":"Здесь учились Иван Павлов, Лев Ландау, Николай Семёнов, Александр Прохоров, Алексей Екимов, а также экономисты Василий Леонтьев и Леонид Канторович.","fame.4t":"Нобелевские лауреаты","fame.5d":"Выпускник университета Станислав Смирнов в 2010 году получил высшую награду в математике.","fame.5t":"Филдсовская премия","fame.6d":"Команды СПбГУ неоднократно побеждали на чемпионате мира по программированию ICPC.","fame.6t":"Чемпионы ICPC","fame.kicker":"Чем знаменит","fame.sub":"Здесь делали открытия, которые изменили науку, а выпускники университета получали высшие мировые награды.","fame.title":"Три века открытий","field.all":"Везде","field.author":"Авторе","field.subject":"Теме","field.title":"Названии","genre.economics.desc":"Микро- и макроэкономика, финансы, менеджмент и финансовая грамотность.","genre.law.desc":"Теория государства и права, гражданское, уголовное, конституционное и международное право.","genre.programming.desc":"Языки программирования, алгоритмы, структуры данных и базы данных.","genres.all":"Все книги","genres.all.d":"Фонд института и книги Open Library по всем разделам в одном каталоге.","genres.hint":"Листайте вбок","genres.kicker":"Жанры","genres.local":"В фонде института: {n}","genres.ol":"+ книги Open Library","genres.sub":"Листайте разделы колесом мыши, перетаскиванием или свайпом и открывайте нужный жанр.","genres.title":"Выберите, что почитать","hero.badge":"Основан в 1724 году · Один из старейших университетов России","hero.cta.catalog":"Каталог книг","hero.cta.genres":"Жанры","hero.cta.why":"Почему СПбГУ","hero.popular":"Популярное:","hero.sub":"Книги по экономике, программированию и праву: фонд института и тысячи книг из Open Library. Читайте онлайн бесплатно — на русском, узбекском и английском.","hero.title":"Электронная библиотека <em>СПбГУ</em>","hit.chapter":"гл. {n}","hit.page":"стр. {n}","lang.group":"Язык сайта","level.beg":"Начальный","level.mid":"Средний","logo.sub":"Электронная библиотека","map.title":"Карта","map.y":"Яндекс Карты","md.chapters":"Глав","md.close":"Закрыть","md.desc":"Описание","md.descErr":"Не удалось загрузить описание.","md.editions":"Изданий","md.hits":"Найдено по запросу","md.langs":"Язык","md.less":"Свернуть","md.level":"Уровень","md.more":"Показать полностью","md.noDesc":"Описание для этой книги в Open Library пока не добавлено.","md.pages":"Страниц","md.pagesTitle":"Страницы","md.source":"Источник данных: Open Library","md.subjects":"Темы","md.toc":"Содержание","md.type":"Тип","md.year":"Первое издание","meta.noAuthor":"Автор не указан","meta.noYear":"Год не указан","nav.catalog":"Каталог","nav.contacts":"Контакты","nav.home":"Главная","nav.menu":"Меню","new.all":"Весь фонд","new.kicker":"Новые поступления","new.sub":"Учебники, монографии и научные журналы. Откройте книгу и листайте страницы прямо на сайте.","new.title":"Новые книги в фонде института","note.fragment":"Только ознакомительный фрагмент. Полную версию Open Library выдаёт по своим правилам, обычно после регистрации.","note.full":"Полный текст в общественном достоянии: читайте прямо на сайте или скачайте PDF из Internet Archive.","note.local":"Книга из фонда института — доступна полностью: читайте на сайте или скачайте PDF.","note.localPdf":"Ознакомительный фрагмент из фонда института ({n} стр.): обложка, титульный лист и содержание. Листайте на сайте или скачайте PDF.","note.none":"Электронной версии нет — доступны только сведения о книге.","photo.cap1":"Здание Двенадцати коллегий — главное здание университета","photo.cap2":"Университетская набережная на Неве","photo.cap3":"Университетская набережная","prog.china":"Современный Китай","prog.ibde":"Международный бизнес в цифровой экономике","prog.iede":"Международное предпринимательство в цифровой экономике","prog.mpl":"Международное частное право","prog.pit":"Программирование и информационные технологии","rd.back":"Вернуться в каталог","rd.bigger":"Увеличить шрифт","rd.chapter":"Глава {i} из {n}","rd.close":"Закрыть читалку","rd.end":"Вы дочитали книгу до конца!","rd.fit":"По ширине","rd.fragmentNote":"Ознакомительный фрагмент: {n} стр. Полный текст книги — в библиотеке института.","rd.iaFallback":"Книга Internet Archive","rd.iaNote":"Книга в общественном достоянии. Текст предоставлен Internet Archive.","rd.loading":"Загружаем книгу из Internet Archive…","rd.next":"Следующая глава","rd.nextPage":"Следующая страница","rd.page":"Стр. {i} из {n}","rd.pdfHint":"Если PDF не отображается (так бывает на телефонах), нажмите «Открыть PDF» или переключитесь на «Страницы».","rd.prev":"Предыдущая глава","rd.prevPage":"Предыдущая страница","rd.smaller":"Уменьшить шрифт","rd.thumbs":"Страницы","rd.toc":"Содержание","rd.view":"Режим просмотра","rd.viewPages":"Страницы","rd.viewPdf":"PDF","rd.zoomIn":"Увеличить","rd.zoomOut":"Уменьшить","res.found":"Найдено: {n}","res.fullNote":"Показаны только полные книги. Это в основном издания в общественном достоянии, поэтому новых книг среди них мало.","res.loadingMore":"Загружаем…","res.more":"Показать ещё","res.searching":"Ищем книги…","res.showAll":"Показать все книги","res.shown":"Показано {a} из {b}","res.split":"фонд института — {a}, Open Library — {b}","res.uzbNote":"Книг на узбекском языке в Open Library пока мало. Попробуйте искать без фильтра языка или на русском и английском. Все книги фонда института доступны на узбекском.","search.all":"Все результаты","search.btn":"Найти","search.didYouMean":"Возможно, вы искали:","search.inText":"Найдено в тексте","search.label":"Поиск книг","search.min":"Введите не меньше {n} символов","search.none":"Ничего не нашлось. Попробуйте другое слово или английское название.","search.ph":"Название, автор или тема — например, «Python» или «Адам Смит»","search.ph.short":"Название, автор или тема","shelf.count":"В Open Library: {n}","shelf.empty":"Под выбранные фильтры книг не нашлось.","shelf.seeAll":"Смотреть все",skip:"Перейти к содержимому","social.title":"Мы в соцсетях","sort.new":"Сначала новые","sort.old":"Сначала старые","sort.rel":"По релевантности","sort.title":"По названию","spb.addr":"199034, Санкт-Петербург, Университетская наб., д. 7–9","src.all":"Все источники","src.local":"Фонд института","src.ol":"Open Library","stat.1":"год основания","stat.2":"лет истории","stat.3":"факультета и института","stat.4":"студентов","sub.all":"Все темы","subj.algorithms":"Алгоритмы","subj.civil law":"Гражданское право","subj.comparative law":"Сравнительное правоведение","subj.computer networks":"Компьютерные сети","subj.conflict of laws":"Международное частное право","subj.constitutional law":"Конституционное право","subj.criminal law":"Уголовное право","subj.databases":"Базы данных","subj.economic history":"История экономики","subj.finance":"Финансы","subj.information technology":"Информационные технологии","subj.insurance":"Страхование","subj.international law":"Международное право","subj.javascript":"JavaScript","subj.jurisprudence":"Теория и философия права","subj.macroeconomics":"Макроэкономика","subj.management":"Менеджмент","subj.management information systems":"Информационные системы","subj.maritime law":"Морское право","subj.marketing":"Маркетинг","subj.microeconomics":"Микроэкономика","subj.notary":"Нотариат","subj.political science":"Политология","subj.python":"Python","subj.society":"Общество","tab.spb":"Санкт-Петербург","tab.tas":"Ташкент","tas.addr":"Ташкент, Мирабадский район, ул. Шахрисабз, 16 (ст. метро «Ойбек»)","tas.hours":"Сроки и список документов — на tashkent.spbu.ru","theme.toggle":"Сменить тему","type.all":"Любой тип","type.business":"Деловая литература","type.collection":"Сборник трудов","type.guide":"Учебный материал","type.journal":"Научный журнал","type.laws":"Законодательство","type.lectures":"Курс лекций","type.monograph":"Монография","type.popular":"Научно-популярная","type.stories":"Сборник историй","type.textbook":"Учебник","why.1d":"Диплом одного из ведущих университетов России высоко ценят работодатели. Диплом ташкентского филиала признаётся в Узбекистане.","why.1t":"Престижный диплом","why.2d":"Фундаментальные исследования, научный парк, собственные журналы и преподаватели — признанные учёные.","why.2t":"Сильная научная школа","why.3d":"Высокий конкурс: в 2023 году средний балл ЕГЭ поступивших составил около 90 из 100. Вокруг — мотивированные и талантливые люди.","why.3t":"Сильная среда","why.4d":"Каждый год на обучение подают заявки абитуриенты примерно из 100 стран мира.","why.4t":"Международная среда","why.5d":"Филиал даёт образование по программам СПбГУ на русском языке — не уезжая из Узбекистана.","why.5t":"Учёба в Ташкенте","why.6d":"Учёба в Санкт-Петербурге — это жизнь среди музеев, театров и архитектуры мирового значения.","why.6t":"Город-музей","why.kicker":"Поступление","why.sub":"Шесть причин выбрать университет с трёхсотлетней историей.","why.title":"Почему стоит поступать в СПбГУ"};var vt={"about.badge":"Pyotr I farmoni","about.f1k":"Shior","about.f1v":"Hic tuta perennat — «Bu yerda omonlikda saqlanadi»","about.f2k":"Kampuslar","about.f2v":"Vasilyevskiy oroli va Petergof","about.f3k":"Kutubxona","about.f3v":"M. Gorkiy nomidagi ilmiy kutubxona","about.f4k":"Filial","about.f4v":"Toshkent, O'zbekiston","about.kicker":"Universitet haqida","about.p1":"SPbDU tarixi Pyotr I ning 1724-yildagi farmonidan boshlanadi: unga ko'ra Fanlar akademiyasi bilan birga universitet va gimnaziya ta'sis etilgan. Bugun u Rossiyaning yetakchi klassik universitetlaridan biridir.","about.p2":"Universitetning qalbi — Vasilyevskiy orolidagi O'n ikki kollegiya binosi. Bu 1722–1744-yillarda Domeniko Trezini loyihasi bo'yicha qurilgan Pyotr davri barokkosining eng yirik yodgorligidir. Asosiy kampuslar Vasilyevskiy orolida va Petergofda joylashgan.","about.p3":"Universitet 24 ta fakultet va institutni, 32 mingdan ortiq talabani hamda matematika va fizikadan tortib iqtisodiyot va huquqqacha jahon darajasidagi ilmiy maktablarni birlashtiradi.","about.title":"Sankt-Peterburg davlat universiteti","act.archive":"archive.org'da ochish","act.continue":"Davom ettirish","act.details":"Batafsil","act.detailsOf":"Kitob haqida batafsil","act.fragment":"Open Library'dagi parcha","act.ol":"Open Library'da ochish","act.openPdf":"PDF ochish","act.pdf":"PDF yuklab olish","act.read":"O'qish","act.readFree":"Bepul o'qish","badge.fragment":"Faqat parcha","badge.full":"To'liq kitob","badge.local":"Institut fondi","badge.none":"Elektron versiyasi yo'q","badge.pdf":"PDF · {n} bet","branch.addr":"Shahrisabz ko'chasi, 16 · «Oybek» metrosi","branch.bach":"Bakalavriat","branch.credit":"Suratlar: © SPbDU, spbu.ru va econ.spbu.ru","branch.cta":"Filial sayti","branch.kicker":"O'zbekistondagi filial","branch.mag":"Magistratura","branch.note":"Dasturlar — tashkent.spbu.ru sayti ma'lumotlariga ko'ra (2026-yil noyabr). Qabul shartlarini filial saytida aniqlang.","branch.p":"SPbDUning xorijdagi birinchi filiali 2023-yilda Toshkentda ochildi. Ta'lim rus tilida Sankt-Peterburg universiteti dasturlari asosida olib boriladi, bitiruvchilar SPbDU diplomini oladi. Filial yo'nalishlari — iqtisodiyot, dasturlash va huquq — kutubxonamiz bo'limlariga mos keladi.","branch.photo1":"SPbDU Toshkent filiali: mashg'ulotlar boshlanishi, 2023-yil oktabr","branch.photo2":"SPbDU Toshkent filiali, 2023","branch.photo3":"Filialda «Yoshlar muloqoti», 2023-yil avgust","branch.since":"2023-yildan","branch.title":"SPbDUning Toshkentdagi filiali","c.addr":"Manzil","c.hours":"Qabul","c.mail":"Elektron pochta","c.phone":"Telefon","c.site":"Sayt","cat.crumb":"Katalog","cat.desc":"Institut fondi va Open Library kitoblari. Nomi, muallifi va sahifalar matni bo'yicha qidiruv — rus, o'zbek va ingliz tillarida, kirill yoki lotin yozuvida.","cat.genres":"Janrlar","cat.subs":"Mavzular","cat.title":"Kitoblar katalogi","cont.title":"O'qishni davom ettirish","contact.kicker":"Aloqa","contact.sub":"Sankt-Peterburgdagi universitet va Toshkentdagi filialning manzillari, telefonlari va ijtimoiy tarmoqlari.","contact.title":"Biz bilan qanday bog'lanish mumkin","doc.title":"SPbDU elektron kutubxonasi","empty.fullOff":"Cheklangan kirishli kitoblarni ham ko'rsatish","empty.reset":"Filtrlarni tozalash","empty.text":"So'rovni o'zgartirib ko'ring:","empty.tip1":"imloni tekshiring yoki umumiyroq so'z ishlating;","empty.tip2":"inglizcha nomini kiriting — Open Library'da eng ko'p kitoblar ingliz tilida;","empty.tip3":"yillar oralig'ini kengaytiring yoki «Barcha tillar»ni tanlang.","empty.tipScript":"kirill yoki lotin yozuvida yozing — qidiruv ikkalasini ham tushunadi;","empty.title":"Hech narsa topilmadi","err.badKey":"Kitob identifikatori noto'g'ri.","err.http":"Open Library xatolik qaytardi. Qayta urinib ko'ring.","err.network":"Open Library bilan bog'lanib bo'lmadi. Internetni tekshiring yoki keyinroq urinib ko'ring.","err.notFound":"Kitob Open Library'da topilmadi.","err.offline":"Internetga ulanish yo'q. Tarmoqni tekshiring va qayta urinib ko'ring.","err.parse":"Open Library noto'g'ri javob yubordi.","err.partial":"Open Library kitoblari yuklanmadi. Quyida — institut fondidagi natijalar.","err.rateLimited":"Open Library'ga so'rovlar juda ko'p. Bir daqiqa kuting va qayta urinib ko'ring.","err.retry":"Qayta urinish","err.server":"Open Library xizmati vaqtincha ishlamayapti. Keyinroq urinib ko'ring.","err.timeout":"Open Library 10 soniya ichida javob bermadi. Birozdan so'ng qayta urinib ko'ring.","err.title":"Kitoblarni yuklab bo'lmadi","err.unknown":"Nimadir xato ketdi. Qayta urinib ko'ring.","f.about":"Talabalar va abituriyentlar uchun elektron kutubxona o'quv loyihasi: iqtisodiyot, dasturlash va huquq bo'yicha kitoblar ochiq foydalanishda.","f.disclaimer":"Norasmiy o'quv loyihasi, SPbDU resursi emas. Rasmiy sayt — spbu.ru","f.field":"Qayerdan qidirish","f.from":"dan","f.full":"Faqat to'liq kitoblar","f.fullHint":"To'liq o'qish mumkin","f.ia":"To'liq matnlar — Internet Archive","f.lang":"Kitob tili","f.langAll":"Barcha tillar","f.ol":"Kitoblar haqidagi ma'lumotlar manbai","f.photos":"Suratlar","f.reset":"Tozalash","f.sections":"Bo'limlar","f.sort":"Saralash","f.source":"Manba","f.to":"gacha","f.toggle":"Filtrlar","f.type":"Nashr turi","f.typeNote":"Nashr turi faqat institut fondidagi kitoblarda ko'rsatilgan, shuning uchun Open Library kitoblari yashirildi.","f.years":"Nashr yillari","fame.1d":"Universitet tarixi 1724-yilda Fanlar akademiyasini universitet va gimnaziya bilan birga ta'sis etish haqidagi farmondan boshlanadi.","fame.1t":"Pyotr I farmoni","fame.2d":"Universitet professori Dmitriy Mendeleyev kimyoviy elementlarning davriy qonunini kashf etgan.","fame.2t":"Davriy qonun","fame.3d":"1896-yilda universitet hududida Aleksandr Popov radiosignal uzatishni ommaviy namoyish etgan.","fame.3t":"Radioning tug'ilishi","fame.4d":"Bu yerda Ivan Pavlov, Lev Landau, Nikolay Semyonov, Aleksandr Proxorov, Aleksey Yekimov hamda iqtisodchilar Vasiliy Leontyev va Leonid Kantorovich tahsil olgan.","fame.4t":"Nobel mukofoti sovrindorlari","fame.5d":"Universitet bitiruvchisi Stanislav Smirnov 2010-yilda matematikadagi eng oliy mukofotga sazovor bo'lgan.","fame.5t":"Filds mukofoti","fame.6d":"SPbDU jamoalari ICPC dasturlash bo'yicha jahon chempionatida ko'p marta g'olib bo'lgan.","fame.6t":"ICPC chempionlari","fame.kicker":"Nimasi bilan mashhur","fame.sub":"Bu yerda ilm-fanni o'zgartirgan kashfiyotlar qilingan, bitiruvchilar esa jahonning eng oliy mukofotlariga sazovor bo'lgan.","fame.title":"Uch asrlik kashfiyotlar","field.all":"Hamma joyda","field.author":"Muallifida","field.subject":"Mavzusida","field.title":"Nomida","genre.economics.desc":"Mikro- va makroiqtisodiyot, moliya, menejment va moliyaviy savodxonlik.","genre.law.desc":"Davlat va huquq nazariyasi, fuqarolik, jinoyat, konstitutsiyaviy va xalqaro huquq.","genre.programming.desc":"Dasturlash tillari, algoritmlar, ma'lumotlar tuzilmalari va ma'lumotlar bazalari.","genres.all":"Barcha kitoblar","genres.all.d":"Institut fondi va Open Library kitoblari barcha bo'limlar bo'yicha bitta katalogda.","genres.hint":"Yonga suring","genres.kicker":"Janrlar","genres.local":"Institut fondida: {n}","genres.ol":"+ Open Library kitoblari","genres.sub":"Bo'limlarni sichqoncha g'ildiragi, sudrash yoki barmoq bilan suring va kerakli janrni oching.","genres.title":"Nima o'qishni tanlang","hero.badge":"1724-yilda tashkil etilgan · Rossiyaning eng qadimiy universitetlaridan biri","hero.cta.catalog":"Kitoblar katalogi","hero.cta.genres":"Janrlar","hero.cta.why":"Nega aynan SPbDU","hero.popular":"Ommabop:","hero.sub":"Iqtisodiyot, dasturlash va huquq bo'yicha kitoblar: institut fondi va Open Library'dagi minglab kitoblar. Rus, o'zbek va ingliz tillarida bepul onlayn o'qing.","hero.title":"<em>SPbDU</em> elektron kutubxonasi","hit.chapter":"{n}-bob","hit.page":"{n}-bet","lang.group":"Sayt tili","level.beg":"Boshlang'ich","level.mid":"O'rta","logo.sub":"Elektron kutubxona","map.title":"Xarita","map.y":"Yandex Xaritalar","md.chapters":"Boblar","md.close":"Yopish","md.desc":"Tavsif","md.descErr":"Tavsifni yuklab bo'lmadi.","md.editions":"Nashrlar","md.hits":"So'rov bo'yicha topildi","md.langs":"Til","md.less":"Qisqartirish","md.level":"Daraja","md.more":"To'liq ko'rsatish","md.noDesc":"Bu kitob uchun Open Library'da hozircha tavsif qo'shilmagan.","md.pages":"Sahifalar","md.pagesTitle":"Sahifalar","md.source":"Ma'lumotlar manbai: Open Library","md.subjects":"Mavzular","md.toc":"Mundarija","md.type":"Turi","md.year":"Birinchi nashr","meta.noAuthor":"Muallif ko'rsatilmagan","meta.noYear":"Yili ko'rsatilmagan","nav.catalog":"Katalog","nav.contacts":"Aloqa","nav.home":"Bosh sahifa","nav.menu":"Menyu","new.all":"Butun fond","new.kicker":"Yangi kelgan kitoblar","new.sub":"Darsliklar, monografiyalar va ilmiy jurnallar. Kitobni oching va sahifalarini to'g'ridan-to'g'ri saytda varaqlang.","new.title":"Institut fondidagi yangi kitoblar","note.fragment":"Faqat tanishuv parchasi. To'liq versiyani Open Library o'z qoidalariga ko'ra, odatda ro'yxatdan o'tgandan keyin beradi.","note.full":"To'liq matn ommaviy mulkda: to'g'ridan-to'g'ri saytda o'qing yoki Internet Archive'dan PDF yuklab oling.","note.local":"Institut fondidagi kitob — to'liq mavjud: saytda o'qing yoki PDF yuklab oling.","note.localPdf":"Institut fondidan tanishuv parchasi ({n} bet): muqova, titul varag'i va mundarija. Saytda varaqlang yoki PDF yuklab oling.","note.none":"Elektron versiyasi yo'q — faqat kitob haqidagi ma'lumotlar mavjud.","photo.cap1":"O'n ikki kollegiya binosi — universitetning bosh binosi","photo.cap2":"Neva bo'yidagi Universitet sohili","photo.cap3":"Universitet sohili","prog.china":"Zamonaviy Xitoy","prog.ibde":"Raqamli iqtisodiyotda xalqaro biznes","prog.iede":"Raqamli iqtisodiyotda xalqaro tadbirkorlik","prog.mpl":"Xalqaro xususiy huquq","prog.pit":"Dasturlash va axborot texnologiyalari","rd.back":"Katalogga qaytish","rd.bigger":"Shriftni kattalashtirish","rd.chapter":"{i}-bob · jami {n}","rd.close":"O'quvchini yopish","rd.end":"Siz kitobni oxirigacha o'qidingiz!","rd.fit":"Kenglik bo'yicha","rd.fragmentNote":"Tanishuv parchasi: {n} bet. Kitobning to'liq matni — institut kutubxonasida.","rd.iaFallback":"Internet Archive kitobi","rd.iaNote":"Kitob ommaviy mulkda. Matn Internet Archive tomonidan taqdim etilgan.","rd.loading":"Kitob Internet Archive'dan yuklanmoqda…","rd.next":"Keyingi bob","rd.nextPage":"Keyingi sahifa","rd.page":"{i}-bet / {n}","rd.pdfHint":"Agar PDF ko'rinmasa (telefonlarda shunday bo'ladi), «PDF ochish» tugmasini bosing yoki «Sahifalar» rejimiga o'ting.","rd.prev":"Oldingi bob","rd.prevPage":"Oldingi sahifa","rd.smaller":"Shriftni kichraytirish","rd.thumbs":"Sahifalar","rd.toc":"Mundarija","rd.view":"Ko'rish rejimi","rd.viewPages":"Sahifalar","rd.viewPdf":"PDF","rd.zoomIn":"Kattalashtirish","rd.zoomOut":"Kichraytirish","res.found":"Topildi: {n}","res.fullNote":"Faqat to'liq kitoblar ko'rsatilmoqda. Ular asosan ommaviy mulkka o'tgan nashrlar, shuning uchun yangi kitoblar kam.","res.loadingMore":"Yuklanmoqda…","res.more":"Yana ko'rsatish","res.searching":"Kitoblar qidirilmoqda…","res.showAll":"Barcha kitoblarni ko'rsatish","res.shown":"{b} tadan {a} tasi ko'rsatildi","res.split":"institut fondi — {a}, Open Library — {b}","res.uzbNote":"Open Library'da o'zbek tilidagi kitoblar hozircha kam. Til filtrisiz yoki rus va ingliz tillarida qidirib ko'ring. Institut fondidagi barcha kitoblar o'zbek tilida mavjud.","search.all":"Barcha natijalar","search.btn":"Qidirish","search.didYouMean":"Balki siz buni qidirgandirsiz:","search.inText":"Matndan topildi","search.label":"Kitob qidirish","search.min":"Kamida {n} ta belgi kiriting","search.none":"Hech narsa topilmadi. Boshqa so'z yoki inglizcha nomni sinab ko'ring.","search.ph":"Nomi, muallifi yoki mavzusi — masalan, «Python» yoki «Adam Smit»","search.ph.short":"Nomi, muallifi yoki mavzusi","shelf.count":"Open Library'da: {n}","shelf.empty":"Tanlangan filtrlar bo'yicha kitob topilmadi.","shelf.seeAll":"Barchasini ko'rish",skip:"Asosiy qismga o'tish","social.title":"Biz ijtimoiy tarmoqlarda","sort.new":"Avval yangilari","sort.old":"Avval eskilari","sort.rel":"Mosligi bo'yicha","sort.title":"Nomi bo'yicha","spb.addr":"199034, Sankt-Peterburg, Universitetskaya sohili, 7–9-uy","src.all":"Barcha manbalar","src.local":"Institut fondi","src.ol":"Open Library","stat.1":"tashkil etilgan yil","stat.2":"yillik tarix","stat.3":"fakultet va institut","stat.4":"talaba","sub.all":"Barcha mavzular","subj.algorithms":"Algoritmlar","subj.civil law":"Fuqarolik huquqi","subj.comparative law":"Qiyosiy huquqshunoslik","subj.computer networks":"Kompyuter tarmoqlari","subj.conflict of laws":"Xalqaro xususiy huquq","subj.constitutional law":"Konstitutsiyaviy huquq","subj.criminal law":"Jinoyat huquqi","subj.databases":"Ma'lumotlar bazalari","subj.economic history":"Iqtisodiyot tarixi","subj.finance":"Moliya","subj.information technology":"Axborot texnologiyalari","subj.insurance":"Sug'urta","subj.international law":"Xalqaro huquq","subj.javascript":"JavaScript","subj.jurisprudence":"Huquq nazariyasi va falsafasi","subj.macroeconomics":"Makroiqtisodiyot","subj.management":"Menejment","subj.management information systems":"Axborot tizimlari","subj.maritime law":"Dengiz huquqi","subj.marketing":"Marketing","subj.microeconomics":"Mikroiqtisodiyot","subj.notary":"Notariat","subj.political science":"Siyosatshunoslik","subj.python":"Python","subj.society":"Jamiyat","tab.spb":"Sankt-Peterburg","tab.tas":"Toshkent","tas.addr":"Toshkent, Mirobod tumani, Shahrisabz ko'chasi, 16 («Oybek» metro bekati)","tas.hours":"Muddatlar va hujjatlar ro'yxati — tashkent.spbu.ru saytida","theme.toggle":"Mavzuni almashtirish","type.all":"Har qanday tur","type.business":"Biznes adabiyoti","type.collection":"Asarlar to'plami","type.guide":"O'quv materiali","type.journal":"Ilmiy jurnal","type.laws":"Qonunchilik","type.lectures":"Ma'ruzalar kursi","type.monograph":"Monografiya","type.popular":"Ilmiy-ommabop","type.stories":"Hikoyalar to'plami","type.textbook":"Darslik","why.1d":"Rossiyaning yetakchi universitetlaridan biri diplomi ish beruvchilar tomonidan yuqori baholanadi. Toshkent filiali diplomi O'zbekistonda tan olinadi.","why.1t":"Nufuzli diplom","why.2d":"Fundamental tadqiqotlar, ilmiy park, o'z jurnallari va taniqli olim-o'qituvchilar.","why.2t":"Kuchli ilmiy maktab","why.3d":"Yuqori tanlov: 2023-yilda qabul qilinganlarning o'rtacha imtihon bali 100 dan 90 atrofida bo'lgan. Atrofingizda — iqtidorli va maqsadli insonlar.","why.3t":"Kuchli muhit","why.4d":"Har yili o'qish uchun 100 ga yaqin mamlakatdan abituriyentlar ariza topshiradi.","why.4t":"Xalqaro muhit","why.5d":"Filial O'zbekistondan chiqmagan holda rus tilida SPbDU dasturlari bo'yicha ta'lim beradi.","why.5t":"Toshkentda ta'lim","why.6d":"Sankt-Peterburgda o'qish — jahon ahamiyatiga ega muzeylar, teatrlar va me'morchilik orasida yashash demakdir.","why.6t":"Muzey-shahar","why.kicker":"Qabul","why.sub":"Uch yuz yillik tarixga ega universitetni tanlash uchun oltita sabab.","why.title":"Nega SPbDUga o'qishga kirish kerak"};var A={get(n,a){try{let t=localStorage.getItem(n);return t===null?a:JSON.parse(t)}catch{return a}},set(n,a){try{localStorage.setItem(n,JSON.stringify(a))}catch{}}};function Na(n,a,t,e){let i=Number.parseInt(n,10);return Number.isFinite(i)?Math.min(t,Math.max(a,i)):e}var kt=n=>String(n||"").replace(/^\p{L}/u,a=>a.toUpperCase()),J=n=>Number(n||0).toLocaleString("ru-RU");var cn={ru:yt,uz:vt},_=A.get("eb-lang","ru");cn[_]||(_="ru");var qt=new Set,U=()=>_;function s(n,a){let t=cn[_][n];return t===void 0&&(t=cn.ru[n]),t===void 0?n:(a&&(t=t.replace(/\{(\w+)\}/g,(e,i)=>a[i]!==void 0?String(a[i]):e)),t)}var Bn=n=>cn[_][n]!==void 0||cn.ru[n]!==void 0,j=n=>n&&(n[_]||n.ru)||"",F=n=>n?n[_]||n.ru:"",en=n=>Bn("subj."+n)?s("subj."+n):kt(n);function oa(n){let a=$n.find(t=>t.code===n);return a?a[_]||a.ru:String(n||"").toUpperCase()}function Da(n=document){document.documentElement.lang=_,document.title=s("doc.title"),n.querySelectorAll("[data-i18n]").forEach(a=>{a.textContent=s(a.dataset.i18n)}),n.querySelectorAll("[data-i18n-html]").forEach(a=>{a.innerHTML=s(a.dataset.i18nHtml)}),n.querySelectorAll("[data-i18n-ph]").forEach(a=>{a.placeholder=s(a.dataset.i18nPh)}),n.querySelectorAll("[data-i18n-aria]").forEach(a=>{a.setAttribute("aria-label",s(a.dataset.i18nAria))}),n.querySelectorAll("[data-i18n-title]").forEach(a=>{a.title=s(a.dataset.i18nTitle)})}function zt(n){!cn[n]||n===_||(_=n,A.set("eb-lang",n),Da(),qt.forEach(a=>a(_)))}var dn=n=>qt.add(n);var Ba=[{id:"eco-basics",genre:"economics",subjects:["microeconomics","macroeconomics"],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Основы экономики",uz:"Iqtisodiyot asoslari"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Ключевые идеи экономики: выбор, спрос и предложение, деньги и инфляция.",uz:"Iqtisodiyotning asosiy g'oyalari: tanlov, talab va taklif, pul va inflyatsiya."},pdf:{ru:"books/eco-basics.ru.pdf",uz:"books/eco-basics.uz.pdf"},chapters:[{title:{ru:"Что изучает экономика",uz:"Iqtisodiyot nimani o'rganadi"},content:{ru:["Экономика — наука о том, как люди, компании и государства распределяют ограниченные ресурсы между безграничными потребностями. Время, деньги, земля, труд и знания всегда в дефиците, поэтому любое решение — это выбор.","Ключевое понятие экономики — альтернативная стоимость: ценность лучшей из упущенных возможностей. Если студент тратит вечер на подработку, его альтернативной стоимостью может быть подготовка к экзамену или отдых.","Экономику принято делить на микроэкономику, изучающую поведение отдельных покупателей и фирм, и макроэкономику, которая рассматривает страну целиком: производство, занятость, цены и экономический рост."],uz:["Iqtisodiyot — odamlar, kompaniyalar va davlatlar cheklangan resurslarni cheksiz ehtiyojlar o'rtasida qanday taqsimlashini o'rganadigan fan. Vaqt, pul, yer, mehnat va bilim doimo yetishmaydi, shuning uchun har bir qaror — bu tanlovdir.","Iqtisodiyotning asosiy tushunchasi — muqobil xarajat, ya'ni qo'ldan boy berilgan eng yaxshi imkoniyatning qiymati. Agar talaba kechqurunni qo'shimcha ishga sarflasa, uning muqobil xarajati imtihonga tayyorgarlik yoki dam olish bo'lishi mumkin.","Iqtisodiyot odatda mikroiqtisodiyot va makroiqtisodiyotga bo'linadi. Mikroiqtisodiyot alohida xaridorlar va firmalarning xulq-atvorini, makroiqtisodiyot esa butun mamlakatni — ishlab chiqarish, bandlik, narxlar va iqtisodiy o'sishni o'rganadi."]}},{title:{ru:"Спрос и предложение",uz:"Talab va taklif"},content:{ru:["Спрос показывает, сколько товара покупатели готовы приобрести по разным ценам. Обычно чем выше цена, тем меньше желающих купить — это закон спроса.","Предложение отражает, сколько товара продавцы готовы продать по разным ценам. Высокая цена делает производство выгоднее, поэтому предложение растёт вместе с ценой.","Точка, где кривые спроса и предложения пересекаются, называется равновесием. Если цена выше равновесной, возникает избыток товара, если ниже — дефицит. Рынок постоянно стремится к равновесию."],uz:["Talab xaridorlar turli narxlarda qancha tovar sotib olishga tayyor ekanini ko'rsatadi. Odatda narx qanchalik yuqori bo'lsa, sotib olishni istovchilar shunchalik kam bo'ladi — bu talab qonunidir.","Taklif sotuvchilar turli narxlarda qancha tovar sotishga tayyor ekanini aks ettiradi. Yuqori narx ishlab chiqarishni foydaliroq qiladi, shuning uchun taklif narx bilan birga o'sadi.","Talab va taklif egri chiziqlari kesishgan nuqta muvozanat deb ataladi. Narx muvozanatdan yuqori bo'lsa, tovar ortiqchaligi, past bo'lsa — taqchillik yuzaga keladi. Bozor doimo muvozanatga intiladi."]}},{title:{ru:"Деньги и инфляция",uz:"Pul va inflyatsiya"},content:{ru:["Деньги выполняют три функции: служат средством обмена, мерой стоимости и средством сбережения. Без денег людям пришлось бы искать партнёра для прямого обмена товарами.","Инфляция — это устойчивый рост общего уровня цен. Когда цены растут, на ту же сумму можно купить меньше товаров, то есть покупательная способность денег снижается.","Умеренная инфляция считается нормальной для растущей экономики, а высокая опасна: она обесценивает сбережения и мешает планировать. Поэтому центральные банки стремятся удерживать её на низком и предсказуемом уровне."],uz:["Pul uchta vazifani bajaradi: ayirboshlash vositasi, qiymat o'lchovi va jamg'arish vositasi. Pul bo'lmaganida odamlar tovarlarni bevosita almashtirish uchun sherik qidirishga majbur bo'lar edi.","Inflyatsiya — narxlar umumiy darajasining barqaror o'sishi. Narxlar oshganda o'sha summaga kamroq tovar sotib olish mumkin, ya'ni pulning xarid qobiliyati pasayadi.","O'rtacha inflyatsiya o'sib borayotgan iqtisodiyot uchun odatiy hisoblanadi, yuqori inflyatsiya esa xavfli: u jamg'armalarni qadrsizlantiradi va rejalashtirishga xalaqit beradi. Shuning uchun markaziy banklar uni past va bashorat qilinadigan darajada ushlab turishga harakat qiladi."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"eco-macro",genre:"economics",subjects:["macroeconomics"],level:"mid",year:2026,languages:["rus","uzb"],title:{ru:"Макроэкономика простыми словами",uz:"Makroiqtisodiyot oddiy tilda"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"ВВП, безработица и роль центрального банка — без сложных формул.",uz:"YaIM, ishsizlik va markaziy bankning roli — murakkab formulalarsiz."},pdf:{ru:"books/eco-macro.ru.pdf",uz:"books/eco-macro.uz.pdf"},chapters:[{title:{ru:"ВВП: мера экономики",uz:"YaIM: iqtisodiyot o'lchovi"},content:{ru:["Валовой внутренний продукт (ВВП) — рыночная стоимость всех конечных товаров и услуг, произведённых в стране за год. Это главный показатель размера экономики.","ВВП можно посчитать тремя способами: по расходам (потребление, инвестиции, государственные расходы и чистый экспорт), по доходам и по добавленной стоимости. При правильном расчёте все три способа дают одинаковый результат.","Чтобы сравнивать уровень жизни, используют ВВП на душу населения, а чтобы убрать влияние роста цен — реальный ВВП, рассчитанный в постоянных ценах."],uz:["Yalpi ichki mahsulot (YaIM) — mamlakatda bir yil davomida ishlab chiqarilgan barcha yakuniy tovar va xizmatlarning bozor qiymati. Bu iqtisodiyot hajmining asosiy ko'rsatkichidir.","YaIMni uch usulda hisoblash mumkin: xarajatlar bo'yicha (iste'mol, investitsiyalar, davlat xarajatlari va sof eksport), daromadlar bo'yicha va qo'shilgan qiymat bo'yicha. To'g'ri hisoblanganda uchala usul bir xil natija beradi.","Turmush darajasini solishtirish uchun aholi jon boshiga YaIM, narxlar o'sishi ta'sirini chiqarib tashlash uchun esa doimiy narxlarda hisoblangan real YaIM qo'llaniladi."]}},{title:{ru:"Занятость и безработица",uz:"Bandlik va ishsizlik"},content:{ru:["Безработным считается человек, который не имеет работы, ищет её и готов приступить. Уровень безработицы — доля безработных среди всей рабочей силы.","Экономисты выделяют фрикционную безработицу (поиск нового места), структурную (несоответствие навыков требованиям рынка) и циклическую, которая растёт во время спадов.","Полное отсутствие безработицы невозможно: людям всегда нужно время, чтобы сменить работу. Поэтому задача экономической политики — не обнулить её, а снизить до естественного уровня."],uz:["Ishsiz deb ishi yo'q, ish qidirayotgan va ishga kirishishga tayyor bo'lgan shaxs hisoblanadi. Ishsizlik darajasi — butun ishchi kuchi ichida ishsizlarning ulushi.","Iqtisodchilar friksion ishsizlik (yangi ish joyini qidirish), tarkibiy ishsizlik (ko'nikmalarning bozor talablariga mos kelmasligi) va tanazzul davrida o'sadigan tsiklik ishsizlikni ajratadi.","Ishsizlikning umuman bo'lmasligi mumkin emas: odamlarga ishni almashtirish uchun doimo vaqt kerak. Shuning uchun iqtisodiy siyosatning vazifasi uni nolga tushirish emas, balki tabiiy darajagacha kamaytirishdir."]}},{title:{ru:"Центральный банк и ставка",uz:"Markaziy bank va foiz stavkasi"},content:{ru:["Центральный банк отвечает за стабильность национальной валюты. Его главный инструмент — ключевая ставка, по которой он кредитует коммерческие банки.","Когда ставка повышается, кредиты дорожают, люди меньше занимают и больше сберегают — спрос и инфляция замедляются. Снижение ставки, наоборот, стимулирует займы, инвестиции и потребление.","Решения центрального банка действуют с задержкой в несколько кварталов, поэтому регулятор ориентируется на прогнозы, а не только на текущие данные."],uz:["Markaziy bank milliy valyutaning barqarorligi uchun javob beradi. Uning asosiy vositasi — tijorat banklariga kredit beriladigan asosiy stavka.","Stavka oshirilganda kreditlar qimmatlashadi, odamlar kamroq qarz olib, ko'proq jamg'aradi — talab va inflyatsiya sekinlashadi. Stavkaning pasaytirilishi esa, aksincha, qarz olish, investitsiya va iste'molni rag'batlantiradi.","Markaziy bank qarorlari bir necha chorak kechikish bilan ta'sir qiladi, shuning uchun regulyator faqat joriy ma'lumotlarga emas, prognozlarga ham tayanadi."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"eco-fin",genre:"economics",subjects:["finance"],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Финансовая грамотность",uz:"Moliyaviy savodxonlik"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Бюджет, сбережения, сложный процент и разумное отношение к кредитам.",uz:"Byudjet, jamg'arma, murakkab foiz va kreditlarga oqilona munosabat."},pdf:{ru:"books/eco-fin.ru.pdf",uz:"books/eco-fin.uz.pdf"},chapters:[{title:{ru:"Личный бюджет",uz:"Shaxsiy byudjet"},content:{ru:["Личный бюджет — план доходов и расходов на месяц. Он помогает понять, куда уходят деньги, и принимать решения осознанно.","Популярное правило «50/30/20»: половина дохода — на обязательные расходы, 30% — на желания, 20% — на сбережения и погашение долгов. Пропорции можно менять, главное — записывать траты.","Начните с простого: в течение месяца фиксируйте все покупки, затем разделите их на категории. Уже через несколько недель станет видно, на чём можно экономить без потери качества жизни."],uz:["Shaxsiy byudjet — bir oylik daromad va xarajatlar rejasi. U pul qayerga ketayotganini tushunishga va ongli qarorlar qabul qilishga yordam beradi.","Mashhur «50/30/20» qoidasi: daromadning yarmi — majburiy xarajatlarga, 30% — istaklarga, 20% — jamg'arma va qarzlarni to'lashga. Nisbatlarni o'zgartirish mumkin, eng muhimi — xarajatlarni yozib borish.","Oddiydan boshlang: bir oy davomida barcha xaridlarni qayd eting, so'ngra ularni toifalarga ajrating. Bir necha haftadan so'ng hayot sifatini yo'qotmasdan nimani tejash mumkinligi ko'rinadi."]}},{title:{ru:"Сбережения и сложный процент",uz:"Jamg'arma va murakkab foiz"},content:{ru:["Сложный процент — это начисление процентов не только на исходную сумму, но и на уже накопленные проценты. Со временем рост ускоряется, как снежный ком.","Пример: 1 000 000 сумов под 10% годовых через год превратятся в 1 100 000, а через десять лет при ежегодной капитализации — примерно в 2 594 000.","Главные союзники сбережений — время и регулярность. Небольшие, но постоянные взносы, начатые рано, часто дают больший результат, чем крупные суммы, отложенные поздно."],uz:["Murakkab foiz — foizlarning nafaqat dastlabki summaga, balki allaqachon to'plangan foizlarga ham hisoblanishi. Vaqt o'tishi bilan o'sish qor uyumi kabi tezlashadi.","Misol: yillik 10% bilan qo'yilgan 1 000 000 so'm bir yildan keyin 1 100 000 so'mga, har yili kapitallashtirilsa, o'n yildan keyin esa taxminan 2 594 000 so'mga aylanadi.","Jamg'armaning asosiy ittifoqchilari — vaqt va muntazamlik. Erta boshlangan kichik, ammo doimiy badallar ko'pincha kech jamg'arilgan katta summalardan ko'ra yaxshiroq natija beradi."]}},{title:{ru:"Кредиты и риски",uz:"Kreditlar va xavflar"},content:{ru:["Кредит позволяет получить вещь сегодня, но заплатить за неё больше в будущем. Перед оформлением важно смотреть на полную стоимость кредита, а не только на размер ежемесячного платежа.","Безопасная долговая нагрузка — когда платежи по всем кредитам не превышают примерно трети дохода. Если больше, любая непредвиденная трата может привести к просрочке.","Остерегайтесь мошенников: банк никогда не просит сообщить код из СМС или пароль. При малейшем сомнении положите трубку и перезвоните в банк по официальному номеру."],uz:["Kredit narsani bugun olish imkonini beradi, ammo kelajakda uning uchun ko'proq to'lashga to'g'ri keladi. Rasmiylashtirishdan oldin faqat oylik to'lov miqdoriga emas, kreditning to'liq qiymatiga qarash muhim.","Xavfsiz qarz yuki — barcha kreditlar bo'yicha to'lovlar daromadning taxminan uchdan biridan oshmaganda. Agar ko'proq bo'lsa, har qanday kutilmagan xarajat to'lovning kechikishiga olib kelishi mumkin.","Firibgarlardan ehtiyot bo'ling: bank hech qachon SMS kodi yoki parolni so'ramaydi. Ozgina shubha tug'ilsa, go'shakni qo'ying va bankka rasmiy raqam orqali qayta qo'ng'iroq qiling."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"inf-prog",genre:"programming",subjects:["python"],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Введение в программирование",uz:"Dasturlashga kirish"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Алгоритмы, переменные, условия и циклы с примерами на Python.",uz:"Python misollarida algoritmlar, o'zgaruvchilar, shartlar va sikllar."},pdf:{ru:"books/inf-prog.ru.pdf",uz:"books/inf-prog.uz.pdf"},chapters:[{title:{ru:"Что такое алгоритм",uz:"Algoritm nima"},content:{ru:["Алгоритм — это точная последовательность шагов, которая приводит к решению задачи. Рецепт блюда, маршрут до университета или инструкция к прибору — тоже алгоритмы.","Хороший алгоритм конечен (завершается), определён (каждый шаг понятен однозначно) и результативен (даёт ответ). Программа — это алгоритм, записанный на языке, понятном компьютеру.","Прежде чем писать код, полезно описать решение словами или блок-схемой. Так проще найти ошибки в логике, пока их исправление ещё ничего не стоит."],uz:["Algoritm — masalani yechishga olib keladigan qadamlarning aniq ketma-ketligi. Taom retsepti, universitetgacha bo'lgan yo'l yoki qurilma yo'riqnomasi ham algoritmdir.","Yaxshi algoritm chekli (tugaydi), aniq (har bir qadam bir ma'noda tushuniladi) va natijali (javob beradi) bo'ladi. Dastur — kompyuter tushunadigan tilda yozilgan algoritm.","Kod yozishdan oldin yechimni so'zlar yoki blok-sxema bilan tasvirlash foydali. Shunda mantiqdagi xatolarni ularni tuzatish hali arzon bo'lgan paytda topish osonroq."]}},{title:{ru:"Переменные и типы данных",uz:"O'zgaruvchilar va ma'lumot turlari"},content:{ru:["Переменная — это именованная ячейка памяти, в которой хранится значение. У каждого значения есть тип: целое число, дробное число, строка текста или логическое значение «истина/ложь».",{code:`name = "Алия"
age = 19
gpa = 4.7
is_student = True
print(name, "—", age, "лет")`},"Тип определяет, какие операции допустимы. Числа можно складывать и умножать, строки — соединять. Попытка сложить число со строкой во многих языках приведёт к ошибке."],uz:["O'zgaruvchi — qiymat saqlanadigan nomlangan xotira katagi. Har bir qiymatning turi bor: butun son, kasr son, matn satri yoki «rost/yolg'on» mantiqiy qiymati.",{code:`name = "Aliya"
age = 19
gpa = 4.7
is_student = True
print(name, "—", age, "yosh")`},"Tur qaysi amallar ruxsat etilganini belgilaydi. Sonlarni qo'shish va ko'paytirish, satrlarni esa birlashtirish mumkin. Ko'plab tillarda sonni satr bilan qo'shishga urinish xatoga olib keladi."]}},{title:{ru:"Условия и циклы",uz:"Shartlar va sikllar"},content:{ru:["Условия позволяют программе выбирать действие: если выполняется одно условие — делаем одно, иначе — другое. Циклы повторяют действия, пока это необходимо.",{code:`for score in [56, 71, 88, 93]:
    if score >= 86:
        print(score, "— отлично")
    elif score >= 71:
        print(score, "— хорошо")
    else:
        print(score, "— удовлетворительно")`},"Сочетая условия и циклы, можно решить почти любую вычислительную задачу. Важно следить, чтобы цикл обязательно заканчивался, иначе программа «зависнет»."],uz:["Shartlar dasturga harakatni tanlash imkonini beradi: agar bir shart bajarilsa — bir ish, aks holda — boshqa ish qilinadi. Sikllar esa harakatlarni kerak bo'lguncha takrorlaydi.",{code:`for score in [56, 71, 88, 93]:
    if score >= 86:
        print(score, "— a'lo")
    elif score >= 71:
        print(score, "— yaxshi")
    else:
        print(score, "— qoniqarli")`},"Shartlar va sikllarni birlashtirib, deyarli har qanday hisoblash masalasini yechish mumkin. Sikl albatta tugashini kuzatib borish muhim, aks holda dastur «qotib qoladi»."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"inf-algo",genre:"programming",subjects:["algorithms","python"],level:"mid",year:2026,languages:["rus","uzb"],title:{ru:"Алгоритмы и структуры данных",uz:"Algoritmlar va ma'lumotlar tuzilmalari"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Сложность алгоритмов, базовые структуры данных и бинарный поиск.",uz:"Algoritmlar murakkabligi, asosiy ma'lumotlar tuzilmalari va ikkilik qidiruv."},pdf:{ru:"books/inf-algo.ru.pdf",uz:"books/inf-algo.uz.pdf"},chapters:[{title:{ru:"Сложность алгоритмов",uz:"Algoritmlar murakkabligi"},content:{ru:["Чтобы сравнивать алгоритмы, оценивают, как растёт время работы при увеличении объёма данных. Для этого используют нотацию «O большое».","O(1) — время не зависит от размера данных, O(n) — растёт пропорционально, O(n²) — квадратично, O(log n) — очень медленно. Поиск в несортированном списке требует O(n), а бинарный поиск — O(log n).","Для миллиона элементов разница огромна: линейный поиск может потребовать миллион проверок, а бинарный — около двадцати."],uz:["Algoritmlarni solishtirish uchun ma'lumotlar hajmi oshganda ishlash vaqti qanday o'sishi baholanadi. Buning uchun «katta O» belgilanishi qo'llaniladi.","O(1) — vaqt ma'lumotlar hajmiga bog'liq emas, O(n) — mutanosib o'sadi, O(n²) — kvadratik, O(log n) — juda sekin o'sadi. Saralanmagan ro'yxatda qidirish O(n), ikkilik qidiruv esa O(log n) talab qiladi.","Million element uchun farq juda katta: chiziqli qidiruv million marta tekshirishni talab qilishi mumkin, ikkilik qidiruv esa taxminan yigirma marta."]}},{title:{ru:"Массивы, стеки и очереди",uz:"Massivlar, steklar va navbatlar"},content:{ru:["Массив хранит элементы подряд и даёт мгновенный доступ по индексу. Но вставка в середину требует сдвига всех последующих элементов.","Стек работает по принципу «последним пришёл — первым ушёл»: так устроена кнопка «Отменить» в редакторах. Очередь — «первым пришёл — первым ушёл»: так обрабатываются задания на печать.","Выбор структуры данных часто важнее выбора языка программирования: правильная структура делает программу и быстрее, и проще."],uz:["Massiv elementlarni ketma-ket saqlaydi va indeks bo'yicha bir zumda murojaat qilish imkonini beradi. Ammo o'rtaga element qo'shish keyingi barcha elementlarni surishni talab qiladi.","Stek «oxirgi kelgan — birinchi ketadi» tamoyili bo'yicha ishlaydi: muharrirlardagi «Bekor qilish» tugmasi shunday tuzilgan. Navbat esa «birinchi kelgan — birinchi ketadi» tamoyilida ishlaydi: chop etish topshiriqlari shu tarzda bajariladi.","Ma'lumotlar tuzilmasini tanlash ko'pincha dasturlash tilini tanlashdan muhimroq: to'g'ri tuzilma dasturni ham tezroq, ham soddaroq qiladi."]}},{title:{ru:"Бинарный поиск",uz:"Ikkilik qidiruv"},content:{ru:["Бинарный поиск работает только с отсортированными данными. На каждом шаге он сравнивает искомое значение с серединой и отбрасывает ту половину, где ответа быть не может.",{code:`def binary_search(arr, x):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == x:
            return mid
        if arr[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`},"Тот же принцип «деления пополам» люди используют интуитивно, когда ищут слово в бумажном словаре."],uz:["Ikkilik qidiruv faqat saralangan ma'lumotlar bilan ishlaydi. Har bir qadamda u izlanayotgan qiymatni o'rtadagi element bilan solishtiradi va javob bo'lishi mumkin bo'lmagan yarmini tashlab yuboradi.",{code:`def binary_search(arr, x):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == x:
            return mid
        if arr[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`},"Xuddi shu «teng ikkiga bo'lish» tamoyilidan odamlar qog'oz lug'atdan so'z qidirganda beixtiyor foydalanadi."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"inf-net",genre:"programming",subjects:["computer networks"],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Компьютерные сети и интернет",uz:"Kompyuter tarmoqlari va internet"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Как устроен интернет: пакеты, IP, DNS, HTTP и безопасность.",uz:"Internet qanday ishlaydi: paketlar, IP, DNS, HTTP va xavfsizlik."},pdf:{ru:"books/inf-net.ru.pdf",uz:"books/inf-net.uz.pdf"},chapters:[{title:{ru:"Как устроен интернет",uz:"Internet qanday tuzilgan"},content:{ru:["Интернет — это сеть сетей: миллионы локальных сетей соединены между собой через провайдеров и магистральные каналы, включая подводные оптические кабели.","Данные передаются небольшими порциями — пакетами. Каждый пакет может пройти своим маршрутом, а на стороне получателя они снова собираются в исходное сообщение.","Правила обмена данными называются протоколами. Базовый набор протоколов интернета — TCP/IP: IP отвечает за адресацию и маршрутизацию, TCP — за надёжную доставку."],uz:["Internet — tarmoqlar tarmog'i: millionlab lokal tarmoqlar provayderlar va magistral kanallar, jumladan suv osti optik kabellari orqali o'zaro bog'langan.","Ma'lumotlar kichik qismlarda — paketlarda uzatiladi. Har bir paket o'z yo'nalishi bo'yicha o'tishi mumkin, qabul qiluvchi tomonda esa ular yana dastlabki xabarga yig'iladi.","Ma'lumot almashish qoidalari protokollar deb ataladi. Internetning asosiy protokollar to'plami — TCP/IP: IP manzillash va marshrutlash uchun, TCP esa ishonchli yetkazib berish uchun javob beradi."]}},{title:{ru:"IP-адреса и DNS",uz:"IP-manzillar va DNS"},content:{ru:["У каждого устройства в сети есть IP-адрес, например 93.184.216.34. Людям трудно запоминать такие числа, поэтому придумали доменные имена.","DNS — «телефонная книга» интернета. Когда вы вводите адрес сайта, браузер спрашивает у DNS-сервера соответствующий IP-адрес и только затем подключается к серверу.","Из-за нехватки адресов старого формата IPv4 (их около 4,3 млрд) постепенно внедряется IPv6, где количество адресов практически неограниченно."],uz:["Tarmoqdagi har bir qurilmaning IP-manzili bor, masalan 93.184.216.34. Odamlar uchun bunday raqamlarni eslab qolish qiyin, shuning uchun domen nomlari o'ylab topilgan.","DNS — internetning «telefon kitobi». Sayt manzilini kiritganingizda brauzer DNS-serverdan tegishli IP-manzilni so'raydi va shundan keyingina serverga ulanadi.","Eski IPv4 formatidagi manzillar (taxminan 4,3 mlrd) yetishmagani sababli manzillar soni amalda cheksiz bo'lgan IPv6 bosqichma-bosqich joriy etilmoqda."]}},{title:{ru:"HTTP и безопасность",uz:"HTTP va xavfsizlik"},content:{ru:["Браузер и сервер общаются по протоколу HTTP: браузер отправляет запрос, сервер возвращает ответ с кодом состояния — например, 200 (успех) или 404 (страница не найдена).","HTTPS — защищённая версия HTTP. Данные шифруются, поэтому посторонний не сможет прочитать пароль или номер карты при передаче. Значок замка в адресной строке говорит о защищённом соединении.","Базовые правила цифровой гигиены: уникальные пароли, двухфакторная аутентификация, своевременное обновление программ и осторожность с подозрительными ссылками."],uz:["Brauzer va server HTTP protokoli orqali muloqot qiladi: brauzer so'rov yuboradi, server esa holat kodi bilan javob qaytaradi — masalan, 200 (muvaffaqiyat) yoki 404 (sahifa topilmadi).","HTTPS — HTTPning himoyalangan versiyasi. Ma'lumotlar shifrlanadi, shuning uchun begona shaxs uzatish paytida parol yoki karta raqamini o'qiy olmaydi. Manzil satridagi qulf belgisi himoyalangan ulanishdan dalolat beradi.","Raqamli gigiyenaning asosiy qoidalari: takrorlanmas parollar, ikki bosqichli autentifikatsiya, dasturlarni o'z vaqtida yangilash va shubhali havolalarga ehtiyotkorlik."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"law-theory",genre:"law",subjects:[],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Теория государства и права",uz:"Davlat va huquq nazariyasi"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Понятие права, нормы, источники и правоотношения.",uz:"Huquq tushunchasi, normalar, manbalar va huquqiy munosabatlar."},pdf:{ru:"books/law-theory.ru.pdf",uz:"books/law-theory.uz.pdf"},chapters:[{title:{ru:"Понятие и признаки права",uz:"Huquq tushunchasi va belgilari"},content:{ru:["Право — система общеобязательных правил поведения, установленных или санкционированных государством и обеспеченных его защитой. Оно регулирует наиболее важные общественные отношения.","Признаки права: нормативность (общие правила для неопределённого круга лиц), формальная определённость (закрепление в официальных источниках), системность и государственная обеспеченность.","Право отличается от морали: моральные нормы держатся на совести и общественном мнении, а правовые — на возможности государственного принуждения."],uz:["Huquq — davlat tomonidan o'rnatilgan yoki ruxsat etilgan va uning himoyasi bilan ta'minlangan umummajburiy xulq-atvor qoidalari tizimi. U eng muhim ijtimoiy munosabatlarni tartibga soladi.","Huquq belgilari: normativlik (noaniq doiradagi shaxslar uchun umumiy qoidalar), rasmiy aniqlik (rasmiy manbalarda mustahkamlanganlik), tizimlilik va davlat tomonidan ta'minlanganlik.","Huquq axloqdan farq qiladi: axloqiy normalar vijdon va jamoatchilik fikriga tayanadi, huquqiy normalar esa davlat majburlovi imkoniyatiga asoslanadi."]}},{title:{ru:"Норма права и источники",uz:"Huquq normasi va manbalari"},content:{ru:["Норма права обычно состоит из трёх элементов: гипотезы (условия применения), диспозиции (самого правила поведения) и санкции (последствий нарушения).","Основные источники права: нормативный правовой акт (закон, указ, постановление), правовой обычай, судебный прецедент и нормативный договор. В странах романо-германской правовой семьи главным источником является закон.","Нормативные акты образуют иерархию: на вершине — конституция, ниже — законы, затем подзаконные акты. Нижестоящий акт не может противоречить вышестоящему."],uz:["Huquq normasi odatda uchta elementdan iborat: gipoteza (qo'llash shartlari), dispozitsiya (xulq-atvor qoidasining o'zi) va sanksiya (buzilish oqibatlari).","Huquqning asosiy manbalari: normativ-huquqiy hujjat (qonun, farmon, qaror), huquqiy odat, sud pretsedenti va normativ shartnoma. Roman-german huquq oilasiga mansub mamlakatlarda asosiy manba qonun hisoblanadi.","Normativ hujjatlar ierarxiyani tashkil etadi: eng yuqorida — konstitutsiya, undan pastda — qonunlar, so'ngra qonunosti hujjatlari. Quyi hujjat yuqori hujjatga zid bo'lishi mumkin emas."]}},{title:{ru:"Правоотношения",uz:"Huquqiy munosabatlar"},content:{ru:["Правоотношение — общественная связь, урегулированная нормой права, в которой стороны обладают взаимными правами и обязанностями.","Его структура: субъекты (физические и юридические лица, государство), объект (то, ради чего возникает отношение, — вещь, услуга, нематериальное благо) и содержание (права и обязанности сторон).","Правоотношения возникают, изменяются и прекращаются на основании юридических фактов — событий (например, рождения человека) и действий (например, заключения договора)."],uz:["Huquqiy munosabat — huquq normasi bilan tartibga solingan, tomonlar o'zaro huquq va majburiyatlarga ega bo'lgan ijtimoiy aloqa.","Uning tuzilishi: subyektlar (jismoniy va yuridik shaxslar, davlat), obyekt (munosabat nima uchun yuzaga kelsa — narsa, xizmat, nomoddiy ne'mat) va mazmun (tomonlarning huquq va majburiyatlari).","Huquqiy munosabatlar yuridik faktlar — hodisalar (masalan, insonning tug'ilishi) va harakatlar (masalan, shartnoma tuzish) asosida vujudga keladi, o'zgaradi va tugaydi."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"law-const",genre:"law",subjects:["constitutional law"],level:"mid",year:2026,languages:["rus","uzb"],title:{ru:"Конституционное право",uz:"Konstitutsiyaviy huquq"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Конституция, права человека и разделение властей.",uz:"Konstitutsiya, inson huquqlari va hokimiyatlar bo'linishi."},pdf:{ru:"books/law-const.ru.pdf",uz:"books/law-const.uz.pdf"},chapters:[{title:{ru:"Конституция — основной закон",uz:"Konstitutsiya — asosiy qonun"},content:{ru:["Конституция — основной закон государства, обладающий высшей юридической силой. Она закрепляет основы конституционного строя, права и свободы человека, устройство государственной власти.","Особенности конституции: верховенство, прямое действие и особый, усложнённый порядок изменения. Все остальные законы должны ей соответствовать.","Соблюдение конституции обеспечивают органы конституционного контроля — конституционные суды, которые проверяют законы на соответствие основному закону."],uz:["Konstitutsiya — eng oliy yuridik kuchga ega bo'lgan davlatning asosiy qonuni. U konstitutsiyaviy tuzum asoslarini, inson huquq va erkinliklarini, davlat hokimiyatining tuzilishini mustahkamlaydi.","Konstitutsiyaning xususiyatlari: ustunlik, to'g'ridan-to'g'ri amal qilish va alohida, murakkablashtirilgan o'zgartirish tartibi. Boshqa barcha qonunlar unga mos bo'lishi kerak.","Konstitutsiyaga rioya etilishini konstitutsiyaviy nazorat organlari — qonunlarning asosiy qonunga muvofiqligini tekshiradigan konstitutsiyaviy sudlar ta'minlaydi."]}},{title:{ru:"Права и свободы человека",uz:"Inson huquqlari va erkinliklari"},content:{ru:["Права человека принято делить на личные (право на жизнь, свободу, неприкосновенность), политические (избирательное право, свобода объединений), социально-экономические (право на труд, образование, охрану здоровья) и культурные.","Основные права неотчуждаемы и принадлежат каждому от рождения. Государство обязано их признавать, соблюдать и защищать.","Осуществление прав одного человека не должно нарушать права и свободы других. Ограничения допускаются только законом и лишь в той мере, в какой это необходимо для защиты конституционно значимых ценностей."],uz:["Inson huquqlari odatda shaxsiy (yashash, erkinlik, daxlsizlik huquqi), siyosiy (saylov huquqi, birlashmalar erkinligi), ijtimoiy-iqtisodiy (mehnat, ta'lim, sog'liqni saqlash huquqi) va madaniy huquqlarga bo'linadi.","Asosiy huquqlar ajralmas bo'lib, tug'ilganidan boshlab har kimga tegishli. Davlat ularni tan olishi, ularga rioya qilishi va ularni himoya qilishi shart.","Bir insonning huquqlarini amalga oshirish boshqalarning huquq va erkinliklarini buzmasligi kerak. Cheklovlarga faqat qonun bilan va konstitutsiyaviy ahamiyatga ega qadriyatlarni himoya qilish uchun zarur bo'lgan darajadagina yo'l qo'yiladi."]}},{title:{ru:"Разделение властей",uz:"Hokimiyatlar bo'linishi"},content:{ru:["Принцип разделения властей предполагает, что государственная власть делится на законодательную, исполнительную и судебную. Эту идею детально обосновал французский мыслитель Шарль Монтескьё в XVIII веке.","Законодательная власть принимает законы, исполнительная организует их исполнение, судебная разрешает споры и защищает права.","Ветви власти самостоятельны, но взаимно контролируют друг друга — это система «сдержек и противовесов», которая препятствует концентрации власти в одних руках."],uz:["Hokimiyatlar bo'linishi tamoyili davlat hokimiyati qonun chiqaruvchi, ijro etuvchi va sud hokimiyatlariga bo'linishini nazarda tutadi. Bu g'oyani XVIII asrda fransuz mutafakkiri Sharl Monteskyo batafsil asoslab bergan.","Qonun chiqaruvchi hokimiyat qonunlar qabul qiladi, ijro etuvchi hokimiyat ularning ijrosini tashkil etadi, sud hokimiyati esa nizolarni hal qiladi va huquqlarni himoya qiladi.","Hokimiyat tarmoqlari mustaqil, ammo bir-birini o'zaro nazorat qiladi — bu hokimiyatning bir qo'lda to'planishiga yo'l qo'ymaydigan «tiyib turish va muvozanatlar» tizimidir."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"law-civil",genre:"law",subjects:["civil law"],level:"mid",year:2026,languages:["rus","uzb"],title:{ru:"Основы гражданского права",uz:"Fuqarolik huquqi asoslari"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Субъекты гражданского права, договор и право собственности.",uz:"Fuqarolik huquqi subyektlari, shartnoma va mulk huquqi."},pdf:{ru:"books/law-civil.ru.pdf",uz:"books/law-civil.uz.pdf"},chapters:[{title:{ru:"Субъекты гражданского права",uz:"Fuqarolik huquqi subyektlari"},content:{ru:["Участниками гражданских отношений являются физические лица (граждане), юридические лица (организации) и публично-правовые образования.","Правоспособность — способность иметь права и обязанности — возникает у гражданина с рождения. Дееспособность — способность своими действиями приобретать и осуществлять права — в полном объёме обычно наступает с 18 лет.","Юридическое лицо имеет обособленное имущество, отвечает им по своим обязательствам и может от своего имени выступать в суде."],uz:["Fuqarolik munosabatlarining ishtirokchilari jismoniy shaxslar (fuqarolar), yuridik shaxslar (tashkilotlar) va ommaviy-huquqiy tuzilmalardir.","Huquq layoqati — huquq va majburiyatlarga ega bo'lish qobiliyati — fuqaroda tug'ilgan paytdan boshlab vujudga keladi. Muomala layoqati — o'z harakatlari bilan huquqlarni egallash va amalga oshirish qobiliyati — to'liq hajmda odatda 18 yoshdan boshlanadi.","Yuridik shaxs alohida mol-mulkka ega bo'ladi, o'z majburiyatlari bo'yicha shu mol-mulk bilan javob beradi va sudda o'z nomidan ishtirok eta oladi."]}},{title:{ru:"Гражданско-правовой договор",uz:"Fuqarolik-huquqiy shartnoma"},content:{ru:["Договор — соглашение двух или более лиц об установлении, изменении или прекращении гражданских прав и обязанностей. Это главный инструмент имущественного оборота.","Договор считается заключённым, когда стороны достигли согласия по всем существенным условиям, прежде всего о предмете. Для некоторых договоров закон требует письменной или нотариальной формы.","Ключевой принцип — свобода договора: стороны сами решают, заключать ли договор, с кем и на каких условиях, но в рамках закона."],uz:["Shartnoma — ikki yoki undan ortiq shaxsning fuqarolik huquq va majburiyatlarini belgilash, o'zgartirish yoki bekor qilish to'g'risidagi kelishuvi. Bu mulkiy muomalaning asosiy vositasidir.","Tomonlar barcha muhim shartlar, eng avvalo shartnoma predmeti bo'yicha kelishuvga erishganda shartnoma tuzilgan hisoblanadi. Ayrim shartnomalar uchun qonun yozma yoki notarial shaklni talab qiladi.","Asosiy tamoyil — shartnoma erkinligi: tomonlar shartnoma tuzish-tuzmaslikni, kim bilan va qanday shartlarda tuzishni o'zlari hal qiladi, biroq qonun doirasida."]}},{title:{ru:"Право собственности",uz:"Mulk huquqi"},content:{ru:["Право собственности включает три правомочия: владение (фактическое обладание вещью), пользование (извлечение её полезных свойств) и распоряжение (определение юридической судьбы вещи — продажа, дарение, завещание).","Собственник может защищать своё право с помощью виндикационного иска (истребование вещи из чужого незаконного владения) и негаторного иска (устранение нарушений, не связанных с лишением владения).","Право собственности не абсолютно: собственник не должен нарушать права других лиц и требования закона, например экологические и градостроительные нормы."],uz:["Mulk huquqi uchta vakolatni o'z ichiga oladi: egalik qilish (narsaga amalda ega bo'lish), foydalanish (uning foydali xususiyatlarini olish) va tasarruf etish (narsaning yuridik taqdirini belgilash — sotish, hadya qilish, vasiyat qilish).","Mulkdor o'z huquqini vindikatsion da'vo (narsani o'zganing g'ayriqonuniy egaligidan talab qilib olish) va negator da'vo (egalikdan mahrum qilish bilan bog'liq bo'lmagan buzilishlarni bartaraf etish) yordamida himoya qilishi mumkin.","Mulk huquqi mutlaq emas: mulkdor boshqa shaxslarning huquqlarini va qonun talablarini, masalan, ekologik va shaharsozlik normalarini buzmasligi kerak."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"insurance-chernova-t1",genre:"economics",type:"textbook",year:2010,languages:["rus"],subjects:["insurance","finance"],title:{ru:"Страхование: экономика, организация, управление. Том 1",uz:"Sug'urta: iqtisodiyot, tashkil etish, boshqaruv. 1-jild"},author:{ru:"Под ред. Г. В. Черновой",uz:"G. V. Chernova tahriri ostida"},publisher:"Экономика · Учебники экономического факультета СПбГУ",description:{ru:"Учебник экономического факультета СПбГУ о сущности страхования, страховании как методе управления риском, классификации страховой деятельности, страховом продукте, договоре страхования и структуре страхового рынка.",uz:"SPbDU iqtisodiyot fakulteti darsligi: sug'urtaning mohiyati, xavfni boshqarish usuli sifatida sug'urta, sug'urta faoliyati tasnifi, sug'urta mahsuloti, sug'urta shartnomasi va sug'urta bozori tuzilmasi."},format:"pdf",pdf:"books/pdf/insurance-chernova-t1.pdf",cover:"books/covers/insurance-chernova-t1.jpg",pagesDir:"books/pages/insurance-chernova-t1",pageCount:11,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"history-economic-thought",genre:"economics",type:"textbook",year:2014,languages:["rus"],subjects:["economic history"],title:{ru:"История экономических учений",uz:"Iqtisodiy ta'limotlar tarixi"},author:{ru:"И. А. Благих, А. Н. Дубянский; под ред. А. Н. Дубянского",uz:"I. A. Blagix, A. N. Dubyanskiy; A. N. Dubyanskiy tahriri ostida"},publisher:"Юрайт, Москва · Учебник для академического бакалавриата",description:{ru:"Учебник СПбГУ, допущенный для студентов экономических направлений: развитие экономической мысли от философов древности до первых научных школ, классическая политэкономия, марксизм и экономические учения XIX–XX веков.",uz:"Iqtisodiy yo'nalish talabalari uchun SPbDU darsligi: qadimgi faylasuflardan birinchi ilmiy maktablargacha iqtisodiy fikr rivoji, klassik siyosiy iqtisod, marksizm va XIX–XX asrlar iqtisodiy ta'limotlari."},format:"pdf",pdf:"books/pdf/history-economic-thought.pdf",cover:"books/covers/history-economic-thought.jpg",pagesDir:"books/pages/history-economic-thought",pageCount:7,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"internationales-marketing",genre:"economics",type:"textbook",year:null,languages:["ger","eng"],subjects:["marketing","management"],title:{ru:"Internationales Marketing in Transformationsländern",uz:"Internationales Marketing in Transformationsländern"},author:{ru:"Kerstin Pezoldt, Alexandra Koval (при участии С. Сутырина, О. Трофименко, Л. Поповой)",uz:"Kerstin Pezoldt, Alexandra Koval (S. Sutyrin, O. Trofimenko, L. Popova ishtirokida)"},publisher:"UVK Verlag, München · utb.",description:{ru:"Немецкоязычный учебник по международному маркетингу в странах с переходной экономикой (часть глав на английском): основы международного маркетинга, цифровизация, теория трансформации, анализ рынков и маркетинговые стратегии.",uz:"O'tish iqtisodiyotidagi mamlakatlarda xalqaro marketing bo'yicha nemis tilidagi darslik (ayrim boblar ingliz tilida): xalqaro marketing asoslari, raqamlashtirish, transformatsiya nazariyasi, bozor tahlili va marketing strategiyalari."},format:"pdf",pdf:"books/pdf/internationales-marketing.pdf",cover:"books/covers/internationales-marketing.jpg",pagesDir:"books/pages/internationales-marketing",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"peregovory-s-monstrami",genre:"economics",type:"business",year:null,languages:["rus"],subjects:["management"],title:{ru:"Переговоры с монстрами. Как договориться с сильными мира сего",uz:"Kuchlilar bilan muzokaralar: dunyoning qudratli kishilari bilan qanday kelishish mumkin"},author:{ru:"Игорь Рызов",uz:"Igor Rizov"},publisher:"Кремлёвская школа переговоров",description:{ru:"Деловая книга эксперта по переговорам о том, как договариваться с теми, кто сильнее: давление, манипуляции и способы сохранить свою позицию. В фрагменте — обложка и список литературы.",uz:"Muzokaralar bo'yicha ekspertning o'zidan kuchliroq tomon bilan kelishish, bosim va manipulyatsiyalarga qarshi turish haqidagi biznes kitobi. Parchada — muqova va adabiyotlar ro'yxati."},format:"pdf",pdf:"books/pdf/peregovory-s-monstrami.pdf",cover:"books/covers/peregovory-s-monstrami.jpg",pagesDir:"books/pages/peregovory-s-monstrami",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"ponyat-uzbekistan",genre:"economics",type:"popular",year:2026,languages:["rus"],subjects:["society"],title:{ru:"Понять Узбекистан. Записки странствующих социологов",uz:"O'zbekistonni tushunish. Sayohatchi sotsiologlar qaydlari"},author:{ru:"Сергей Борисов, Юлия Юшкова-Борисова",uz:"Sergey Borisov, Yuliya Yushkova-Borisova"},publisher:"Москва",description:{ru:"Социологические записки об Узбекистане: история государственности, внутреннее разнообразие страны, ценности, базар и экономика повседневности, ремёсла и традиции. Книга отнесена к разделу «Экономика» как исследование общества и хозяйственной жизни страны.",uz:"O'zbekiston haqida sotsiologik qaydlar: davlatchilik tarixi, mamlakatning ichki xilma-xilligi, qadriyatlar, bozor va kundalik iqtisodiyot, hunarmandchilik va an'analar. Kitob jamiyat va xo'jalik hayoti tadqiqoti sifatida «Iqtisodiyot» bo'limiga kiritilgan."},format:"pdf",pdf:"books/pdf/ponyat-uzbekistan.pdf",cover:"books/covers/ponyat-uzbekistan.jpg",pagesDir:"books/pages/ponyat-uzbekistan",pageCount:6,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"electronic-document-systems",genre:"programming",type:"textbook",year:null,languages:["rus"],subjects:["management information systems","information technology"],title:{ru:"Системы электронного документооборота",uz:"Elektron hujjat aylanishi tizimlari"},author:{ru:"А. А. Мусалиев, Б. А. Бегалов, Е. А. Мохова",uz:"A. A. Musaliyev, B. A. Begalov, Ye. A. Moxova"},publisher:"Ташкентский государственный экономический университет, Ташкент",description:{ru:"Учебное пособие о концепции и технологиях систем электронного документооборота (СЭД): классификация и свойства СЭД, ECM-системы, анализ мирового и российского рынка, выбор и внедрение СЭД, электронный документооборот в государственном управлении.",uz:"Elektron hujjat aylanishi tizimlari (EHAT) konsepsiyasi va texnologiyalari haqida o'quv qo'llanma: EHAT tasnifi va xususiyatlari, ECM-tizimlar, jahon va Rossiya bozori tahlili, EHATni tanlash va joriy etish, davlat boshqaruvida elektron hujjat aylanishi."},format:"pdf",pdf:"books/pdf/electronic-document-systems.pdf",cover:"books/covers/electronic-document-systems.jpg",pagesDir:"books/pages/electronic-document-systems",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"digital-strategy",genre:"programming",type:"textbook",year:2024,languages:["uzb"],subjects:["management information systems","information technology"],title:{ru:"Рақамли стратегия ва ахборот тизимлари (Цифровая стратегия и информационные системы)",uz:"Raqamli strategiya va axborot tizimlari"},author:{ru:"Б. А. Бегалов, Р. А. Дадабаева",uz:"B. A. Begalov, R. A. Dadabayeva"},publisher:"Oltin qalam nashriyoti, Тошкент · ТДИУ",description:{ru:"Учебник на узбекском языке для магистрантов специальности «Цифровая экономика»: бизнес-модели и конкурентные стратегии, информационные системы в организации, электронный бизнес, управление ИТ-проектами и цифровая трансформация.",uz:"«Raqamli iqtisodiyot» mutaxassisligi magistrlari uchun darslik: biznes-modellar va raqobatbardosh strategiyalar, tashkilotda axborot tizimlari, elektron biznes, AT loyihalarini boshqarish va raqamli transformatsiya."},format:"pdf",pdf:"books/pdf/digital-strategy.pdf",cover:"books/covers/digital-strategy.jpg",pagesDir:"books/pages/digital-strategy",pageCount:5,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"pravovedenie-67-4",genre:"law",type:"journal",year:2023,languages:["rus","eng"],subjects:["comparative law","constitutional law","civil law"],title:{ru:"Правоведение. Т. 67, № 4 (2023)",uz:"Pravovedeniye. 67-jild, 4-son (2023)"},author:{ru:"Научно-теоретический журнал СПбГУ",uz:"SPbDU ilmiy-nazariy jurnali"},publisher:"Санкт-Петербургский государственный университет",description:{ru:"Выпуск «Comparemus!» памяти профессора Г. Креспи Регицци: конституционное регулирование интернет-платформ в США, развитие российского административного права, реестры недвижимости Германии и России, санкции и договорные обязательства.",uz:"Professor G. Krespi Regitstsi xotirasiga bag'ishlangan «Comparemus!» soni: AQShda internet-platformalarni konstitutsiyaviy tartibga solish, Rossiya ma'muriy huquqi, Germaniya va Rossiya ko'chmas mulk reyestrlari, sanksiyalar va shartnoma majburiyatlari."},format:"pdf",pdf:"books/pdf/pravovedenie-67-4.pdf",cover:"books/covers/pravovedenie-67-4.jpg",pagesDir:"books/pages/pravovedenie-67-4",pageCount:2,ratios:[1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"pravovedenie-67-1",genre:"law",type:"journal",year:2023,languages:["rus","eng"],subjects:["comparative law","civil law","criminal law"],title:{ru:"Правоведение. Т. 67, № 1 (2023)",uz:"Pravovedeniye. 67-jild, 1-son (2023)"},author:{ru:"Научно-теоретический журнал СПбГУ",uz:"SPbDU ilmiy-nazariy jurnali"},publisher:"Санкт-Петербургский государственный университет",description:{ru:"Тематический выпуск «Смешанные юрисдикции. Часть I»: право Луизианы, Квебека и Шотландии, трасты, доктрина заблуждения, отпадение цели договора.",uz:"«Aralash yurisdiksiyalar. I qism» mavzuli soni: Luiziana, Kvebek va Shotlandiya huquqi, trastlar, adashish doktrinasi, shartnoma maqsadining yo'qolishi."},format:"pdf",pdf:"books/pdf/pravovedenie-67-1.pdf",cover:"books/covers/pravovedenie-67-1.jpg",pagesDir:"books/pages/pravovedenie-67-1",pageCount:2,ratios:[1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"pravovedenie-66-3",genre:"law",type:"journal",year:2022,languages:["rus","eng"],subjects:["comparative law","civil law"],title:{ru:"Правоведение. Т. 66, № 3 (2022)",uz:"Pravovedeniye. 66-jild, 3-son (2022)"},author:{ru:"Научно-теоретический журнал СПбГУ",uz:"SPbDU ilmiy-nazariy jurnali"},publisher:"Санкт-Петербургский государственный университет",description:{ru:"Выпуск о праве Республики Корея: семейное право, общая собственность, аренда «чонсе», наследование, внедоговорная ответственность в двух Кореях, ипотека морских судов.",uz:"Koreya Respublikasi huquqiga bag'ishlangan son: oila huquqi, umumiy mulk, «chonse» ijarasi, meros, ikki Koreyada shartnomadan tashqari javobgarlik, dengiz kemalari ipotekasi."},format:"pdf",pdf:"books/pdf/pravovedenie-66-3.pdf",cover:"books/covers/pravovedenie-66-3.jpg",pagesDir:"books/pages/pravovedenie-66-3",pageCount:2,ratios:[1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"pravovedenie-66-2",genre:"law",type:"journal",year:2022,languages:["rus","eng"],subjects:["comparative law","civil law"],title:{ru:"Правоведение. Т. 66, № 2 (2022)",uz:"Pravovedeniye. 66-jild, 2-son (2022)"},author:{ru:"Научно-теоретический журнал СПбГУ",uz:"SPbDU ilmiy-nazariy jurnali"},publisher:"Санкт-Петербургский государственный университет",description:{ru:"Статьи по сравнительному гражданскому праву: функции регистрационной системы, доктрина заблуждения, купля-продажа в исламской традиции, договор репо, защита добросовестного приобретателя недвижимости в КНР.",uz:"Qiyosiy fuqarolik huquqi bo'yicha maqolalar: ro'yxatga olish tizimining vazifalari, adashish doktrinasi, islom an'anasida oldi-sotdi, repo shartnomasi, XXRda ko'chmas mulkni insofli oluvchini himoya qilish."},format:"pdf",pdf:"books/pdf/pravovedenie-66-2.pdf",cover:"books/covers/pravovedenie-66-2.jpg",pagesDir:"books/pages/pravovedenie-66-2",pageCount:2,ratios:[1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"monitoring-pravoprimeneniya",genre:"law",type:"collection",year:null,languages:["rus"],subjects:["jurisprudence","civil law"],title:{ru:"Мониторинг правоприменения 2022–2023. Труды экспертов СПбГУ",uz:"Huquqni qo'llash monitoringi 2022–2023. SPbDU ekspertlari asarlari"},author:{ru:"Под науч. ред. С. А. Белова, Н. М. Кропачева",uz:"S. A. Belov, N. M. Kropachev ilmiy tahriri ostida"},publisher:"Издательство Санкт-Петербургского университета",description:{ru:"Сборник экспертных исследований правоприменительной практики: трудовое и социальное право, административное право и процесс, гражданское право, цифровые технологии и практика Конституционного суда.",uz:"Huquqni qo'llash amaliyoti bo'yicha ekspert tadqiqotlari to'plami: mehnat va ijtimoiy huquq, ma'muriy huquq va jarayon, fuqarolik huquqi, raqamli texnologiyalar va Konstitutsiyaviy sud amaliyoti."},format:"pdf",pdf:"books/pdf/monitoring-pravoprimeneniya.pdf",cover:"books/covers/monitoring-pravoprimeneniya.jpg",pagesDir:"books/pages/monitoring-pravoprimeneniya",pageCount:5,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"transnational-relations",genre:"law",type:"monograph",year:null,languages:["rus"],subjects:["international law","conflict of laws"],title:{ru:"Правовое регулирование транснациональных отношений",uz:"Transmilliy munosabatlarni huquqiy tartibga solish"},author:{ru:"Л. Н. Галенская",uz:"L. N. Galenskaya"},publisher:"Издательство Санкт-Петербургского университета",description:{ru:"Система правового регулирования международных отношений, принципы и субъекты транснационального права, правовое положение юридических и физических лиц, международных организаций и ТНК, источники и применение транснационального права.",uz:"Xalqaro munosabatlarni huquqiy tartibga solish tizimi, transmilliy huquq tamoyillari va subyektlari, yuridik va jismoniy shaxslar, xalqaro tashkilotlar va TMKlarning huquqiy holati, transmilliy huquq manbalari."},format:"pdf",pdf:"books/pdf/transnational-relations.pdf",cover:"books/covers/transnational-relations.jpg",pagesDir:"books/pages/transnational-relations",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"private-international-law",genre:"law",type:"lectures",year:1999,languages:["rus"],subjects:["conflict of laws","international law"],title:{ru:"Международное частное право. Курс лекций",uz:"Xalqaro xususiy huquq. Ma'ruzalar kursi"},author:{ru:"В. П. Звеков",uz:"V. P. Zvekov"},publisher:"НОРМА — ИНФРА-М, Москва",description:{ru:"Классический курс лекций: предмет и метод международного частного права, коллизионное и материальное право, источники, коллизионные нормы и их применение, международный гражданский процесс.",uz:"Klassik ma'ruzalar kursi: xalqaro xususiy huquq predmeti va usuli, kolliziya va moddiy huquq, manbalar, kolliziya normalari va ularni qo'llash, xalqaro fuqarolik jarayoni."},format:"pdf",pdf:"books/pdf/private-international-law.pdf",cover:"books/covers/private-international-law.jpg",pagesDir:"books/pages/private-international-law",pageCount:10,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"philosophy-of-law",genre:"law",type:"monograph",year:2026,languages:["rus"],subjects:["jurisprudence"],title:{ru:"Коммуникативная философия права. Введение в философскую антропологию права и морали",uz:"Huquqning kommunikativ falsafasi. Huquq va axloq falsafiy antropologiyasiga kirish"},author:{ru:"А. В. Поляков",uz:"A. V. Polyakov"},publisher:"НОРМА, Москва",description:{ru:"Монография о коммуникативной антропологии права: персонализм, взаимное правовое признание, борьба за признание в истории идей, коммуникативные ценности русской философии права и универсальные правовые ценности.",uz:"Huquqning kommunikativ antropologiyasi haqida monografiya: personalizm, o'zaro huquqiy tan olish, g'oyalar tarixida tan olinish uchun kurash, rus huquq falsafasining kommunikativ qadriyatlari."},format:"pdf",pdf:"books/pdf/philosophy-of-law.pdf",cover:"books/covers/philosophy-of-law.jpg",pagesDir:"books/pages/philosophy-of-law",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"morskoe-pravo-2022-4",genre:"law",type:"journal",year:2022,languages:["rus","eng"],subjects:["maritime law","international law"],title:{ru:"Морское право / Maritime Law Journal. Выпуск 4/2022",uz:"Dengiz huquqi / Maritime Law Journal. 4/2022-son"},author:{ru:"Гл. ред. К. И. Краснокутский",uz:"Bosh muharrir K. I. Krasnokutskiy"},publisher:"Ассоциация морского права RUMLA",description:{ru:"Первый в России двуязычный (русско-английский) журнал о морском праве: новости CMI, обзор судебной практики, статьи о перевозке грузов и аресте судов, унификация морского права.",uz:"Rossiyadagi birinchi ikki tilli (rus-ingliz) dengiz huquqi jurnali: CMI yangiliklari, sud amaliyoti sharhi, yuk tashish va kemalarni hibsga olish haqidagi maqolalar, dengiz huquqini unifikatsiya qilish."},format:"pdf",pdf:"books/pdf/morskoe-pravo-2022-4.pdf",cover:"books/covers/morskoe-pravo-2022-4.jpg",pagesDir:"books/pages/morskoe-pravo-2022-4",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"uzbekistan-laws-1992",genre:"law",type:"laws",year:1992,languages:["uzb","rus"],subjects:["civil law","constitutional law"],title:{ru:"Республика Узбекистан. Законы и указы (Ўзбекистон Республикаси. Қонун ва фармонлар)",uz:"O'zbekiston Respublikasi. Qonun va farmonlar"},author:{ru:"Сборник нормативных актов",uz:"Normativ hujjatlar to'plami"},publisher:"Ўзбекистон, Ташкент",description:{ru:"Двуязычный сборник первых законов независимого Узбекистана: о внешнеэкономической деятельности, иностранных инвестициях, собственности, гражданстве, разгосударствлении и приватизации, предприятиях, банках и налогах.",uz:"Mustaqil O'zbekistonning ilk qonunlari ikki tilli to'plami: tashqi iqtisodiy faoliyat, xorijiy investitsiyalar, mulk, fuqarolik, davlat tasarrufidan chiqarish va xususiylashtirish, korxonalar, banklar va soliqlar to'g'risida."},format:"pdf",pdf:"books/pdf/uzbekistan-laws-1992.pdf",cover:"books/covers/uzbekistan-laws-1992.jpg",pagesDir:"books/pages/uzbekistan-laws-1992",pageCount:3,ratios:[1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"notarius-kundaligi",genre:"law",type:"stories",year:2022,languages:["uzb"],subjects:["civil law","notary"],title:{ru:"Нотариус кундалиги (Дневник нотариуса)",uz:"Notarius kundaligi"},author:{ru:"Нотариальная палата Узбекистана",uz:"O'zbekiston Notarial palatasi"},publisher:"«Азмир нашр принт», Тошкент",description:{ru:"Сборник на узбекском языке: истории из практики нотариусов Узбекистана, роль нотариата в формировании имиджа нового Узбекистана, история института нотариата.",uz:"O'zbekiston notariuslari amaliyotidan hayotiy hikoyalar to'plami: Yangi O'zbekiston imijini shakllantirishda notariatning o'rni, notariat instituti tarixi."},format:"pdf",pdf:"books/pdf/notarius-kundaligi.pdf",cover:"books/covers/notarius-kundaligi.jpg",pagesDir:"books/pages/notarius-kundaligi",pageCount:9,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"siyosatshunoslik",genre:"law",type:"textbook",year:2024,languages:["uzb"],subjects:["political science"],title:{ru:"Сиёсатшунослик (Политология)",uz:"Siyosatshunoslik"},author:{ru:"Мукимжон Киргизбоев",uz:"Muqimjon Qirg'izboyev"},publisher:"«Sharq», Тошкент · Университет журналистики и массовых коммуникаций Узбекистана",description:{ru:"Учебник по политологии на узбекском языке для вузов: методология науки, политика и власть, политическая система и институты, политические процессы, политическая культура, мировая политика и политическая система Нового Узбекистана. Отнесён к разделу «Право» как наука о государстве и власти.",uz:"Oliy o'quv yurtlari uchun siyosatshunoslik darsligi: fan metodologiyasi, siyosat va hokimiyat, siyosiy tizim va institutlar, siyosiy jarayonlar, siyosiy madaniyat, jahon siyosati va Yangi O'zbekiston siyosiy tizimi. Davlat va hokimiyat haqidagi fan sifatida «Huquq» bo'limiga kiritilgan."},format:"pdf",pdf:"books/pdf/siyosatshunoslik.pdf",cover:"books/covers/siyosatshunoslik.jpg",pagesDir:"books/pages/siyosatshunoslik",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"}];var xt={"insurance-chernova-t1":[`ЭКОНОМИКА,
Учебники экономического факультета СПбГУ
ОРГАНИЗАЦИЯ, УПРАВЛЕНИЕ
СТРАХОВАНИЕ
Том 1
°) Экономика`,`Учебники экономического факультета СПбГУ
СТРАХОВАНИЕ: ЭКОНОМИКА,
ОРГАНИЗАЦИЯ, УПРАВЛЕНИЕ
Том 1
Под редакцией доктора экономических
наук, профессора, заслуженного
работника Высшей школы РФ
Г.В. Черновой
<). Экономика`,`ОГЛАВЛЕНИЕ
ЧАСТЬ 1
КРАТКАЯ ХАРАКТЕРИСТИКА СТРАХОВОЙ
ДЕЯТЕЛЬНОСТИ — 13
Глава 1, Сущность страхования ‚ — 13
1.1. Основная идея и содержание страховой. операции — 14
1.2. Критерии возможности страхования рисков — 19
1.3. Нетрадиционное использование термина «страхование» 23
1.4. Цель, задачи и базовые принципы страхования — 25
1.5. Экономическая роль страхования — 28
Выводы по главе — 34
Вопросы и задания для обсуждения — 36
Глава 2. Страхование в контексте управления риском — 37
2:1; Понятие. риска, ‚с еуьной своьретиь чан юещавкин $. 37
2.1.1. Неоднозначность понятия риска паха эвенки С» № 37
2.1.2. Экономический риск — 38
2.1.3. Однородность рисков — 40
’ 2.2. Что такое управление риском — 41
2.2.1. Определение управления риском — 41
2.2.2. Организация управления риском — 43
2.3. Общая характеристика страхования как метода
управления риском и к ееанеееене кая Ау веде 1. 45
2.3.1. Особенности страхования как метода управления
рискам ид кзжщь сами ем с барааааеаль ть. 45
2.3.2. Последовательность принятия решений об исполь-
зовании страхования как метода управления риском — 47
2.3.3. Общая характеристика ограничений по исполь-
зованию страхования как метода управления риском — 49
2.3.4. Ограничения по особенностям отношения к риску — 50
2.3.5. Достоинства и недостатки страхования как метода
управления риском — 51`,`АВВ О ссуза х. м
Вопросы и задания для обсуждения
Глава 3. Классификация по видам страховой деятельности
3.1. Классификация по объекту страхования — 5
3.2. Другие виды классификаций — 6
3.3. Европейская классификация видов страхования
Выводы ПО Главе
Вопросы и задания для обсуждения
Глава 4. Страховой продукт и его создание — 6
4.1. Понятие страхового продукта — 66
4.2.1. Общая характеристика тарификации — 70
4.2.2. Одпородные группы — 72
4.2.3. Оценка степени риска и правила формирования
однородных групп (еее ааа ое 74
4.3. Ограничения страхового покрытия
со ЛТА АНА НИЕ 82
Вопросы и задания для обсуждения — 83
Глава 5. Договор страхования — 84
5.1. Осповные признаки договора добровольного
ИЯ ес ке зк ааа вас Зе рана 94 85
5.2. Участники страховых отношений — 87
5.3. Тиновые условия страхового договора — 90
5.4. Содержание страхового договора — 95
5.5. Заключение, действие и прекращение договора
Вопросы и задания для обсуждения — 109
Глава 6. Институциональная структура страхового рынка — 111
6.1. Общая характеристика институциональной структуры
ИЕНОВОКО ПыниЯ сер, кие 111
6.2.1. Цели и задачи страховщика — 115
6.2.2. Ограничения деятельности страховщика — 117
6.2.4. Кэитивная форма организации страховой
6.3. Уточнение понятия страхователя — 124`,`6.4. Инфраструктура страхового рынка — 128
6.4.1. Страховые посредники — 128
6.5. Смежные институты — 143
6.5.2. Профессиональные ассоциации — 145
6.5.3. Страховое образование и наука — 147
Выводы В ® САЛО: сн: : ролл зал ал ааа зона она аа 152
Вопросы и задания для обсуждения. (еее. . 153
ЧАСТЬ 2 |
ОБЩАЯ ХАРАКТЕРИСТИКА ФУНКЦИЙ
СТРАХОВЩИКА — 155
Глава 1. Функции страховщика — 155
1.1. Общая характеристика функций страховщика — 156
1.1.1. Страховой маркетинг как функция страховщика 156
1.1.2. Ценообразование как функция страховщика — 157
1.1.3. Страховой андеррайтинг как функция страховщика — 159
1.1.4. Урегулирование. убытков как функция страховщика .. 164
1.1.5. Учет как функция страховщика: .: — 167
1.1.6. Перераспределение рисков на страховом рынке
как функция страховщика — 168
1.1.7. Инвестирование как функция страховщика — 171
1.1.8. Актуарный анализ как функция страховщика — 172
1.2. Взаимосвязь функций страховщика — 173
1.2.1. Этапы ведения договора страхования — 173
1.2.2. Взаимодействие маркетинга и андеррайтинга — 175
1.2.3. Взаимодействие маркетинга и других функций — 177
1.2.4. Взаимодействие андеррайтинга и актуарного анализа. . 177
1.2.5. Взаимосвязь андеррайтинга с другими функциями — 179
1.2.6. Взаимосвязь урегулирования убытков с остальными
функциямини: анизнок ео казкрьмолею ака чае оды Буза 179
1.2.7. Взаимосвязь актуарного анализа с иными
функциями. „оон таня 180
1.2.8. Взаимосвязь инвестирования и остальных функций. .. 180
Выводы по главе — 181
Вопросы и задания для обсуждения — 183
Глава 2. Страховой маркетинг — 184
2.1. Маркетинговые исследования страхового рынка — 187`,`22. Маркетинговая стратегия и программа страховщика — 19
23. < Способы сбыта страховой продукции
2 4 Коммуникационная политика в деятельности страховой
2 5. Особенности страхового маркетинга
ВыЗоды ПО ГЛ — 21
Вопросы и задания для обсуждения. . изза ннь, 21)
Глава 3. Страховой андеррайтинг — 214
3.1. Общая характеристика андеррайтинга — 214
3.1.1. Осповные тенденции развития андеррайтинга — 215
3.1.2. Требования к подготовке андеррайтеров — 217
32. Организация андеррайтинга — 218
3.2.1. Цели и задачи андеррайтинга — 218
3.2.2. Разработка политики андеррайтиига — 220
3.2.3. Апдеррайтинговые решения и инструменты
андеррайтинга . ее рии цьь ИН 9
3.2.4. {Организационные структуры } ДЛЯ я проведения
3.3. Проведение андеррайтинга — 225
3.3.1. Процедура проведения андеррайтинга ПИ в 225
3.3.2. Андеррайтинговая информация — 221
3.3.3. Проверка (мониторинг) результатов андеррайтинга . . . 228
Вунам ее гиме — 229
Вопросы и задания для обсуждения — 232
Глава 4. Урегулирование убытков — 233
4.1. Этапы урегулирования убытков — 233
4.2. Специалисты по урегулированию убытков — 238
4.2.1. Типы специалистов, участвующих в ре
убытков . {р и ЗНА? 1 бет 8
422. Требования к к подготовке и личности специалистов
по урегулированию убытков — 440
4.3. Организация процесса урегулирования убытков АА: та 242
4.3.1. Требования к процессу урегулирования убытков — 242
43.2. Организационные структуры по урегулированио
убытков
4.3.3. Документирование процесса регулирования
о М ПЕ ТЕо_
Выводы ио главе. а ро Пса к 00
Вопросы и задания для обсуждения. чо ое 4-4 246`,`Глава 5. Перестрахование — 248
5.1. Основные понятия и определения — 248
5.2. Основные принципы перестрахования — 253
5.3. Формы перестрахования — 254
5.4. Виды перестрахования — 256
5.5. Основные договоры пропорционального перестрахования 257
5.6. Основные договоры непропорционального
перестрахования — 262
5.7. Основные этапы формирования перестраховочной
политики страховой организации — 265
5.8. Особенности рынка перестрахования — 267
Выводы п@ Главе „зу. наречь ст кишки пока а 271
Вопросы и задания для обсуждения — 272
ЧАСТЬ 3
ЭКОНОМИКА СТРАХОВОЙ ОРГАНИЗАЦИИ — 273
Глава 1. Финансы страховой организации — 273
1.1. Общая характеристика финансов страховой организации 274
1.1.1. Риски страховой организации и финансовые
источники ‘ИЙбкрытия СИ. Ри. 275
1.1.2. Брутто-премия и ее структура — 282
1.1.3. Баланс страховой организации — 288
1.2. Финансовый потенциал и финансовый результат
деятельности страховой организации — 293
1.2.1. Финансовый потенциал страховой организации
и факторы формирования финансовых ресурсов — 293
1.2.2. Формирование финансового результата страховой
ОрганиВаЦИИ ; Е: ао Е бьзов и аи 296
1.3. Показатели финансовой деятельности страховой
АВТАНИЗИЦИИ даче иклал кА ча аи Фе в 303
1.4. Цикл актуарного управления — 305
1.5. Бюджетирование финансовой деятельности страховой
организации — 307
1.5.1. Общая характеристика бюджетирования и его
оононные ЭТАПЫ — 307
1.5.2. Особенности составления проекта бюджета страховой
ОРТАНИЕОАМ - ска наклеек кая Вр 310
Вопросы и задания для обсуждения — 315`,`Глава 2. Страховые резервы — 317
2.1. Общая характеристика страховых резервов и резерва
предупредительных мероприятий — 320
2.1.1. Схема страховых резервов — 320
2.1.2. Резерв предупредительных мероприятий и его
особенности — 326
2.2. Резерв незаработанных премий — 328
2.2.2. Резерв незаработанных премий и его особенности — 335
2.3.1. Резерв заявленных, но не урегулированных убытков .. 346
2.3.2. Резерв произошедших, но не заявленных убытков — 347
2.4. Стабилизационный резерв — 396
2.4.2. Формирование и использование стабилизационного
резерва для договоров первой совокупности учетных
2.4.3. Формирование и использование стабилизационно-
го резерва для договоро? второй совокупности учетных
Я ее чак Ковохкату монви ФРИ
2.5. Резерв по страхованию жизни — 373
2.5.1. Смысл и функции резерва по страхованию жизни — 373
2.5.2. Краткое введение в методы оценки резерва по
страхованию жизни — 376
2.5.3. Особенности формирования резерва по страхо-
ванию жизни для разных типов страховых продуктов — 378
Выподы Ооела Ве: 4. ник онаь ноет ихЗеотеи 379
Вопросы и задания для обсуждения — 383
Глава 3. Финансовая устойчивость страховой организации
3.1. Общая характеристика финансовой устойчивости
и платежеспособиости страховой организации — 387
3.2. Оценка платежеспособности страховой организации
в соответствии с российским страховым законодательством .. 391
3.3. Оценка платежеспособности страховой организации
по рисковым видам страхования в соответствии с европейс-
ким страховым закоподательством — 397
3.3.2. Алгоритм оценки платежесиособности страховой
организации по рисковым видам страхования в со0т-
ветствии с европейским страховым закоподательством — 410`,`3.4. Методы расчета пормативной маржи платежеспособности
и гарантийного фонда страховой организации по рисковым
видам страхования ее И, еее евы
3.4.1. Альтернативный метод расчета пормативной маржи
платежеспособности. у ъьньь, гала ча АЖ
3.4.2. Примеры расчета альтернативных значений
индекса резерва неурегулированных убытков РТОСВ
3.4.3. Аддитивный метод расчета нормативной маржи
платежеспособноети ли + хискасохом ирирпинта кии!
3.4.4. Первый альтернативно-аддитивный метод расчета
пормативной маржи платежеспособности
3.4.5. Второй альтернативно-аддитивный метод расчета
нормативной маржи. платежеспособности
3.4.6. Предложения по размеру гарантийного фонда для
рисковых видов страхования
Выводы по главе
ооо ооо ово ооо ооо
Глава 4. Инвестиционная деятельность страховой
прганизапий и: ил. о раьн нь ва ааа оФАТАЬ
4.1. Особенност: «и.вестиционной деятельности страховой
бргамизациюи юри ольт ситиреь ис с изаценнитовны № 1.4.4
4.1.1. Инвестиционные риски страховой организации
4.1.2. Прииципы инвестиционной деятельности страховой
организации чу. така ление мочахьлго ваираеи
4.2. Правила размещения средств страховых резервов
4.2.1. Виды активов, принимаемых для покрытия
страховых резервов
4.2.2. Требования к активам, принимаемым для покрытия
страховых резервов инь сари г. приливы о. 1
4.2.3. Требования к структуре активов, принимаемых
для покрытия страховых резервов
4.2.4. Оценка соблюдения Правил размещения средств
страховых резервов иг Иберии. 4 ея НИК Бивышь
4.3. Правила размещения активов, принимаемых для
покрытия собственных средств страховщика
4.3.1. Виды активов, не принимаемых для покрытия
собственных средств страховщика
4.3.2. Виды активов, принимаемых для покрытия
собственных <Федств СТРАХОВЩИКА — 1
4.3.3. Требования к активам, принимаемым для покрытия
собственных средств страховщика`,`43.4. Требования к структуре активов, принимаемых
для покрытия собственных средств страховщика — 490
4.3.5. Оценка соблюдения правил размещения активов,
принимаемых для покрытия собственных средств
страховщика — 49
Выводы по главе — 497
Вопросы и задания для обсуждения. ‚еее ьуьнии 498
Глава 5. Инвестиционный менеджмент страховой
рана СОСО ЛАГИ а На — 900
5.1. Содержание и этапы инвестиционного менеджмента
страховой ФрганиЗАЩИИ . {хер г огрехи, деф. 501
5.1.1. Этап 1. Формулировка инвестиционных целей — 501
5.1.2. Этап 2. Формирование инвестиционной политики
и инвестиционной стратегии страховой организации — 503
5.1.3. Этап 3. Анализ активов и периода инвестирования ;.. 508
5.1.4. Этап 4. Формирование инвестиционного портфеля
К ОО ОИ сес: реа нае 528
5.1.5. Этап 5.Оценка эффективности инвестиционной
ДПИТЕЛЬНОСТИ г — 544
5.2. Инвестиционный аутсорсинг — 547
5.2.1. Инвестиционный аутсорсинг страховой организации
и его регулирование — 547
5.2.2. Преимущества и недостатки инвестиционного
аутсорсинга страховой организации — 550
Выводы ПО СЯН $5; чл: Ирка рИНоныьь а понеечь. 556
Вопросы и задания для обсуждения — 557
Глава 6. Налогообложение страховых организаций — 559
6.1. Состав налогов и сборов, уплачиваемых
организациями ‚и. ро аа о р Нан а 559
6.2. Налог на добавленную стоимость — 562
6.3. Налог на добавленную стоимость, уплачиваемый
страховыми организациями по импортным товарам — 567
6.4. Акцизы, уплачиваемые страховой организацией по
импортным товарам — 568
6.5. Ввозная таможенная пошлина — 569
6.6. Налог иа прибыль страховых организаций — 572
6.7. Транспортный налог — 592
6.9. Налог па имущество организаций ее -еььььь. 597
6.10. Налог па доходы физических лиц — 599`,`6.11. Страховые взносы по обязательному социальному
страхованию — 613
6.12. Страховые взносы по обязательному социальному
страхованию от несчастных случаев па производстве
и профессиональных заболеваний ‚. еее а: 620
Выводы по главе — 622
Вопросы и задания для обсуждения — 624
Глава 7. Бухгалтерский учет и отчетность страховой
организации — 626
7.1. Нормативное регулирование бухгалтерского учета — 627
7.2. Общие вопросы организации бухгалтерского ‘учета
в страховой организации — 629
7.3. Учетная политика страховой организации для целей
бухгалтерокоголучета" и. хак реаалекь В 2 вить. вена 634
7.4. Документирование хозяйственных операций — 637
7.5. Инвентаризация активов и пассивов — 640
7.6. План счетов бухгалтерского учета страховой
организации — 643
7.7. Бухгалтерский учет операций по договорам основного
@ЕПАХОВаНЫЯ 52.2 3: ЛАК нала риа икь ой 653
7.8. Учет операций по договорам перестраховация — 658
7.9. Учет страховых резервов — 663
7.10. Учет финансового результата и нераспределенпой
прибыли страховой организации — 670
7.11. Бухгалтерская финансовая отчетность и отчетность
в порядке падзора страховых организаций — 674
Выводы ПО ЗЯВВЕ \`\` кз нач авы ааа иные 710
Вопросы и задания для обсуждения — 711
Глава 8. Аудит страховых организаций — 713
8.1. Общая характеристика аудита — 713
8.2. Организация аудита страховой компании — 723
Выводы по главе скана на а рр Ре има 740
Вопросы и задания для обсуждения — 741
Литература — 742`],"history-economic-thought":[`ИР сеет
А ф р
Ба САНКТ.ЛЕТЕРБУРГОКИЙ
ГОСУДАРСТВЕННЫЙ УНИВЕРСИТЕТ
И. А. Благих, А. Н. Дубянский
История
экономических
учений
Под редакцией А. Н. Дубянского
УМО ВО
рекомендует Учебник
ЫБНо-опИпе.ги`,`6 68 ® САНКТ-ПЕТЕРБУРГСКИЙ
ГОСУДАРСТВЕННЫЙ УНИВЕРСИТЕТ
И. А. Благих, А. Н. Дубянский
ИСТОРИЯ
ЭКОНОМИЧЕСКИХ
УЧЕНИЙ
УЧЕБНИК ДЛЯ АКАДЕМИЧЕСКОГО БАКАЛАВРИАТА
Под редакцией А. Н. Дубянского
Научная библиотека СПбГУ
Допущено Учебно-методическим отделом высшего образования
в качестве учебника для студентов высших учебных заведений,
обучающихся по экономическим направлениям
и специальностям
Книга доступна в электронной библиотечной системе
ББНо-опИпе.ти`,`Оглавление
Принятые сокращения
Предисловие Инь вены
Водоем ий Или нд аи ванн, 10
Раздел 1. РАЗВИТИЕ ЭКОНОМИЧЕСКОЙ МЫСЛИ ОТ
ФИЛОСОФОВ ДРЕВНОСТИ ДО ПЕРВЫХ НАУЧНЫХ
ШКОЛ
Глава 1. Экономика в представлении философов
и схоластов докапиталистических эпох фо ооо ооо оо ооо оо фо оо оо фо ооо ооо 23
1.1. Общая характеристика науки Античного периода:
эмпирические обобщения и абстрактно-теоретическое
мышление — 24
1.2. Философско-экономическое наследие древних греков
1.3. Экономическая мысль Средневековья — 48
1.4. Русские книжники о гармонии «властей»,
«благе» и «благолепии» в ведении хозяйства.
Русская экономическая мысль эпохи становления
централизованного государства — 04
1.5. Экономическая мысль эпохи формирования раннего
капитализма — 64
1.6. Национальные особенности теорий эпохи меркантилизма — 71
1.7. Особенности меркантилизма в России: Ю, Крижанич,
В. Л. Ордин-Нащокин, И. Т. Посошков — 75
Вопросы и задания для самопроверки — 81
Тамы РЕФЕРЕТОВ плииз ел ВО ол 82
Глава 2. Предшественники классиков политэкономии — 83
2.1. Идеи естественного права и их воплощение в натуральной
философии и эмпирических «опытах». Эмпиризм против
РЕЦИОНаЛИ М линь рт БН ыдььь РО вби 84
2.2. Эмпиризм против рационализма: Дж. Локк и Г.-В. Лейбниц — 88
2.3)Различия в становлении английской и континентальной
‘систем политической экономии: В. Петти и П. Буагильбер — 96
\`/2.4. Экономические идеи эпохи Просвещения: Ж.-М. Вольтер,
/.2.5Физиократия как экономическое учение о единстве
_ человека й Броды ленин ВНЕ ВРА, 107`,`9 6. Иден физмократов в России. лень кат цаииины 111
Вопросы и задания для самопроверки и дазльшинини 118
Темы рефератов зоол пионы О 118
Раздел П, ЭКОНОМИЧЕСКАЯ МЫСЛЬ ЭПОХИ
ПРОМЫШЛЕННЫХ РЕВОЛЮЦИЙ
Глава 3. Формирование идей и теорий классической
политической экономни в ХУП-ХУПТ ВВ — 24
ЗА. Предмет и метод политической экономии в условиях
революции в философии и мировоззрении Нового
времени. Адам Смит и формирование школ смитианства „лы 122
3.2. Альтернативная трактовка рационального поведения
человека в концепции Ж.-Ж. Руссо иди ани ‚ — 133
3.3. Противопоставление «исторического человека»
«экономическому человеку» в немецкой исторической
школе политической экономии, 138
3.4. Эволюция в толковании предмета политической экономии.
Теория ренты и распределения Д. Рикардо, Классическая
теория заработной платы. Социалисты-рикардианцы — 162
355. Развитие социального направления политической
экономии в трудах Дж. Ст. Милля — 170
3.6. Идеи классической политэкономии в русской
экономической науке ХУ Ш — первой половины Х1Х в — 180
Вопросы и задания для самопроверки — 184
Темы рефератов — 185
Глава 4. Неортодоксальные, революционные
и реформистские версии политической экономии.
ИХ о тия, нина АННА 186
4.1. Экономические идеи социалистов-УТопистов — 187
4.2. Теории кооперативного и «коммунального»
преобразования мира, Формирование социально-
экономического направления в политической экономии — 194
4,3, Экономическая теория К. Маркса. Учение об общественно-
экономической формации, «Капитал» К. Маркса, его
содержание и структура. Теория прибавочной стоимости
Маркса. Теория общественного воспроизводства и кризисов — 198
4.4. Славянофилы и западники о путях экономического
развития России в 1840-—1850-е ТГ. нь»иииунинннининюииионинининнннуоненьньвиилння 215
4.5, Экономические идеи экономистов-народников
в пореформенный период 1860—1880-Х ГГ. „льняной, 225
4.6, Последователи и критики марксизма в России — 250
Вопросы и задания для самопроверки, ллныььнидньньньиниинииииши лин 260
ГАНЫ РОСТОВ слились оно ЗИ 260`,`Раздел Ш. КРИЗИС ПОЛИТИЧЕСКОЙ ЭКОНОМИИ
И ФОРМИРОВАНИЕ УЧЕНИЙ О МИКРОЭКОНОМИКЕ
Глава 5. Маржинализм фо ооо о сов оо ооо ооо о соо ово ооо фо о ооо ооо во фо ос оо ов оооо 263
5.1. Маржиналистская революция: истоки, причины,
последствия для экономической теории — 263
5.2. Предмет маржинализма, Общая характеристика раннего
маржинализма — 266
5.3. Методология и методы маржинализма — 271
5.4. Начала маржинализма. Австрийская школа
в экономической теории — 273
5.5. Немецкая историческая школа против маржинализма:
«дискуссия о методе в политической экономии» — 286
5.6. Теория маржинализма У. С. Джевонса — 288
5.7. Вклад Л. Вальраса в развитие теории предельной полезности — 290
5.8. Особенности предмета и метода американской школы
МВОЖИНАЛИВ МВ еее она СИ зепевжавененче 293
Вопросы и задания для самопроверки — 296
Темы для рефератов — 297
Глава 6. Формирование неоклассической теории — 298
6.1. Формирование неоклассического направления
экономической мысли. Вклад А. Маршалла в развитие
экономической теории — 298
6.2. Предмет и метод неоклассической школы — 300
6.3. Теория ценообразования: понятия равновесной цены,
эластичности спроса, периодов производства — 302
6.4. Экономическая теория благосостояния — 305
6.5. Кардиналистская и ординалистская теории полезности.
Максимизация полезности и прибыли — 307
6.6. Неоклассическая теория денег — 317
6.7. Теории монополистической и несовершенной конкуренции — 321
Вопросы и задания для самопроверки — 325
Темы для рефератов — 325
Глава 7. Проблемы теоретического познания экономики
послереволюционной России ооо ос ооо о оо оо оо оо о ор о ооо ооо о о ох ооо о ооо овоо 326
7.1. Влияние марксистско-ленинской методологии
на экономические исследования — 327
1.2. Основные направления экономической мысли
в послереволюционной РоОССИИ — 331
7.3. Трансформация теоретического марксизма в условиях
строительства социализма в отдельно взятой стране — 336
7.4. Экономическая мысль русского зарубежья (1917—1991) — 367
7.5. Советологическая экономическая мысль (1917—2003) — 383
Вопросы и задания для самопроверки — 387
Тамм рефератах с фамиорлагом феи овен пение ьаонольй 387`,`Глана 8. Вклад российских ученых в развитие мировой
экономической МЫСЛИ. + иь + ис обоо в бововъее бобов б ось бобозбодоов д бообвовоеве 388
8.1. Особенности развития экономической науки в России
в конце ХХ В. инь, нм оонмоиннафн АНН вновь 388
8.2. Вклад М. И, Туган-Барановского в развитие отечественной
экономической науки и теории экономических кризисов — 400
8.3. Особенности экономики крестьянского хозяйства в трудах
8.4. Н. Д. Кондратьев об экономической статике и динамике.
Циклы мировой экономики («циклы Кондратьева»),
проблемы экономики переходного периода в трудах
Кондратьева — 419
8.5. Традиции экономико-математической школы в России
пои аи ла итничьзьы арены орать иены 438
Вопросы и задания для самопроверки — 451
Темы рефератов — 452
Раздел ТУ. РАЗВИТИЕ СОВРЕМЕННОЙ
ЭКОНОМИЧЕСКОЙ МЫСЛИ: ОТ ДИРИЖИЗМА
И СОЦИАЛИЗМА К ИНСТИТУЦИОНАЛЬНОМУ
АНАЛИЗУ
Глава 9. Кейнсианское направление экономической мысли — 455
9.1. Научная биография Дж. М. Кейнса — 455
9.2. Предмет и метод исследования Дж. М. Кейнса — 459
9.3. Основные положения кейнсианской теории
экономического равновесия при неполной занятости — 461
9.4. Кейнсианская политика государственного регулирования — 475
9.5. Развитие кейнсианских идей в неокейнсианстве — 477
Вопросы и задания для самопроверки — 485
ТаНЫ РЕФЕЙИТОЙ гели налввониадьатььо нрава ой 485
Глава 10. Отечественная экономическая мысль в период
противостояния двух мировых систем — 486
10.1. Теоретическое обоснование путей повышения
эффективности общественного воспроизводства
в Советском Союзе в период образования мировой
10.2. Дискуссии о роли собственности при социализме,
товарном и нетоварном производстве в условиях
мирового рынка стран социалистического содружества — 500
10.3. Советская экономическая мысль в период реформ
1960—1970 гг. по совершенствованию хозяйственного
механизма («реформы А. Н. Косыгина») — 507`,`10,4, Развитие экономической мысли в работах
Л. В. Канторовича, В. С. Немчинова, В, В. Новожилова,
А, И. Абалкина, Ю. В. Яременко „линь преигнаиининиианитеан 214
Вопросы и задания для самопроверки — 92
Темы редеРОТОв лень нет пена тп 9
Глава 11. Экономическая теория ХХ в.; противостояние
И синтез ХХ ООО ООСОВОПОВОВООООВОВООВОВОВОВОВОВОЙООЩООО 523
111. Методологические особенности развития экономической
теории ХХ В Фоовоце фозьеьо ОО уосааьюоооосооое Фофовасово феоообоово росе Яро о боб ооо осо ооо ооо со вов о 523
11.2, Предмет исследования в монетаризме, Развитие теории
денег в монетаризме. Экономическая политика монетаризма — 535
11.3, Политика экономики предложения. Новая классическая
школа и гипотеза рациональных ожиданий — 541
11.4. Сущность и формы неолиберализма. Основные идеи
германского неолиберализма — 549
11.5. Теоретический вклад экономистов неоавстрийской школы
в экономическую науку — 553
Вопросы и задания для самопроверки — 556
Темы для рефератов — 556
Глава 12. Институционализм Фо ооо оо фо о о фо о ооо о о ооо оф о оо ооо о ооо ооо ооо осоо 557
12.1. Возникновение, сущность и этапы развития
институционализма. Предмет и метод институционализма — 557
12.2. Американский институционализмщ — 559
12.3. Возникновение неоинституционализма. Идеи Т. Веблена
и Дж. Гэлбрейта. Основные идеи Р. Коуза — 563
12.4. Основные подходы в рамках неоинституционализма.
Новая институциональная экономическая теория — 568
Вопросы и задания для самопроверки — 576
Темы рефератов итинозо соленое ароикаа роли ито еле 577
Глоссарий
Список рекомендуемой литературы — 609`],"internationales-marketing":[`utb.
Internationales
Marketing`,`Kerstin Pezoldt / Alexandra Koval
Internationales Marketing
in Transformationsländern
unter Mitarbeit von Sergei Sutyrin, Olga Trofimenko
und Liudmila Popova
UVK Verlag : München`,`Inhalt
Vorwort | Was Sie vorher wissen sollten — 7
1 Grundlagen zum internationalen Marketing — 11
1.1 Internationalization and the World Economy |S. Sutyrin. 11
1.2 Internationales Marketing als Wissenschaft — 19
1.3 Digitalisierung im internationalen Marketing — 27
» Wiederholungsfragen — 46
B Literallf sus nun sansan sun aan nn naar au baua pes nr 47
2 Theoretical Foundations for Transformation Countries — 51
2.1 Transformation Theory — 51
2.2 System Transformation of Countries — 61
2.3 Determinants of Transformation Countries — 72
> Review QUEStiOns. .. cc cu c cece cc ccccvceececuecs 82
ar os poe i ee ied is Be eas BEd bea nan bed kat nRa te 83
3 Umweltanalyse von Transformationslindern — 87
3.1 Internationale Marktforschung — 87
3.2 Analyse der Makroumwelt — 93
3.3 Analyse der Mikroumwelt — 102
34 Analyse der Unternehmensumwelt — 105
» Wiederholungsfragen — 109
Bis PRESS TEETEETTEPRRT PER TR oom i Kea dhe EER wes 109
4 Strategisches internationales Marketing — 113
4.1 Internationale Marketing-Konzeption — 113
4.2 Internationale Marketing-Ziele und Marketing-Strategien 114
4.3 Internationaler Markteintritt — 121
» Wiederholungsfragen — 136
i LIRGRAUE ya cee cea ed bod Poe bas £94 ee RRR OEE EER beeen 136`,`5 Marketing Mix for Transformation Countries — 139
5.1 International Product Mix — 139
5.2 Internationaler Kommunikationsmix — 151
5,3 International Price and Conditions Mix — 163
5.4 International Distribution Mix — 175
> ROVIGW QUESHIONG occ ic eed eeeseeeeeceeeyeegeaencaens 189
b LAGTAWIIG sauna ran 190
6 International Marketing in Transformation Countries: Case
BEHÄGE 5 cca nu eee san anna are 195
6.1 International B2B Marketing in Latin America: Advances
and Constraints of Power Machines — 195
6.2 International B2C Marketing in Turkey: How Tesla could
hit the jackpot | O. Trofimenko — 204
6.3 International Marketing in China: Splat success in standing
out among 500 brands |L. Popova — 215
> Review questions — 228
b Literature — 229
MAGE «ios sc ceacuusepsanaae EEE 233
Abbildungsverzeichnis — 239
Tabellenverzeichnis — 240`],"peregovory-s-monstrami":[`Игорь Рызов
Переговоры с монстрами
Как договориться с сильными мира сего`,`220 | Игорь Рызов
Литература
1. Елена Сидоренко «Тренинг влияния и противостояния
влиянию». Речь, 2005
2. Эверетт Шостром «Человек-манипулятор». Психотерапия,
3. Леонард Берковиц. «Агрессия. Причины, последствия и
контроль». Олма Пресс, 2002
4. Владимир Тарасов «Искусство управленческой борьбы».
Добрая книга, 2006
5. Джим Кэмп «”Нет”. Лучшая м ведения перегово-
ров». Добрая книга, 2011
6. Джим Кэмп «Сначала скажите “Нет”». Добрая книга, 2014
7. Дмитрий Ковпак «Не на тех напали! Как ре с грубо-
8. Дмитрий Ковпак, Андрей Каменюкин «Безопасное обще-
ние. Как стать неуязвимым». Питер, 2012
9. РобертЧалдини «Психология влияния». Питер, 1999
10. Ноа Гольдштейн, Стив Мартин, Роберт Б. Чалдини «Пси-
хология убеждения. 50 доказанных способов быть убедитель-
11. Леонид Кроль «Переговоры драконами». Класс, 2013
12. Игорь Рызов, Павел Сивожелезов «Подготовка к “Управ-
ленческому поединку” и сложным переговорам». Университет
Синергия, 2013
13. Карстен Бредемайер «Искусство словесной атаки». Аль-
пина Паблишер, 2011
14. Карстен Бредемайер «Черная риторика. Власть и магия
слова». Альпина Паблишер, 2013
15. Микаэль Крогерус, Роман Чеппелер «Книга решений. 50
моделей стратегического мышления». Олимп -— Бизнес, 2012
16. Павел Таранов. «Приемы влияния на людей». ФАИР-
17. Дейл Карнеги. «Как располагать к себе людей. Как эф-
фективно общаться с людьми. Как преодолеть тревогу и стресс.`,`Переговоры с монстрами | 221
Как преодолеть тревогу. Как сделать свою жизнь легкой и инте-
ресной. Как стать эффективным лидером». Попурри, 2012
18. Николло Макиавелли «Государь». АСТ, 2008
19. Сунь-Цзы. «Искусство войны». Эксмо, 2011
20. Карл фон Клаузевиц. «О войне». АСТ, 2010
21. Стивен Р. Кови. «7 навыков высоэффективных людей.
Мощные инструменты развития личности». Альпина Паблишер,
22.Ларри Кинг. Джилберт Билл. «Как разговаривать где
угодно, когда угодно и с кем угодно». Альпина Паблишер, 2011
23. Игорь Рызов «Кремлевская школа переговоров». Эксмо,
24. Юрий Дубинин «Мастерство переговоров»
25. Ирина Василенко «Политические переговоры»
26. Роджер Фишер, Уильям Ури, Брюс Паттон «Переговоры
без поражений»
27. Фройнд Джеймс «Переговоры каждый день. Как доби-
ваться своего в любой ситуации»
28. Роджер Фишер, Дэниэл Шапиро «Эмоциональный интел-
лект в переговорах» МИФ, 2015
29. Крисс Восс «Никаких компромиссов». Эксмо, 2017
30. Самон Синек «Начни с “Почему?”» Эксмо, 2015
31. Роберт Чалдини «Психология согласия» Эксмо, 2017
32. Рудольф Мокшанцев «Психология переговоров». Инфра-
33.Рон Макмиллан Эл Свитцлер Джозеф Гренни Керри Па-
терсон «Трудные диалоги»
езегуе уси ве! мпаг уои пероЧае». Запог@ $. Ргез$, 2013
35. Номага Ка#а «Те аг( ап4 $епсе о? певоНа{ оп»
36. Кобе: МпооКт «Ваграттр мн {Не дем»
37. Ап{Попу аппаппо «Тне Опуу ба!ез бшде Уоц'!! Емег Меед»
38. Бои а5$ 5{опе Вгисе РаКоп 5Нейа Нееп Вовег Е5Вег «ОН-
ЯсиК сопуегзанопз: Ном {о 45си5$ ма" такег по»`,"КАК ДОГОВОРИТЬСЯ С СИЛЬНЫМИ МИРА СЕГО"],"ponyat-uzbekistan":[`СЕРГЕЙ БОРИСОВ,
ЮЛИЯ ЮШКОВА-БОРИСОВА
ПОНЯТЬ УЗБЕКИСТАН
ЗАПИСКИ СТРАНСТВУЮЩИХ СОЦИОЛОГОВ
МОСКВА`,`ОГЛАВЛЕНИЕ
Книга первая. Древняя страна, молодое государство — 13
Вступительные пояснения — 17
Предыстория и история этой книги.
Страноведческая трилогия — 19
О методе «социологии опыта странствий»:
до и поела Узбёкиетана — 22
Справочные сведения — 31
Месторасположение, география — 31
Ресурсы „крек ка ниь бар на вай но ре кара ааа аа товарищи эр
Биография и риеку неф каз кри кие О ня ый ния на ва ина ба ОКЗ воз биа аи 32
Родословная узбекистанской государственности — 35
Историко-идеологическое обоснование современной
государственности РУ — 35
Три правила исследовательской работы
в «стране Узбекистан». К вопросу о колониализме
й деколонизации — 46
Внутреннее разнообразие «страны Узбекистан» — 58
О культуре «страны Узбекистан». Системообразующие черты — 76
Культура добрососедства — 76
Культура договорённости — 77
ЕЛ ТЕЖ азия Роб нк ааа вито Бик Бра нриб Би ФНБ И и Бане а Ра 79
Культура пользы — 80
ЛЕМ ежа виа же ве ке р ре вии жа иода раб а Вод риа пора ира 82
Этническое строение «страны Узбекистан».
Национальный вопро, и. заъьииье проориооьИаеьь лыьц рее 97
Постскриптум ктеме этничности: немного о сартах — 102
Лингвистическое строение ‚:, нь; каки ааа рр НИ 103
Демографическое строение «страны Узбекистан» — 12
О некоторых особенностях социальной структуры
«страны Узбекистан» — 18
Особенности поселенческой структуры страны — 18
Соседское сообщество — 120
О традиционных общественных иерархиях — 123
Миграции как производитель
особой категории населения — 126`,`С. БОРИСОВ, Ю. ЮШКОВА-БОРИСОВА
Об истории Узбекистана — страны и государства —
как источнике для социолога — 133
Самороспуск СССР: некоторые причины и последствия.
Этногенез и национальная политика в СССР — 155
«Страна Узбекистан» и внешний мир — 172
Позиционирование Узбекистана вовне — 172
Отношение к идеологии и практике пантюркизма — 176
Книга вторая. Драгоценности жизни — 181
Часть первая. Город-сад — 183
Вместо предисловия — 184
ГЕВОЙ И ЕИЕИ сана ааа ааа аа вещ помо ве а НН БН Ев вин чкь 188
Ценности узбекской ментальной культуры.
Базар драгоценностей
Второе предисловие. Базар как смысл культуры
и сердце говода зоо аа анны А, 204
Ценность изменения окружающей действительности.
Перстень жёлтого золота с изумрудом — 213
Ценность стойкого усердия.
Бронзовый браслет с синими опалами — 217
Ценность плодородия и вечного воспроизводства.
Платиновые серьги с рубинами — 220
Ценность плотности социальных связей.
Серебряное ожерелье с голубыми,
жёлтыми и розовыми топазами — 222
Ценность обладания местом в иерархии.
Диадема червонного золота с синими сапфирами — 226
Ценность правомочности обладания.
Кулон из белого золота с александритом — 235
Ценность практической локальной свободы.
Медная масляная лампа, инкрустированная
турмалинами, бериллами и аметистами — 240
Ценности, которые в узбекской культуре
выглядят несколько. иначе, аи екран ртовь 248
Ценность демократии \\5 ценность социальных связей.
Палладиевая брошь с горным хрусталём голубого оттенка,
или Почему из Аклихон вышла бы плохая ханша — 250
Ценность равенства \\5 ценность места в иерархии.
Родиевый браслет с жёлтыми цирконами.
И при чём тут О ЦЕ В ы ирранвии Еы 277
Ценность сильного государства \\5 ценность плодородия.
Цепочка из ювелирной стали византийского плетения.
Когда семья важнее росударетван: о. 0. 290`,`ПОНЯТЬ УЗБЕКИСТАН
Ценность гражданской свободы
\\у5 ценность свободы локальной.
Мельхиоровый чокер с подвесами из хрусталя.
Хонимди прогоняет Бледноглазую старуху
Ценность сохранения окружающей среды
у5 ценность изменения окружающей природной
действительности и преобразования мира.
Клипсы из пластика, собранного в океане,
с необработанным янтарём.
Почему я не отдам моих рек
Ценность верховенства закона
у5 ценность правомочности обладания.
Титановая печатка с эмалевыми вставками.
Почему расчёска не принадлежит Бирлашбеку — 344
Ценность прогресса \\5 ценность стойкого усердия.
Иридиевые серьги с наноизумрудом.
Почему я сама мою раковины в отелях — 366
Часть вторая. Проявления ценностей — 385
Ценностные объекты. Ткани Востока — 387
Дом как ценностный объект.
Отрез’адраса в 50 аршин — 390
Семья как результат объективизации ценности
социальных связей, плодородия и иерархийю
Пять отрезов, каждый в 20 аршин,
шёлкового муслина и бекасаба — 398
Должности, звания, дипломы и награды
как комплекс символических объектов.
Атлас на рубашку и бархат на халат — 4
Дети как важнейший ценностный объект,
символ преображения окружающей
действительности и плодородия человека,
символ вечности. По 10 аршинов шармеза
и тафты, по 20 алачи и алака,
и ещё 30 аршинов бязи, да ещё миткаль на сюзане — 425
Деньги как символ всего комплекса ценностей.
Отрез золотой парчи длиною
Или лучше взять пол-аршина алтабаса? — 439
Часть третья. Жизненные модели и сценарии
Благовония и специи — 452
Круги родства. Три пиалы зиры — 452
Семья как экономическая единица.
Бельшая пиала имбирВя, „ии вакь рьяно КЕ НЫЕ Иьи 456`,`С. БОРИСОВ, Ю. ЮШКОВА-БОРИСОВА
Семья как социальная единица.
По пиале кориандра (кинзы) и базилика (райхона) — 458
Семья как финансовая единица.
Мивкаль шафрана, ‚икру сепия ПФ ИКАО 46]
Возможные перемены.
Два килограмма узбекских лимонов — 464
Брак как результат договорённостей.
Пиала острого красного перца — 474
Вторая жена. Баночка маринованного анзура,
РЭРНОГО-ЗЛУКа, лака орга ра рр иран ья вая в И а овца. 486
Слёзы келинок. Тюбетейка кунжута
и немного бриллиантов в ВОДе — 490
Женщины в чёрном. Блюдо счёрным тмином и бутылочка
с благоухающим чёрным афганским маслом — 525
Демографические преимущества Узбекистана.
Мешочек укропа и пузырёк с розовым маслом — 560
Миграция и межнациональный мир.
Чёрный перец горошком, большой мешок — 580
Прощаниеу ворот — 622`,`СЕРГЕЙ БОРИСОВ
ЮЛИЯ ЮШКОВА-БОРИСОВА`],"electronic-document-systems":[`МИНИСТЕРСТВО ВЫСШЕГО И СРЕДНЕГО
СПЕЦИАЛЬНОГО ОБРАЗОВАНИЯ
РЕСПУБЛИКИ УЗБЕКИСТАН
ТАШКЕНТСКИЙ ГОСУДАРСТВЕННЫЙ
ЭКОНОМИЧЕСКИЙ УНИВЕРСИТЕТ
А.А.Мусалиев,
Б.А.Бегалов,
Е.А.Мохова
СИСТЕМЫ
ЭЛЕКТРОННОГО
ДОКУМЕНТООБОРОТА
ТАШКЕНТ`,`СОДЕРЖАНИЕ
Введенис — 3
ГЛАВА 1. КОНЦЕПЦИЯ СИСТЕМ ЭЛЕКТРОННОГО
ДОКУМЕНТООБОРОТА — 7
1. 1. Основные понятия и определения системы документации — 7
1. 2. Подходы к совершенствованию систем документации — 12
1.3. Назначение систем электронного документооборота — 15
1.4. Основные свойства СЭД
1.5. Технологии электронного документооборота — 21
1.6. “Современные” системы электронного документооборота — 27
1.7. Виды систем электронного документооборота — 31
1.8. Классификация СЭД — 33
19 -ЕСМасиеемых. Плиния оон дни реке 37
ГЛАВА 2. АНАЛИЗ СОВРЕМЕННОГО СОСТОЯНИЯ
РЫНКА СЭД — 41
59° Российский РЫНОК СЭД — 48
2.3. Применения СЭД в различных отраслях ЭКОНОМИКИ — 50
ГЛАВА 3. ВЫБОР СИСТЕМ ЭЛЕКТРОННОГО
ДОКУМЕНТООБОРОТА — 59
3. 1. Особенности выбора СЭД — 59
3.2. Выбор СЭД: взгляд заказчика — 62
ГЛАВА 4. ОСОБЕННОСТИ ВНЕДРЕНИЯ СЭД жел папа ьиНю — 72
4.1.Методология внедрения СЭД — 72
4.2.Внедрение систем электронного документооборота:
проблемы и решения — 75
4. 3. Особенности разных предприятий и видов деятельности — 81
4. 4. Оценка эффективности и возврата инвестиций от внедрения
систем электронного документооборота — 84
ГЛАВА 5. СИСТЕМЫ ЭЛЕКТРОННЫХ ДОКУМЕНТОВ
В ГОСУДАРСТВЕННОМ УПРАВЛЕНИИ. наименований 95
5.1. Цели, задачи и принципы построения
электронного правительства — 96
5.2. Составляющие эффективности системы государственного
управления — 104`,`5.3. Результаты внедрения электронных правительств — 112
5.4. СЭД - необходимая предпосылка к повышению эффективности
работы государственных органов — 114
ЗАКЛЮЧЕНИЕ, инд ль ль Феи довво каза озьивав вова вавивьвовешивь 121
ПИВА, оли роки нони новин икпазиааная 124`,`А.А. МУСАЛИЕВ,
Б.А.БЕГАЛОВ,
Е.А.МОХОВА
СИСТЕМЫ
ЭЛЕКТРОННОГО
ДОКУМЕНТООБОРОТА`],"digital-strategy":[`УЗБЕКИСТОН РЕСПУБЛИКАСИ ОЛИЙ ТАЪЛИМ, ФАН ВА
ИННОВАЦИЯЛАР ВАЗИРЛИГИ
ТОШКЕНТ ДАВЛАТ ИКТИСОДИЕТ УНИВЕРСИТЕТИ
БЕГАЛОВ Б.А., ДАДАБАЕВА Р.А.
РАКАМЛИ СТРАТЕГИЯ ВА
АХБОРОТ ТИЗИМЛАРИ
“Ракамли иктисодиёт” магистратура
мутахассислигида тахсил олаётган магистрлар учун
дарслик сифатида тавсия этилган
“ОГЛИХ ОАГАМ МАЗНВТУОТГ>`,`МУНДАРИЖА
1-БОБ. БИЗНЕС-МОДЕЛЛАРИ ВА
РАКОБАТБАРДОШ СТРАТЕГИЯЛАР
“Ракамли стратегия ва ахборот тизимлари” курсининг пред-
МЕеТИ Ва ВАЗИФаларИ, кники рр кокиирзриироцидучеиежиния ы
Бизнес-модел тушунчаси — 17
ЕТИАТОГИЯ: ГУПТУНУ ОИ ооиакивьвогеа реки ранки жека нхно 2
Асосий терминология. Ташкилотларда ахборот тизимлари- 30
сое ф Мо стосвс) ОАУИ
НИЗОрЯТ ОЯВОЛЛАЮИ,. „.езитобенаениодиииаь нь она рии 31
ВАА ночу бУЙИЧЯ ТЬНТ бАНОЛИЕ ВИ, нрава ив ьиашьнвьвиниы 31
КИЙР ииинивлиьй мл вираж йа Вова лоьне Нк а ррарожажииюли 33
П-БОБ. ТАШКИЛОТ ВА УНИНГ АТРОФ-МУХИТИ
Тизимнинг асосий тушунчаси. Тизимларнинг таснифланиши. 37
Тазимлернивтг турнир И иооденииорь бодр уреоко вровень
Ташкилотнинг атроф-мухитиИ — 40
| сек маны о ИОН ЧИ ЧР ОИ 44
Ташкилот менежерларининг функциялари — 45
Вазорит оаволларИ нокии осень нап ввьномавиыа 48
Мавзу буйича тест саволлари — 48
Ш-БОБ. ТАШКИЛОТДАГИ СТРАТЕГИЯЛАРНИНГ ТУРЛАРИ
Ташкилот фаолиятида стратегиянинг ахамияти — 50
АДЗЕЛИИЯ МЕЗИНТИИИ ооо ерниниеваковннит не ирияиеиня 53
Бетита. карякатлявтирувчи КУ оон пани вины 56
Кийматни ошириш занжири — 58
сч соонин ть ООО ОРЗ 63
Мавзу буйича тест саволлари — 63
АРНЕ 64
ГУ-БОБ. АХБОРОТ ТИЗИМЛАРИ ВА
РАКАМЛИ ТАШКИЛОТЛАР
Ахборот тизимларининг асосий компонентлари — 65
Техник воситалар ва уларнинг ривожланиш тенденциялари — 68
Компьютернинг дастурий таъминоти ва унинг ривожланиб
ВОТ ТЕНДЕНЦИЯ ИА И согонилеаинииииннини нием иен еиенккь 70
Телекоммуникация воситалари — 73
Назорат Ввоз ева вн кони 76
Мавзу буйича тест саволлари — 76
ВОИ, панакниииннови панно зип оби пива аби 77`,`У-БОБ. АХБОРОТ ТИЗИМЛАРИНИНГ ТУРЛАРИ
5.1. Ташкилотдаги ахборот тизимларининг турлари — 78
{5.2. Транзакцияларни кайта ишлаш ахборот тизимлари. Уларнинг Н
асосий функциялари ва таркибий кисмлари
$ 5.3. Бошкарув ахборот тизимининг функциялари — 86
$ 5.4. Карорлар кабул килишни куллаб-кувватлаш ахборот тизим- 99
ларининг имкониятларИ
$5.5. Рахбарлар карорларини куллаб-кувватлаш ахборот тизим- 10
ДЕ, наити НЗ
$ 5.6. Интеллектуал тизимлар хакида умумий маълумотлар
$5.7. Эксперт тизимларининг асосий вазифалари ва функционал т
БЛИНОВ 3
Незорат саволлари..-лальрленеииниауиеииоО 118
Мавзу буйича тест саволлари — 119
У1-БОБ. АХБОРОТ ТИЗИМЛАРИ ВА
РАКАМЛИ КОРХОНАЛАР
$ 6.1. Интеграциялашган ахборот тизимлари — 121
$6.2. Моддий ресурсларни бошкаришнинг интеграциялашган
$ 6.3. Корхоналарни бошкаришнинг интеграциялашган тизими — 127
$ 6.4. Таъминот занжирини бошкариц — 129
$ 6.5. Мижозлар билан муносабатларни бошкариш тизими — 131
Назорат“оивотлаИ, изрек адьвоаниинниенаний 134
Мавзу буйича тест саволлари — 134
УП-БОБ. ЭЛЕКТРОН БИЗНЕС ВА ЭЛЕКТРОН
ТИЖОРАТ
$7.1. Электрон бизнес ва электрон тижорат тушунчалари — 136
$7.2. Бизнес учун электрон тижорат ва мобил тижоратнинг афзал- И
О АИ
$7.3 Электрон тижоратнинг асосий ТУрпаРИ, руна 143
не о АОИ Е РАНИЕ 151
Мавзу буйича тест саволлари — 151
УШ-БОБ. АХБОРОТ ТИЗИМЛАРИ ВА ТИЗИМ СТРАТЕГИЯСИНИ
ШАКЛЛАНТИРИШ
$8.1. Стратегияни шакллантириш жараёнлари — 154
$8.2. Ташкилотдаги ахборот тизимининг стратегик ролига ёнда- 158
еже нЕ Ор ринОе
Назорат саволлари — 163
Мавзу буйича тест саволлари — 164
ос охо ве еоо
окопов оо оо ооо обоев ов вау ово вос ооо восов ооо оо вов ео оо во офо соо вовоя оо ооо ооо»`,`1Х-БОБ. ТАШКИЛОТ СТРАТЕГИЯСИ ВА
АХБОРОТ ТИЗИМЛАРИ
Ахборот тизимларининг ташкилот ракобатбардошлигига
ТЕЪСИРИ ооо аъ вавайввьаьщеоьья
Бизнес стратегияси ва ахборот тизимлари. Истеъмолчилар-
нинг афзалликлари ва ахборот тизими
ель РОВ ИОАОИИ ААРУННИ
Х-БОБ. БИЗНЕС САМАРАДОРЛИГИНИ ОШИРИШДА
АХБОРОТ ТИЗИМЛАРИНИНГ РОЛИ
Бизнес самарадорлигига ахборот тизимларининг таъсири
Интернетнинг ракобат курашига таъсири
Ахборот тизимлари, махсулот сифати ва дизайни
Х1-БОБ. ГЛОБАЛ БИЗНЕС ВА АХБОРОТ ТИЗИМЛАРИ
СТРАТЕГИЯЛАРИ
Глобал бизнес турлари ва уларнинг хусусиятлари
Глобал ахборот тизими архитектурасининг асосий таркибий
РИ т И РРР
с: эль ООО
ХП-БОБ. АХБОРОТ ТИЗИМЛАРИ СТРАТЕГИЯСИНИ
АМАЛГА ОШИРИШ
Янги ахборот тизимларини яратиш сабаблари
Ахборот тизимини яратиш режаси
Ахборот-коммуникация технологияларининг структурасини
белгиловчи: омиппар рес арын ен ранний
Ахборот тизимини ишлаб чикишнинг хаётий даври
Ахборот тизимини ишлаб чикишга мукобил ёндашувлар
Ахборот тизимларини жорий этишда ташкилотни кайта
ООО тн ее
Фойдаланилган адабиётлар руйхати`,`из БЕГАЛОВ Б.А., ДАДАБАЕВА РА.
и РАКАМЛИ СТРАТЕГИЯ
/5 ВА АХБОРОТ ТИЗИМЛАРИ`],"pravovedenie-67-4":["",`ПРАВОВЕДЕНИЕ
НАУЧНО-ТЕОРЕТИЧЕСКИЙ ЖУРНАЛ
СОДЕРЖАНИЕ
Comparemus! Памяти профессора Г. Креспи Регицци. Выпуск II
Обращение главного редактора — 377
СТАТЬИ
Дискин Е. И. Отдельные проблемы конституционного регулирования
интернет-платформ в США — 379
Davydov К. V. Trends т the development of Russian administrative law:
A comparative legal ASPeCt — 393
Лоренц 4. В. Реестры недвижимости в Германии и России: публичное
доверие к данным или добросовестное приобретение имущества — 413
Molodyko К. Yu., Veselsky \\. $., Annenkova К.А. Accreditation of senior
investors and consumers through financial leracy {е$Нпд — 445
Останина Е. А. Ответственность за вред, причиненный малолетними:
сравнительно-правовое исследование — 462
Петрова Д. С. Санкции и их влияние на договорные обязательства
в сравнительно-правовой перспективе — 489
© Санкт-Петербургский
государственный
университет, 2023`],"pravovedenie-67-1":["",`ПРАВОВЕДЕНИЕ
НАУЧНО-ТЕОРЕТИЧЕСКИЙ ЖУРНАЛ .
СОДЕРЖАНИЕ
Смешанные юрисдикции. Часть |
GUGSE SOROS” NGC колики кина ии а аа кие 3
СТАТЬИ
Puder М. С. The Western crescent rises — a verticality dimension т Louisiana’s mixed
| SPACE nis cnscneresnxrnn titty etasieiedss- vied sie iecete needs arr ian eerie anh 5
Lupol M. Trusts 16 ПХ JUPISCIGHONS каско vies concurs cans чи р deuauanitccanaaty 21
Chitov A. The traditional Scottish criminal law model from the Far-Eastern perspective — 56
Корнилина П. В. Доктрина заблуждения в праве Луизианы и Квебека — 74
Петрова Д. С. Отпадение цели договора ввиду изменения обстоятельств:
ONbIT «смешанных юрисдикций»
© Санкт-Петербургский
государственный
университет, 2023`],"pravovedenie-66-3":["",`ПРАВОВЕДЕНИЕ
НАУЧНО-ТЕОРЕТИЧЕСКИЙ ЖУРНАЛ
СОДЕРЖАНИЕ
Guest Editors’ пое — 245
СТАТЬИ
Shin Y.-H. Recent trend and issues т amending family law т Korea — 247
МЕнг С. Характеристики института общей собственности
в Республике.Корея „ии тара ааа 264
Kim J. Chonse, а real property lease transaction unique to South Когеа — 276
Kim S.-W. The path forward for the housing lease system of reunified Korea — 290
Kim $. Will and the legal reserve of inheritance in Korean law — 301
Ли Чж. Сравнительно-правовой анализ института внедоговорной
ответственноети в двух Кореях — 315
Зарубенко С.А. Ипотека морских судов по праву Республики Корея — 328
РЕЦЕНЗИИ
Шестакова К. Д., Сечин Д. С. На рубежах позитивистского взгляда
на международное право — 347
“RERAG
cae ap
© Санкт-Петербургский
государств енный`],"pravovedenie-66-2":["",`ПРАВОВЕДЕНИЕ
НАУЧНО-ТЕОРЕТИЧЕСКИЙ ЖУРНАЛ
СОДЕРЖАНИЕ
Обращение главного редактора ии сиски канатов вЕ О ани бо 125
СТАТЬИ
Жужжалов М. Б. Две функции регистрационной системы и их следствия — 127
Корнилина П. В. Некоторые аспекты сравнительно-правового анализа
доктрины заблуждения при заключении договора — 145
Кузнецова А. Н., Тенберга И. Купля-продажа и запрет неопределенности
(гарар) в исламской традиции — 162
Правящий П.А. Обеспечительная передача титула
в форме договора репоь: anayavssaceosamrrennas reed CoE TER <p eResays 193
Чэнь Шусю. Защита добросовестного приобретателя
недвижимости в КНР — 219
© Санкт-Петербургский
государственный
университет, 2022`],"monitoring-pravoprimeneniya":[`‘ №, САНКТ-ПЕТЕРБУРГСКИЙ
ГОСУДАРСТВЕННЫЙ
Ус УНИВЕРСИТЕТ
МОНИТОРИНГ
ПРАВОПРИМЕНЕНИЯ
ТРУДЫ ЭКСПЕРТОВ СПОГУ`,`САНКТ-ПЕТЕРБУРГСКИЙ ГОСУДАРСТВЕННЫЙ УНИВЕРСИТЕТ
МОНИТОРИНГ
ПРАВОПРИМЕНЕНИЯ
ТРУДЫ ЭКСПЕРТОВ СПбГУ
Под научной редакцией С. А. Белова, Н. М. Кропачева
ИЗДАТЕЛЬСТВО САНКТ-ПЕТЕРБУРГСКОГО УНИВЕРСИТЕТА`,`Содержание
СПисох СОЖВВЩЕНИЯЙ сузить тети 6
Введение: правоприменительная практика как предмет экспертного
анализа — 11
Трудовое и социальное право
Гребенщиков А. В., Ногайлиева Ф. К., Филиппова М. В. Отказ в выдаче
патента и аннулирование патента на работу иностранным
гражданам — 19
Кузьменко А. В., Старцев Н. Н. Регулирование труда дистанционных
работников: особенности правоприменительной практики — 34
Сыченко Е. В., Антюхина Э. Ю. Применение норм международного
трудового права в судебной практике — 60
Кузьменко А. В., Филиппова М. В. «Ковидные» выплаты медицинским
работникам: анализ судебной практики — 76
Рассказова Н. Ю. Закон о материнском (семейном) капитале в практике
Конституциеоннего Суда РФ. аллеи дльнипььа зари ды оаавивьвь 102
Рассказова Н. Ю. Закон о материнском (семейном) капитале в практике
Верховного Суда РФ и судов субъектов РФ — 114
Административное право и процесс
Курындин П.А. Применение обязательных требований в сфере
обеспечения транспортной безопасности — 132
Васильева А. Ф., Гриценко Е. В. Споры, возникающие в связи
с осуществлением государственного надзора за обеспечением
муниципальными субъектами безопасности дорожного движения — 144
Курындин П.А. Применение законодательства о противодействии
коррупции в части понятия «конфликт интересов» — 169
Гражданское право и процесс
Александрова М.А. Проблемы применения положений законодательства
о принудительном прекращении права собственности на объекты
культурного наследия — 183
Тарзян М. К., Максимов С. Н., Паниди Е. А., Алиев Т.А., Засядь-Волк В. В.,
Шепелева А. В., Позднякова Н. А., Заболотская Т.А. Осуществление
геодезической и картографической деятельности — 199`,`Кратенко М. В. Натуральная форма страхового возмещения
по договору ОСАГО — 219
Андреева Е. М. Принудительное прекращение права собственности
на объект незавершенного строительства посредством его
продажи с публичных торгов — 235
Кашкарова И. Н. Фальсификация доказательств — 258
Кашкарова И. Н. Применение положений процессуальных кодексов
об участии в судебном заседании в режиме веб-конференции — 292
Жмулина Д. А. Аренда легковых автомобилей: проблемы правового
регулирования и правоприменения — 315
Петров Д. А. Применение законодательства о лизинге
транспортных средств — 328
Затонова Д. Ю. Практика применения норм об астренте
(судебной меустойКе) — 342
Цифровые технологии
Городов О. А., Ковалевская Ю. И., Петров А. В. Особенности судебной
практики по спорам с участием владельцев онлайн-площадок
Архипов В. В. Использование цифровых технологий в образовании:
проблемы правоприменительной практики — 377
Архипов В. В. Персональные данные: проблемы правоприменительной
практики в контексте цифровой трансформации общества — 389
Материалы по отдельным категориям
Белов С.А., Ревазов М.А. Ответственное обращение с животными — 414
Белов С. А., Ревазов М. А. Установление дополнительных требований
к содержанию домашних животных, в том числе к их выгулу — 434
Векленко В. В., Щепельков В. Ф. Практика применения уголовного закона
Нохрина М.Л Получатель алиментов по Семейному кодексу РФ — 469
Луковская Д. И., Малышева Н. И., Карамышев О. М., Куликова М. С.
Подходы и тенденции в толковании и применении принципа
справедливости в актах Конституционного Суда РФ
Трофимов А. А. Предоставление налоговых льгот в Санкт-Петербурге — 504`,`Труды молодых ученых
Есмонский А. А. Очередность удовлетворения требований
контролирующих должника и аффилированных с ними лиц
в делах о несостоятельности (банкротстве)
Демидова А. С. Внеконкурсное оспаривание сделок`],"transnational-relations":[`САНКТ-ПЕТЕРБУРГСКИЙ ГОСУДАРСТВЕННЫЙ УНИВЕРСИТЕТ
Л.Н.Галенская
ПРАВОВОЕ РЕГУЛИРОВАНИЕ
ТРАНСНАЦИОНАЛЬНЫХ
ОТНОШЕНИЙ
ИЗДАТЕЛЬСТВО САНКТ-ПЕТЕРБУРГСКОГО УНИВЕРСИТЕТА`,`Оглавление
Глава 1.
Глава 2.
Глава 3.
Глава 4.
Система правового регулирования международных
отношений
Понятие международных отношений
Правовое регулирование международных отношений
Исторический аспект правового регулирования
международных отношений
© ооо ооо ооо о ооо ооо ооо ооо оо ооо оо сос ооо офовосововоо
Принципы транснационального права
Категория принципов как правовых регуляторов
международных отношений
Специальные принципы правового регулирования
транснациональных отношений
Субъекты транснационального права
Государство как субъект транснационального права
Правовое положение юридического лица
Правовое положение физических лиц
Правовое положение международных организаций
Транснациональные корпорации (ТНК)
Властные несуверенные образования
Еврорегионы
фовоео в
фор оо ооо ооо ооо ооо соо оо овоовов
Форос о ооо оо о ооо ооо оооввоооосово
ооо вор о о ооо оборо ооо ооо обо оо об оо ооо о ооо обо оо ооо ово сво оововье
Источники транснационального права
Международные договоры
ОбЫЧай ооо ера нора оон
Акты международных организаций
и конференций
Фосооесовое`,`Глава 5,
Принуждение в транснациональном праве — 255
Понятие ПРИНУЖДЕНИЯ ‚зле ьаььз ао овиваирививаварбыдибививвевнвввввна 255
Принуждение в транснациональном
публичном праве — 261
Принуждение в транснациональном
Основания освобождения от применения
принудительных мер — 302
ПОСЛОСЛОВИЕ, „ыыы рота оС абалрперввввеввевв 313`,`УЗЛЕ, САНКТ-ПЕТЕРБУРГСКИЙ
ГОСУДАРСТВЕННЫЙ
УНИВЕРСИТЕТ
Л. Н. Галенская
ПРАВОВОЕ
РЕГУЛИРОВАНИЕ
ТРАНСНАЦИОНАЛЬНЫХ
ОТНОШЕНИИ о Род,
НИ В
5 зи Фрпорации (
о у О ео пер`],"private-international-law":[`В.П. Звеков
ждународное
частное право
р ем е;`,`В. П. Звеков
Международное
частное право
Курс лекций
Издательская г руппа НОРМА — ИНФРА М`,`Содержание
ВаОДОНЫЙ голое нии цао бонисаы хшШ
Раздел [
Общая часть
Глава 1. Международное частное право: |
предмет и метод правового регулирования,
понятие, система — 1
$ 1. Возрождение частного права в России
и международное частное право — 1
$ 2. Предмет международного частного права .5
$ 3. Состав норм международного частного права
и метод правового регулирования
3.1. Коллизионное право — 18
3.2. Материальное право — 24
3.3. Метод правового регулирования 28
$ 4. Вопросы международного гражданского процесса — 31
$ 5. Система международного частного права — 32
$ 6. Страницы истории. Становление и развитие
российской доктрины международного |
‘частного права — 34
Рекомендуемая литералтуура к главе Т — 37
Глава 2. Источники международного
частного Права ливан 40
$ 1. Общая характеристика источников
международного частного права — 40
$ 2. Конституция Российской Федерации
и международное частное право — 43
$ 3. Международные договоры
® Российской Федерации — 46
$ 4. Международный договор и некоторые вопросы
унификации международного частного права — 64
$5. Международный договор как инструмент
унификации международного частного права
стран Содружества Независимых Государств — 67
$6. Международные организации |
и унификация международного частного права — 70`,`\\71 Содержание
Глава 8 . Источинки международного частного права
(продолжение) — 74
81 Федеральные законы и иные нормативные
правовые акты Российской Федерации —
источники международного частного права оли ьвниоинььииь, 74
#2 Гражданский кодекс Российской Федерации
И Ропросы кодификации законодательства
© международном частном праве — 80
& & Модель Гражданского кодекса для стран
Содружества Независимых Государств
и международное частное право — 85
$ 4. Сближение и унификация законодательства
стран Содружества Независимых Государств вн еоиняватьее 88
$ 5. Законодательство зарубежных стран |
о международном частном м иыадвавидьивиьовоьвваштьеве зьдунчо 91
$6. Обычаи дик зави 92\`
$ 7. Судебные решения и нормотворческая деятельность тен 97
Рекомендуемая литература к главам 2 и 3 — 102
Глава 4. Коллизионная норма, ее строение
и особенности применения.
Виды коллизионных норм ети 104
$ 1. Понятие коллизионной нормы
$ 2. Коллизионная норма и коллизионное право о афнирньь 105
$3. Строение коллизионной нормы — 106
$4. Формулы прикрепления | иен 107
$ 5. Регулятивная функция коллизионных норм др 116
$6. Простые и сложные коллизионные нормы — 119
$ 7. Сочетания коллизионных норм — 120
$ 8. Системные образования
(объединения, ассоциации) коллизионных норм — 121
$ 9. “Гибкие” коллизионные нормы — 123
$10, Нормы внутреннего законодательства,
отсылающие к правилам международных
договоров О ЧИ ИИ 125
Рекомендуемая литература к к главе 4 — 126
Глава 5. Взаимность в международном частном праве.
Применение коллизионных норм — 127
$ 1. Предварительные замечания — 127
1: ВаВиМеОИТЬ поиска Пьер 128
$3. Квалификация юридических понятий
коллизионной нормы — 193`,`Содержание УП
$ 4. Обратная отсылка и отсылка
к закону третьей страны — 138
$ 5. Императивные нормы — 143
$ 6. Оговорка о публичном порядке — 150
$ Т. Установление содержания иностранного права — 158
Рекомендуемая литература к главе 5 — 162
Раздел П
Особенная часть
Глава 6. Гражданско-правовое положение
физических лиц ды веранды 163
$ 1. Российские граждане, находящиеся за: \\- рубежом вн 163
$ 2. Въезд иностранных граждан и лиц
без гражданства на территорию
Российской Федерации, их передвижение
‚ По этой территории и выезд за рубеж — 170
$ 3. Иностранные граждане и лица без гражданства \`
в Российской Федерации. Национальный. режим — 177
5$ 4. Беженцы и вынужденные переселенцы — 190
5$ 5. Правовое положение лиц, которым предоставлено
политическое убежище .. риа ео 193
$ 6. Личный закон физического Лица — 196
Рекомендуемая литература к главе 6 — 203
Глава 7. Правовое положение юридических лиц — 204
$ 1. Деятельность российских юридических лиц
за рубежом ОЕ УИТНИ 204
5$ 2. Иностранные юридические лица
в Российской Федерации. Национальный режим — 207
5 3. Личный закон юридического лица — 214
Рекомендуемая литература к главе 7 — 221
Глава 8. Режим наибольшего благоприятствования
Рекомендуемая литература к главе 8 — 226
Глава 9. Участие государства в частноправовых
отношениях, осложненных иностранным
элементом вилок ранив ди оенминнный 227
$ 1. Международно- -правовые основы
иммунитета государства — 227`,`Содержание не
отпомения, осложненные
Г ь Че: чсправовые я о 230
поесерамиым элементом, и иммунитет государства
преп игч И ча 4 лиуература к главе И копнотенитни" 236
ааа 1. ВеЩИые ПРАВА ооо >
} Колинаяонные вопросы вещных РИ ооо 18
В Собственность Российской Федерации, ,
находящаяся за рубежом — 243
:& Запмта культурных ценностей
н права СОбСТВЕННОСТИ На НИХ — 247
Рркомендуемая литература К главе 10
Гчава 11. Иностранные инвестиции — 252
81 Закояодательство и международные договоры
Российской Федерации об иностранных
ИНВЕСТИЦИЯХ — 252
82 Свободные экономические ЗОНЫ — 267
Рекомендуемая литература к главе 11 — 271
Глава 12. Внешиеэкономическая деятельность
и вопросы международного частного права — 272
$1. Общие вопросы правового регулирования
внешнеэковомической деятельности — 212
$2, Понятие внешнеэкономической сделки — 276
$3 О порядке подписания внешнеторговых сделок — 279
$4. Форма внешнеэкономических сделок — 282
$5. Коллизионные вопросы обязательств.
по внешнеэкономическим сделкам.
Автономия воли сторон — 285
66, Модель Гражданского кодекса для стран
Содружества Независимых Государств
и коллизионные вопросы договорных
ббаотовьй ТВ клнььсдонова оо Иной она ада 296
67. Конвенция ООН о договорах международной |
купли-продажи товаров 1980 г — 299
68, |ех шегсабома.
Негосударственное регулирование — 303
Рекомендуемая литература к главе 12
Глава 13, Международные перевозки паеаниров,
багазил и ГОУЗОВ илильнинынаинаинньно И Аноннинны 308
71. Гражданский кодекс Российской Федерации
и транспортные уставы и кодексы — 308`,`Содержание Хх
$ 2. Международные автомобильные перевозки — 309
$ 3 Международные железнодорожные перевозки — 313
$ 4. Международные морские перевозки — 316
$ 5. Международные воздушные перевозки — 321
5.1. Международные договоры
Российской Федерации — 321
5.2. Воздушный кодекс Российской Федерации
и вопросы международных воздушных
перевозок ‚мерин ЕО УИМЕЧИ 325
Рекомендуемая литература к главе 113 — 328
Глава 14. Международные расчеты Л
и кредитные отношения — 329
$ 1. Правовые основы платежно-расчетных
отношений в международном торговом
ООВОЙТРО иеоемииодииоееиванрнох еек нае 329
$ 2. Формы международных расчетов — 332
$ 3. Банковская гарантия — 335
$5. К вопросу о “международном частном
ВАЛНТНОМ. ПРОВО” донинооциираон оон до ииен 342
$6. Валютные ценности и валютные операции — 344
$ 7. Денежные обязательства и защита
_ от валютных рисков. “Валютная привязка” — 347
$ 8. Некоторые вопросы использования
| иностранной валюты на территории |
Российской Федерации — 349
$ 9. Государственные внешние заимствования
Российской Федерации и государственные
кредиты, предоставляемые |
Российской Федерацией — 352
$ 10. Вопросы погашения внешней
задолженности ССВ ли 354
Рекомендуемая литералтура к главе 14 — 357
Глава 15. Обязательства вследствие |
причинения вреда — 358
$ 1. Коллизионные вопросы обязательств
вследствие причинения вреда
в зарубееном нравом нед наф ани ифеши лия 358
$ 2. Коллизионные вопросы обязательств
вследствие причинения вреда
в законодательстве Российской Федерации — 364`,`х Содержание
ыы м
$ %А Вопросы обязательств вследствие
пичимения вреда в международных договорах
Российской Федерации и некоторых других
международных договорах — 368
Рекужечдуемая литература К главе 15 — 375
Гжаза 18 Интеллектуальная собственность — 376
У \\, Общие ПОЛОЖЕНИЯ — 376
#3 Заководательство и международные договоры
Российской Федерации 0б авторском праве |
® ОМЕЛОМЫХ ПРАВАХ «ллемыиионилиио николь анивовониванииньоввннивиенинани 379
$ % Законодательство и международные договоры
Российской Федерации об охране
промьшиленной собственности — 384
Рекомендуемая. литература к главе 16 — 391
Глава 17. Право наследования — 393
$1. Коллизионные вопросы наследования : ‚393
$2. Выморочное имущество .394
Рекомендуемая литература к главе 17. 395
Глава 18. Семейные отношения — 396
$1. Семейный кодекс Российской Федерации
06 отвошениях, осложненных
иностранным элементом — 396
$ 2. Международно-правовое регулирование —
вопросов семейных отношений — 407
Рекомендуемая литература к главе 18 ре .409
Глава 19. Трудовые отношения — 10
$1. Международное частное трудовое право
как подотрасль международного
частного права — 410
$2. Коллизионные вопросы трудовых отношений — 413
$3. Трудовая деятельность иностранных
граждан и лиц без гражданства
в Российской Федерации.
Национальный режим — 416
$4. Внешняя трудовая миграция аниення 418
$5. Международные правовые документы
о трудящихся-мигрантах — 422
Рекомендуемая литература к главе 19 — 428`,`Содержание х
Раздел Ш
Международный гражданский процесс.
Международный коммерческий арбитраж
Глава 20. Вопросы международного
гражданского процесса — 429
$1. Общие положения : ен лено зцаниииииининняиаьы 429
$ 2. Процессуальное положение иностранных
граждан и иностранных организаций — 435
$ 3. Международная подсудность — 440
& 4, Судебные поручения ле, инь ыышьивилиноиокнидзинано йо азныве 447
$ 5. Исполнение решений иностранных СУДОВ — 458
$ 6. Нотариальные действия — 460
61. Легализация ьекнионниьиньнийонодьнвейаунинививииезивоанидооноовоьоьини дения 462
Глава 21. Международный коммерческий арбитраж — 467
Рекомендуемая литература к главам 20 и 21 — 484
Приложение
Конвенция о правовой помощи и правовых
отношениях по гражданским, семейным
и уголовным делам — 487
Соглашение о порядке разрешения споров,
связанных с осуществлением хозяйственной
деятельности анионы нано 516
Конвенция о признании и приведении. в исполнение
иностранных арбитражных решений
Европейская конвенция о внешнеторговом арбитраже — 529
Конвенция, отменяющая требование легализации
иностранных официальных документов — 540
Гражданский кодекс Российской Федерации.
Часть первая. Извлечение — 546
Основы гражданского законодательства Союза ССР
и республик от 31 мая 1991 года. Извлечение — 048
Гражданский кодекс. Часть третья. Модель. Извлечение — 554`,`ХИ Содержание
Семейный кодексе Российской Федерации, Извлечение — 566
( государственном регулировании внешнеторговой
деятельности. Федеральный закон от 13 октября 1995 г — 572
Гражданский процессуальный кодекс РСФСР.
ПаАлеЧеКИЕ линии нии ноль пни наиб цы Де дибеаодеч 595
Арбитражный процессуальный кодекс
Российской Федерации. Извлечение — 598
О международном коммерческом арбитраже.
Закон Российской Федерации от 7 июля 1993 г — 602
Обзор практики рассмотрения споров по делам
с участием иностранных лиц, рассмотренных
арбитражными судами после 1 июля 1995 года — 621
Обзор судебно-арбитражной практики разрешения
споров по делам с участием иностранных лиц — 639
Алфавитно-предметный указатель`],"philosophy-of-law":[`А. В. Поляков
КОММУНИКАТИВНАЯ
ФИЛОСОФИЯ ПРАВА
Введение в философскую
антропологию права
‚и морали
Издательство
НОРМА
Ме, СОЯ`,`А. В. Поляков
КОММУНИКАТИВНАЯ
ФИЛОСОФИЯ ПРАВА
Введение в философскую
антропологию права
и морали.
НОРМА`,`Оглавление
Предисловие
Глава 1. Коммуникативная антропология права — 8
1. Коммуникация как общение и способ
существования человечества
2. Персонализм — составная часть коммуникативной |
антропологии взаимного признания — 23
3. Антропология правовой коммуникации — 31
5. Борьба за признание: историческая ретроспектива — 45
6. Признание через господство
(К. Шмитт и национал-социализм) — 52
7. Русский «шмиттианец» Н. В. Устрялов — 65
8. Признание через взаимность — 85
9. Взаимное признание как отношение «между» — 98
10. Принцип взаимного правового признания — 112
11. Взаимное правовое признание и взаимная
правовая ответственность — 119
Глава П. Коммуникативные ценности русской
философии права — 125
1. Основной принцип русской философии права — 125
2. Идея права у В. С. Соловьева — 127
3. Аксиомы интуитивного права Л. И. Петражицкого
ВИДЕО ПОВ неее отр д ореолом 131
4. Взаимное правовое признание в учении
Г. И. Новгородцева леев ваак радар лавр вчера в зачазаааааенья 176
5. Аксиомы правосознания И. А. Ильина — 190
6. Золотое правило морали и права — 228`,`(главление 355
Глава Ш. Универсальные правовые ценности:
1, Мораль и право в ценностном измерении — 234
2. Диалектика признания и непризнания — 239
3. Несостоятельность сильной (абсолютистской)
версии аксиологического релятивизма — 250
4. Принцип взаимного правового признания _
и ИНКЛЮЗИВНЫЙ ПОЗИТИВИЗМ — 268
5. Почему следует соблюдать право?
Еще раз о позиции Ганса Кельзена — 273
6. Критика А. Фердроссом нормативизма Г. Кельзена — 300
7. Борьба за признание в демократическом правовом
государстве (Ю. Хабермас м. К. Шмитт) — 313
Заключение: от универсальных ценностей -^
к ценностям традиционным — 322
Список литературы — 329`],"morskoe-pravo-2022-4":["aw Journal",`МОРСКОЕ ПРАВО
Выпуск 4 / 2022 (октябрь, ноябрь, декабрь)
О ЖУРНАЛЕ
Журнал «Морское право» основан Ассоциацией морского права RUMLA и является первым
в России двуязычным (русско-английским) изданием научно-образовательной направлен-
ности в области морского права.
Журнал предоставляет своим читателям информацию по наиболее актуальным вопросам
правовой доктрины и правоприменительной практики в области морского права как в Рос-
сийской Федерации, так и за рубежом. Цель журнала - способствовать унификации морского
права во всех его аспектах.
ГЛАВНЫЙ РЕДАКТОР:
К.И. Краснокутский
РЕДАКЦИОННЫЙ СОВЕТ:
Дождев Д.В., профессор, д.ю.н.
Гницевич K.B., к.ю.н.
Ерохова М.А., к.ю.н.
Приходько И.А.., д.ю.н.
Путря K.E., к.ю.н.
Ревякин А.П., к.ю.н.
Синицын C.A., д.Ю.Н.
Фалилеев П.А., к.ю.н.
Фигуров П.К., LL.M.
Журнал «Морское право»
зарегистрирован Федеральной службой
по надзору в сфере связи и массовых
свидетельство о регистрации: № 77-79642.
Адрес редакции: 191124, г. Санкт-Петербург,
https://rumla.org
E-mail: rumla@rumla.org
м ое це
Периодичность: 4 раза в год.
Учредитель и издатель —
«Ассоциация морского права».
e-mail: rumla@rumla.org`,`Содержание
Вступительное слово (К.И, Краснокутский) 5
1. НОВОСТИ 9
Ассамблея Международного морского комитета (Comité Maritime International - СМ),
приуроченная к 125-летию CMI 9
|. ОБЗОР СУДЕБНОЙ ПРАКТИКИ РОССИИ 13
Статистика и общий обзор 13
ill. СТАТЬИ 21
Драгунова Т.В.
Подводные сокровища: некоторые проблемы правового режима затонувшего
имущества в праве России, Англии и США 21
Каримов Б.Р.
Правовая природа договора транспортной экспедиции: зарубежный опыт
и российское осмысление 57
IV. УНИФИКАЦИЯ МОРСКОГО ПРАВА 82
Принципы морского права - Lex Maritima 82
Конвенция Организации Объединенных Наций о международных последствиях
судебной купли-продажи судов 90
База данных судебных решений по международным конвенциям 96
Руководство Международного морского комитета (СМ!) по общей аварии 100
Единообразное толкование правил лишения права на ограничение ответственности
судовладельца по Конвенциям ИМО 104
\\. ОБЗОР НОВИНОК ЛИТЕРАТУРЫ ПО МОРСКОМУ ПРАВУ 122`,`Contents
Preface (K. Krasnokutskiy)
|. NEWS
Comité Maritime International (CMI) Assembly and Conference coinciding
with the CMI's 125" anniversary
Il, REVIEW OF RUSSIAN CASE LAW
Statistics and General Overview
Ill, ARTICLES
Tatiana Dragunova
Underwater treasures: some problems of the legal regime of sunken property
in the law of Russia, England and the USA
Bulat Karimov
The Legal Nature of the Freight Forwarding Contract: Foreign Experience
and Russian Understanding
IV. UNIFICATION OF MARITIME LAW
Restatement of the Lex Maritima // Lex Maritima - principles of maritime law,
globally recognised
United Nations Convention on the International Effects of Judicial Sales of Ships
Database of Judicial Decisions on International Conventions
The CMI Guidelines Relating to General Average
Unified Interpretation on the Test for Breaking the Owner's Right to Limit Liability
under the IMO Liability and Compensation Conventions
V. REVIEW OF NEW PUBLICATIONS ON MARITIME LAW`],"uzbekistan-laws-1992":[`УЗБЕКИСТОН
РЕСПУБЛИКАСИ
КОНУН ВА ФАРМОНЛАР
\` РЕСПУБЛИКА
УЗБЕКИСТАН
ЗАКОНЫ И УКАЗЫ`,`УЗБЕКИСТОН
РЕСПУБЛИКАСИ
КОНУН ВА ФАРМОНЛАР
РЕСПУБЛИКА
УЗБЕКИСТАН
‚ ЗАКОНЫ И УКАЗЫ
ТОШКЕНТ.”УЗБЕКИСТОН”.1992`,`СОДЕРЖАНИЕ
Закон Республики Узбекистан о внешнеэкономической \`деятель-
ности Республики Узбекистан
Закон Республики Узбекистан 0б иностранных инвестициях в
Республике Узбекистан еее еее.
Закон Республики Узбекистан о собственности в Республике
Уи (ег, еее во.
Закон Республики Узбекистан о гражданстве Республики Узбе-
КИСТаН еее рее во
Закон Республики Узбекистан о разгосударствлении и привати-
Закон Республики Узбекистан о предприятиях в Республике
УбСНи (
Закон Республики Узбекистан о банках и банковской деятель-
НОСТИ еее еее.
Закон Республики Узбекистан о налогах с‘предприятий, объе-
динений и организаций
Закон Республики Узбекистан о предпринимательстве в Ре-
спублике Узбекистан
Указ Президента Республики Узбекистан об образовании Ми-
нистерства внешних экономических связей Республики Уз-
ВИН (утесе н ик лака ча
Указ Президента Республики Узбекистан о мерах по стимули-
рованию внешнеэкономической деятельности, привлечению
и защите иностранных инвестиций в Республике Узбеки-
р аа м И оса ПВО О А: т т ЗО
Указ Президента Республики Узбекистан об образовании Госу-.
дарственного Таможенного комитета Республики Узбекистан
Указ Президента Республики Узбекистан о координации бир-
жевой деятельности в Республике Узбекистан
Постановление Кабинета Министров при Президенте Республи-
ки Узбекистан от 12 ноября 1991 г. № 290 "О порядке
создания, деятельности и государственной регистрации в
Республике Узбекистан предприятий с иностранными инве-
стициями, в том числе совместных предприятий, междуна-
родных объединений. и организаций, а также их структур-
ных подразделений”`],"notarius-kundaligi":[`о ю м
ИЯ ИА`,`Узбекистон Нотариал палатаси
НОТАРИУС
КУНДАЛИГИ
(Нотариуслардан хаётий хикоялар)
«Азмир нашр принт» нашриёти`,`Нотариус кундалиги
МУНДАРИЖА
Нотариуслар мадхияси — 3
Дилшод Ашуров
Янги Узбекистон имиджини шакллантиришда янги нотариат-
нинг УРНИ — 4
Жамшид Рахмонов
Нотариат тарихи институтининг шаклланиши — 17
Дилором Охунжонова
Менинг устоЗим, или цао овь офи 25
Шохида Мухаммаджонова
Антика васиятномани укиганмисиз)? — 28
Элнора Азбекова
Кайтар дунЕ „енко Вова ваана ведении ипениват НЕЙ 30
Арухан Аметова
Фарзандидан воз кечолмадИ инь и киви нацьзьвовьнзвосъебобъпивиноноканввьааа акад 32
Сохта “эр”’нинг розилиги билан уйини — сотмокчи
БУЛАИ, пеленки БИК Нова ОЕ ние бив ово тонов 33
Мени таъсирлантирган вокеа — 36
Саодатхон Кузиева
Отам мени ишга олмаган
Зебо Камолова
Идорамизга кашшок булиб келиб, бир зумда бойиб кетган
мехреиз УРИД. «инков арии Ве анна ицьь 43
1 сентябрга байрам совгаси — 45
Нотариус хам баъзан терговчидек гап — 48
Умида Кодирова
Фотимами 6ки Зухра — 51
Уйни бировга хадя килганда шошилмай карор кабул килган
Нотариатнинг "н” харфи — 54
Шахноза Екубова
Икки кушни уртасидаги можарога нукта куйганман — 55
Ойгул Зокирова
Хаётимда юз берган нохаклик туфайли юрист булганман — 57
Наргис Мейлиева
Хар бир мухрингиз савоб учун Урилсин — 59
Шум кампирнинг найранглари — 61`,`Нотариус кундалиги
АЯО УЗИМАА, зеочелельзопоиуькьвииань опа позову вау вваважиня 63
Бармок изищ эн льниьньвазинин аи везь ево вовьвоввввовь зоба вабувоввбвевооповиввоововоноивевоние 65
Шунакаси хам булади — 65
Ёзилмаган васиятнома — 66
Устозимнинг рухи мендан рози булсин — 66
Ёлгоннинг умри кКИСКа — 67
Чарос Раззокова
Мол-мулким куплигини хотиним билмасин — 72
Камолиддин Жалолиддинов
Дуолар олиб келувчи касб — 74
Боламнинг манзилини билиб беринг — 76
Фарзандларим дафн маросимларимда катнашмасин — 77
Дилобар Бозорова
Онанинг рухи фарзандини диёнатга чакирди — 80
Дилоромхон Расулова
Мухрларда колган умрлар — 82
Ёлеони фош булган меросхурлар — 85
Одам булиб келдик, одам булайлик — 87
Керакбулмаётган васиятнома — 91
“Мучалли” метрикалар — 93
Мухаббат Худойбердиева
Рози килинГан кунгИД — 95
Мийрман Сулайманов
Окибатсиз фарзандлар — 97
Хулкар Хамроева
Автомашинани турмуш уртогингиз розилигисиз сота
олмаиеиВ — 99
Наргиза Абдуллаева
Тушакда ётиб хам углини уйлади, у ЭСа — 101
Барно Исломова
Мухими — хаётда уз урнимни топганман — 103
Отабек Исмоилов
Ёлгон кимматга тушиши мумкицн — 105
Фахриддин Сайдуллаев
Она мех ВИ льва сорвав ВАНА КЕ Арн вовне ани 107
Гулсара Эшмуродова
Хаётда нималар булмайди — 108
Кайси касбда ишламанг, аввало инсон булини — 109`,`Нотариус кундалиги
Комила Азимова
Квартирани хадя килмокчи, аслида-ЧИ? — 112
Каримбек Мукимов
Хадя килиб пушаймон булмаслик учун кандай чора
борт леиньньвизьноьивеиььеьвьвавиавьововьивиоа о ув ововибаомовиваеесийа вт 114
Баходир Мингбоев
Турмуш уртогини алдаб, уйни сотмокчи булди — 116
Зухраой Аллаёрова
ОТаИЗИДАН кет ооц венозное она овца нь бей аоввветивция 118
Зарнигор Набираева
Сохта севгисига ишонтириб, уйсиз колдирмокчи эди — 120
Анваржон Ахмедов
Касални яширсанг, иситмаси ошкор килади — 122
Дилдора Кодирова
Алиментдан воз кечишни талаб килган Ота — 125
Дилдор Мусаева
Бирни куриб фикр кил, бирни куриб шукр — 127
Феруза Тургунова
Чегара, кизил паспорт, расмиятчилик — 5 ой кутилган жавоб
бунга бархам бердими? — 130
Кавбмаевулияти. пееьльььь ыы ифьзвьвьатьа Беван вривы нь 131
Углим прокурор булсин деб, оталикдан воз кечган ота — 134
Абдурахим Ортиков
Хусан эмаслигини юзидаги холидан билиб колганман — 137
Музаффар Мирзажонов
Нотариусдан 3-4 та\`КОЕОб — 138
Жура Худойбердиев
Яхшилик дунёнинг устуни — 139
Абдубоситхужа Боисхужаев
Мулкни деб виждонини сотмокчи булганлар хам бор — 141
Илхом Абдуллаев
Мархум акасига хиёнат килган ука — 145
Насиба Жураева
Хакикат эгилади, букилади, лекин синмайди — 147
Матлюба Исмаилова
Хаётда кимгадир кераклигингни хис килиб яшаш бахти — 150
Счастливый случай помог мне стать нотариусом — 151
Наргиза Мирахмедова`,`Нотариус кундалиги
Менинг “узун - киска” ЙУлим — 154
Дилфузахон Абдусаломова
Уйсиз колиши мумкин ЭДИ — 157
Хамида Хотамова
Карийб уттиз йиллик эгасиз уй можароси хал булди — 160
Сохиб Абдурахмонов
Сотилган уйини бошка одамга васиятнома килиб бериб, пул
ишаамокчи БУЛДИ, «ееньниньковивьрьвациоаанаснооацьноннчезьзнениеаиайаъаь А 163
Бекзод Исмаилов
Табиб табибмас, бошидан утган табиб — 166
Зохиджон Казаков
Шартномада йул куйилган хато туфайли дустим уйсиз
КОЛГАН кники бьь ариев наоивааиь оаввев ава ввь ав без ьвовазава ва поза ьвь 168
Уткир Абдиримов
Узбекнинг туйи узбекона булсин — 170
Нодира Сагатова
Ракамлаштиришнинг фойдаси — 173
Феруза Усманова
Гуруч курмаксиз булмас экан — 175
Гузал Рахмонова
Нотариал харакатни видеога кайд этиш зарурияти — 176
Хилола Тургинова
Она ва угил муносабатига дарз кетди — 178
Мафуза Сатторова
Васиятномани имзолатгач, онасини уйига сигдирмади — 180
Сирожиддин Сафаров
Конунни айланиб утиб булмайди — 182
Ойбек Тошбоев
Ишонинг, лекин текшириб куринг — 183
Нодира Тошмуротова
Имзосидан тониб, судда одамларни сарсон килганди — 184
Абдумалик Мирзаев
Адоват эмас, адолат енгар — 186
Гавхар Саъдуллаева
Шунакаси хам булиб туради — 188
Камола Хамидова
Боласини чет элга олиб чикиб сотмокчи булди — 190
Феруза Аширкулова`,`Нотариус кундалиги
Нонни катта тишласанг хам, катта гапирма — 192
Углим карамаса, кизимга колдираман — 194
Барно Авезова
Нотариус булиш орзуим булган — 200
Нотариал харакатлар сир сакланади 6худ рашкчи аёл
УсОУЩАИ пеленок оне валььи окт цы 202
Орзухон Холбоева
Устозимнинг дуоСИ — 204
Умид Абдуллаев
Никох шартномаси хар доим хам мулкий хукукларнинг
кафолатИ, о зовоньоноиоьпвьпиьвььовьвивьовонивоовжьивъи воине иода АННА 206
Гулрух Хотамова
Уз аёлини кучада колдириш “операцияси” амалга ошмай
ПОДДИ. „..аньнскь бобик ЕВ забив лььь бара аа оъпаьвь йа йаььй 209
Ирода Мустафоева
Васиятнома бекор килинди — 212
Зилолахон Латипова
Орзулар руеби — 214
Нодирбек Мадаминов
Манзилимнинг узгаргани бир фукарони Ффирибгарликдан
саклаб.. и, ьеваьивьзьрвоив вице веер ен И фа 216
Зульфие Османова
Истина в словах: “узнаешь своих детей, когда постареешь” — 218
Не делай добра, не получишь И злЛа — 222
Одилжон Темиров
Хизматчилик, хафа булмайсиз — 228
Мирзакарим Тиллабоев
Нотариус- мисоли кози — 231
Аслиддин Фазлиддинов
Нотариус— ишонч занжири хисобланади — 233
Хусан Матсапаев
Касбим — фахрим — 235
Хамро Бобокулов
Нотариуснинг бир иш КУНИ — 237
Феруза Отамуродова
Нотариус — конун билан хамнафас — 239
Бахром Элмуродов`,`Нотариус кундалиги м
Нотариуснинг бир иш КУНИ — 241
Рустам Курбонов
Савоб ишни Хар биримиз, хар куни килайлик — 243
Санжар Тожиддинов
Нотариусни алдаманг — 246
Гузал Хужаева
Уйингизни уз номингизга расмийлаштиришни кечиктирманг..248
Лилия Бегишева
Кто осведомлён — тот вооружёН — 250
Фотимаой Аллаёрова
Утлидан НОРОЗИ ФНаь льнозавод вывьоозво нива 252
Дилобар Хужанова
Эл корига яраш бахти — 256
Лола Алиева
Укасини курсатиб, аканинг уйини сотмокчи булишди — 258
Раъно Муллабоева
Фарзандларга айтар сузим: кайтар дуне — 261
Халима Шодиева
Инсоф — диёнатли булсин, деб ният килгандим — 264
Равшан Асраев
Уй олиб берсангиз, тегаман деган ЭДИ — 266
Нурилло Аббосов
Хотинининг урнига онасини олиб келди — 268
Гулчехра Кулдошева
Тирик фарзандини улган, дейдиганлар хам 0бор — 270
Азизбек Мухиддинов
Меросхурларни яширманг — 272
Рустам Кобилов
Сингил ролини Уйнаган оПа — 274
Мусаффохон Мелибоева
Хаммаси паспортимда ёзилган — 276
Бирумрлик сабок — 277
Жасур Турсунов
Шодликларга сабаб булган касбим — 280
Шохрух Комилов
Кучида колган олди-сотди шартномаси — 282
Ойбек Тожибоев
Карзни ундириб олиш учун тузилган маккорона режа — 284`,`Нотариус кундалиги
Юсуф Сотимов
Меросдан воз кечиш оркага кайтиш кучига эга эмас — 287
Акбаржон Назиров
Банкка куйилган омонат Уз эгасини топдИ — 289
Комилжон Ёрматов
Окибатнинг дукони буш колдими? — 290
Дилфуза Носирова
Ака-укалар мерос туфайли ярашди — 293
Улугбек Абдужалилов
Асоссиз суралван уз. -кньчьньчуснафньнсь орать бо нозненнивязовемоиния 295
Гулчехра Дадабоева
Кизалок отаси билан топишдДИ — 298
Зэмзэгуль Дуйсенова .
Эрининг биринчи турмушидан меросхурларни яширмокчи
ОИ еьнииьскекрикиононееоницидих купона анна 299
Шерзод Жураев
Нотариус булишни чин дилдан истаган эдим — 301
Умиджон Жалилов
Онамдек судья булмокчи эдим — 303`],siyosatshunoslik:[`Мукимжен Киргизовв
СИЕСАТШУНОСЛИК
РОТ!
ПОЛИТОЛОГИЯ`,`УЗБЕКИСТОН РЕСПУБЛИКАСИ ОЛИЙ ТАЪЛИМ, ФАН ВА
ИННОВАЦИЯЛАР ВАЗИРЛИГИ
УЗБЕКИСТОН ЖУРНАЛИСТИКА ВА ОММАВИЙ
КОММУНИКАЦИЯЛАР УНИВЕРСИТЕТИ
МУКИМЖОН КИРЕИЗБОЕВ
СИЕСАТШУНОСЛИК
ОЛИЙ УКУВ ЮРТЛАРИ ТАЛАБАЛАРИ УЧУН
ДАРСЛИК
“ЗНАВО” НАШРИЁТ-МАТБАА
АКЦИЯДОРЛИК КОМПАНИЯСИ
БОШ ТАХРИРИЯТИ`,`МУНДАРИЖА
293 ВОШИ цииыниаплилилиниин АЛИНЫ ВА, 5
ГБУЛИМ. СИЁСАТШУНОСЛИК ФАНИНИНГ
МЕТОДОЛОГИК ЖИХАТЛАРИ
1-мавзу. Сибсатшунослик фан сифатида
2-мавзу. Сиёсий карашларнинг пайдо булиши ва
ривожланиши ‚нива ав ааа аваров ааа ааа 29
П БУЛИМ. СИЁСАТ ИЖТИМОИЙ ХАЁТ ВА ТАДКИКОТ
ОБЪЕКТИ СИФАТИДА
3-мавзу. Сиёсат - ижтимоий ходиса сифатида — 60
4-мавзу. Сиёсий хокимият — 84
Ш БУЛИМ. СИЁСИЙ ТИЗИМ ВА СИЁСИЙ
ИНСТИТУТЛАР
5=мавзу, СИВСИЙ ТИЗИМ лень ев аааьа ава овенеий ыы бадооь 108
6-мавзу. Давлат - асосий сиёсий институт — 146
7-мавзу. Фукаролик жамияти — 178
8-мавзу. Сиёсий партиялар — 196
9-мавзу. Сайловлар лилии ан. В нь ачьнььь 222
ГУ БУЛИМ. СИЁСИЙ ЖАРАЁНЛАР
10-мавзу. Сиёсий элита ва сиёсий етакчилик — 235
11-мавзу. Сибсий жараён ва сиёсий иштирок — 267
12-мавзу. Сиёсий ихтилофлар — 305
13-мавзу. Сиёсий ривожланиш ва сиёсий модернизация — 327`,`У БУЛИМ. СИЁСИЙ КОММУНИКАЦИЯ, СИЁСИЙ
МАДАНИЯТ ВА МАФКУРА
14-мавзу. Сиёсий коммуникация — 349
15-мавзу. Сибсий мафкуралар ва сиёсий маданият — 373
У! БУЛИМ. ЖАХОН СИЁСАТИ
16-мавзу. Халкаро сибсат — 403
УП БУЛИМ. ЯНГИ УЗБЕКИСТОН - ЯНГИ
СИЁСИЙ ТИЗИМ
17-мавзу. Узбекистонда сиёсий ва маъмурий ислохотлар — 431
ЕО оао нра оооноваиия 487
Фойдаланилган адабиётлар — 496`]};var De=["public","borrowable","printdisabled","unclassified","no_ebook"],Sn=n=>typeof n=="string"&&/^\/works\/OL\d+W$/.test(n),Ln=n=>typeof n=="string"&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/.test(n),mn=(n,a)=>Array.isArray(n)?n.filter(t=>typeof t=="string").slice(0,a):[];function $t(n){return!n||!Sn(n.key)?null:{source:"ol",uid:"ol:"+n.key,key:n.key,title:typeof n.title=="string"&&n.title.trim()?n.title.trim():"—",authors:mn(n.author_name,4),year:Number.isInteger(n.first_publish_year)?n.first_publish_year:null,coverId:Number.isInteger(n.cover_i)&&n.cover_i>0?n.cover_i:null,subjects:mn(n.subject,14),languages:mn(n.language,12).filter(a=>/^[a-z]{3}$/.test(a)),editionCount:Number.isInteger(n.edition_count)?n.edition_count:null,pages:Number.isInteger(n.number_of_pages_median)?n.number_of_pages_median:null,access:De.includes(n.ebook_access)?n.ebook_access:"no_ebook",ia:mn(n.ia,3).filter(Ln)}}function Be(n){return typeof n=="string"?n:n&&typeof n=="object"&&typeof n.value=="string"?n.value:""}function Ra(n,a){let t=n&&typeof n=="object"?n:{},e=t.type&&t.type.key==="/type/redirect"&&Sn(t.location);return{key:a,title:typeof t.title=="string"?t.title:"",description:Be(t.description).trim(),subjects:mn(t.subjects,20),covers:Array.isArray(t.covers)?t.covers.filter(i=>Number.isInteger(i)&&i>0):[],firstPublishDate:typeof t.first_publish_date=="string"?t.first_publish_date:"",redirect:e?t.location:null}}var Re=2e3,_e=1.414,sa=n=>({ru:String(n&&n.ru||""),uz:String(n&&(n.uz||n.ru)||"")}),_a=n=>typeof n=="string"&&/^books\/(?:pdf\/)?[A-Za-z0-9._-]+\.pdf$/.test(n),wt=n=>typeof n=="string"&&(/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(n)||/^books\/(?:covers|pages)\/[a-z0-9-]+(?:\/\d+)?\.(?:jpg|png|webp)$/.test(n)),Ue=n=>typeof n=="string"&&/^books\/pages\/[a-z0-9-]+$/.test(n);function Ke(n){return{source:"local",uid:"local:"+n.id,id:n.id,genre:String(n.genre||""),type:wn.includes(n.type)?n.type:"guide",subjects:mn(n.subjects,20),level:n.level==="mid"?"mid":"beg",year:Number.isInteger(n.year)?n.year:null,languages:mn(n.languages,5),title:sa(n.title),author:sa(n.author),description:sa(n.description),publisher:typeof n.publisher=="string"?n.publisher:"",added:typeof n.added=="string"?n.added:""}}function Ge(n){let a=Number.isInteger(n.pageCount)&&n.pageCount>0?Math.min(n.pageCount,Re):0,t=Array.isArray(n.pageImages)&&n.pageImages.length===a&&n.pageImages.every(wt)?n.pageImages:null;return{format:"pdf",pdf:_a(n.pdf)?n.pdf:null,cover:wt(n.cover)?n.cover:null,pagesDir:Ue(n.pagesDir)?n.pagesDir:null,pageImages:t,pageCount:a,ratios:Array.from({length:a},(e,i)=>{let r=Array.isArray(n.ratios)?Number(n.ratios[i]):NaN;return Number.isFinite(r)&&r>.2&&r<5?r:_e}),fragment:!!n.fragment,chapters:[]}}function Ye(n){let a=Array.isArray(n.chapters)?n.chapters:[];return{format:"text",pdf:{ru:_a(n.pdf&&n.pdf.ru)?n.pdf.ru:null,uz:_a(n.pdf&&n.pdf.uz)?n.pdf.uz:null},cover:null,chapters:a.map(t=>({title:sa(t.title),content:{ru:Array.isArray(t.content&&t.content.ru)?t.content.ru:[],uz:Array.isArray(t.content&&t.content.uz)?t.content.uz:[]}}))}}function Ve(n){return n.format==="pdf"?!!n.pdf||n.pageCount>0&&!!(n.pagesDir||n.pageImages):n.chapters.length>0}function We(n){if(!n||typeof n.id!="string"||!/^[a-z0-9-]+$/.test(n.id))return null;let a=n.format==="pdf"?Ge(n):Ye(n),t={...Ke(n),...a};return Ve(t)?t:null}var Xe=(n=Ba)=>(Array.isArray(n)?n:[]).map(We).filter(Boolean),la=[];function St(n=Ba){return la=Xe(n),la}var K=()=>la,Lt=n=>la.find(a=>a.id===n)||null,Mt=(n=xt)=>n&&typeof n=="object"?n:{};var Qe={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","`":"&#96;"};function o(n){return n==null?"":String(n).replace(/[&<>"'`]/g,a=>Qe[a])}var Je=n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function ua(n,a){let t=String(n??""),e=String(a||"").toLowerCase().split(/\s+/).filter(r=>r.length>1).map(Je);if(!e.length)return o(t);let i=new RegExp("("+e.join("|")+")","gi");return t.split(i).map((r,l)=>l%2?"<mark>"+o(r)+"</mark>":o(r)).join("")}var jt={а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ё:"yo",ж:"j",з:"z",и:"i",й:"y",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"x",ц:"ts",ч:"ch",ш:"sh",щ:"sh",ъ:"",ы:"i",ь:"",э:"e",ю:"yu",я:"ya",ў:"o",қ:"k",ғ:"g",ҳ:"h",і:"i",ә:"a",ө:"o",ү:"u",ң:"n"},Ze=[[/kh/g,"x"],[/zh/g,"j"],[/q/g,"k"],[/w/g,"v"],[/ä/g,"a"],[/ö/g,"o"],[/ü/g,"u"],[/ß/g,"ss"],[/[éèê]/g,"e"]],ni=["iyami","yami","ami","iyax","yax","ogo","ego","omu","emu","iye","iya","iyu","uyu","aya","yaya","iy","yy","oy","ey","ov","ev","om","em","am","im","ix","ax","ie","ye","ya","yu","oe","ee","a","e","i","o","u","y"],Et=4,ca=/[\p{L}\p{N}][\p{L}\p{N}'ʻ’ʼ`]*/gu;function da(n){let a=n.toLowerCase().replace(/['ʻ’ʼ`‘]/g,""),t="";for(let e of a)t+=jt[e]!==void 0?jt[e]:e;for(let[e,i]of Ze)t=t.replace(e,i);return t}function ai(n){if(n.length<Et+1||/^\d+$/.test(n))return n;for(let a of ni)if(n.endsWith(a)&&n.length-a.length>=Et)return n.slice(0,-a.length);return n}var Mn=n=>ai(da(n)),ma=n=>String(n||"").match(ca)||[];function Ua(n,a,t){if(Math.abs(n.length-a.length)>t)return t+1;let e=Array.from({length:a.length+1},(i,r)=>r);for(let i=1;i<=n.length;i++){let r=[i],l=i;for(let d=1;d<=a.length;d++){let x=n[i-1]===a[d-1]?0:1;r[d]=Math.min(e[d]+1,r[d-1]+1,e[d-1]+x),r[d]<l&&(l=r[d])}if(l>t)return t+1;e=r}return e[a.length]}var ti=[10,6,4,3,2,1],Tt=5,At={all:[0,1,2,3,4,5],title:[0],author:[1],subject:[2]},Rn={exact:1,prefix:.85,truncated:.8,typo1:.6,typo2:.4},ei=8;function ii(){let n=[],a=new Map,t=[],e=new Map,i=new Map,r=new Map;function l(f,$,v,g){if(!f)return;let b=a.get(f);b||a.set(f,b=[]);let w=b[b.length-1];w&&w[0]===$&&w[1]===v&&w[2]===g||b.push([$,v,g])}function d(f,$,v,g=0){for(let b of ma(f)){if(b.length<2)continue;let w=Mn(b);l(w,$,v,g),e.has(w)||e.set(w,b.toLowerCase())}}function x(f,$){return f.format==="pdf"?Array.isArray($[f.id])?$[f.id].map(String):[]:f.chapters.map(v=>[v.title.ru,v.title.uz].concat(v.content.ru,v.content.uz).filter(g=>typeof g=="string").join(`
`))}function L(f,$={},v=()=>""){n=f,a=new Map,e=new Map,r=new Map,f.forEach((g,b)=>{d(`${g.title.ru} ${g.title.uz}`,b,0),d(`${g.author.ru} ${g.author.uz}`,b,1),d(v(g),b,2),d(g.publisher||"",b,3),d(`${g.description.ru} ${g.description.uz}`,b,4);let w=x(g,$);r.set(g.id,w),w.forEach((I,P)=>d(I,b,Tt,P+1))}),t=Array.from(a.keys()),i=new Map(t.map(g=>[g,a.get(g).length]))}function q(f){let $=new Map;a.has(f)&&$.set(f,Rn.exact);let v=f.length>=8?2:f.length>=4?1:0;for(let g of t)if(!$.has(g)){if(f.length>=3&&g.startsWith(f))$.set(g,Rn.prefix);else if(g.length>=4&&f.startsWith(g)&&f.length-g.length<=2)$.set(g,Rn.truncated);else if(v&&Math.abs(g.length-f.length)<=v&&g[0]===f[0]){let b=Ua(f,g,v),w=Math.abs(g.length-f.length)<=1&&g.slice(0,2)===f.slice(0,2);b<=v&&(b===1||w)&&$.set(g,b===1?Rn.typo1:Rn.typo2)}}return $}function E(f){let $=new Set;return ma(f).map(Mn).filter(v=>v.length>=2&&!$.has(v)&&$.add(v))}function an(f,$,v){let g=new Map;for(let[b,w]of q(f)){let I=!1;for(let[P,O,R]of a.get(b)){if(!$.has(O))continue;I=!0;let X=g.get(P);X||g.set(P,X={best:0,pages:new Set,fields:new Set}),X.best=Math.max(X.best,ti[O]*w),X.fields.add(O),O===Tt&&X.pages.add(R)}I&&v.add(b)}return g}function tn(f,$){for(let[v,g]of f){let b=$.get(v);if(!b){f.delete(v);continue}g.best+=b.best,b.fields.forEach(I=>g.fields.add(I));let w=new Set([...g.pages].filter(I=>b.pages.has(I)));g.pages=w.size?w:new Set([...g.pages,...b.pages])}}function Fa(f,{field:$="all"}={}){let v=E(f),g=new Set(At[$]||At.all),b=new Set;if(!v.length)return{results:new Map,matched:b,terms:v};let w=null;for(let O of v){let R=an(O,g,b);w?tn(w,R):w=R}let I=new Map,P=da(f.trim());for(let[O,R]of w){let X=n[O],Ie=da(`${X.title.ru} ${X.title.uz}`).includes(P)?ei:0;I.set(X.id,{score:R.best+Ie+Math.min(1,R.pages.size*.2),pages:[...R.pages].sort((Pe,Ce)=>Pe-Ce),fields:R.fields})}return{results:I,matched:b,terms:v}}function ia(f,$){let v=String(f??"");if(!$||!$.size)return o(v);let g="",b=0;for(let w of v.matchAll(ca))g+=o(v.slice(b,w.index)),g+=$.has(Mn(w[0]))?`<mark>${o(w[0])}</mark>`:o(w[0]),b=w.index+w[0].length;return g+o(v.slice(b))}function ra(f,$,v,g=170){let b=String((r.get(f)||[])[$-1]||"").replace(/\s*\n\s*/g," · ");if(!b)return"";let w=-1;for(let O of b.matchAll(ca))if(v.has(Mn(O[0]))){w=O.index;break}if(w===-1)return ia(b.slice(0,g),v);let I=Math.max(0,w-50),P=b.slice(I,I+g);return I>0&&(P="…"+P.replace(/^\S*\s/,"")),I+g<b.length&&(P=P.replace(/\s\S*$/,"")+"…"),ia(P,v)}function k(f){let $=!1,v=ma(f).map(g=>{let b=Mn(g);if(a.has(b)||b.length<3)return g;let w=null,I=1/0;for(let P of t){if(Math.abs(P.length-b.length)>2)continue;let O=Ua(b,P,2);if(O>2)continue;let R=O*1e3-i.get(P);R<I&&(I=R,w=P)}return w?($=!0,e.get(w)||g):g});return $?v.join(" "):null}return{build:L,search:Fa,markup:ia,snippet:ra,suggest:k}}var N=ii();var Ka=new Map;function ha(n){return Ka.set(n.uid,n),n.uid}var It=n=>Ka.get(n);function Pt(n){for(let a of Ka.values())if(a.ia&&a.ia.includes(n))return a;return null}var ri=new Set(["offline","timeout","network","rateLimited","server","notFound","http","parse","badKey","aborted","unknown"]),C=class extends Error{constructor(a,t=0){let e=ri.has(a)?a:"unknown";super(`Open Library: ${e}${t?` (HTTP ${t})`:""}`),this.name="ApiError",this.code=e,this.status=t}},jn=()=>new C("aborted"),rn=n=>!!n&&(n.code==="aborted"||n.name==="AbortError");function Ct(n){return n===404?new C("notFound",n):n===429?new C("rateLimited",n):n>=500?new C("server",n):new C("http",n)}var _n="spbu-ol:v1:";var yn=new Map;function Ga(n,a){yn.delete(n),yn.set(n,a),yn.size>150&&yn.delete(yn.keys().next().value)}function Ot(n,a=Date.now()){if(yn.has(n)){let t=yn.get(n);return Ga(n,t),t}try{let t=sessionStorage.getItem(_n+n);if(t){let e=JSON.parse(t);if(e&&a-e.t<18e5)return Ga(n,e.v),e.v;sessionStorage.removeItem(_n+n)}}catch{}}function oi(){try{for(let n=sessionStorage.length-1;n>=0;n--){let a=sessionStorage.key(n);a&&a.startsWith(_n)&&sessionStorage.removeItem(a)}}catch{}}function Ht(n,a){Ga(n,a);let t=JSON.stringify({t:Date.now(),v:a});try{sessionStorage.setItem(_n+n,t)}catch{try{oi(),sessionStorage.setItem(_n+n,t)}catch{}}}function Ft(n){let a=[],t=0,e=null;function i(){if(e||!a.length)return;let l=Math.max(0,t+n-Date.now());e=setTimeout(()=>{e=null;let d=a.shift();d&&(t=Date.now(),d.release()),i()},l)}function r(l){return new Promise((d,x)=>{if(l.aborted){x(jn());return}let L={},q=()=>{let E=a.indexOf(L);E!==-1&&a.splice(E,1),x(jn())};L.release=()=>{l.removeEventListener("abort",q),d()},l.addEventListener("abort",q,{once:!0}),a.push(L),i()})}return{acquire:r,size:()=>a.length}}var si=1e4,li=Ft(1e3);async function ui(n,a){if(await li.acquire(a),navigator.onLine===!1)throw new C("offline");let t=new AbortController,e=!1,i=setTimeout(()=>{e=!0,t.abort()},si),r=()=>t.abort();a.addEventListener("abort",r,{once:!0});let l=()=>e?new C("timeout"):a.aborted?jn():null;try{let d=await fetch(n,{signal:t.signal,headers:{Accept:"application/json"},credentials:"omit",mode:"cors"});if(!d.ok)throw Ct(d.status);try{return await d.json()}catch{throw l()||new C("parse")}}catch(d){throw d instanceof C?d:l()||new C(navigator.onLine===!1?"offline":"network")}finally{clearTimeout(i),a.removeEventListener("abort",r)}}var En=new Map;function ci(n){let a=new AbortController,t={controller:a,users:0,promise:null};return t.promise=ui(n,a.signal).finally(()=>{En.get(n)===t&&En.delete(n)}),t.promise.catch(()=>{}),En.set(n,t),t}function Nt(n,a){let t=En.get(n)||ci(n);return t.users+=1,new Promise((e,i)=>{let r=!1,l=(x,L)=>{r||(r=!0,a&&a.removeEventListener("abort",d),x(L))};function d(){r||(t.users-=1,t.users<=0&&(En.get(n)===t&&En.delete(n),t.controller.abort()),l(i,jn()))}if(a){if(a.aborted){d();return}a.addEventListener("abort",d,{once:!0})}t.promise.then(x=>l(e,x),x=>l(i,x))})}function Un(n){return String(n||"").replace(/[+\-&|!(){}[\]^"~*?:\\/]/g," ").replace(/\s+/g," ").trim().slice(0,150)}var Ya=n=>'"'+Un(n)+'"';function Dt(n){let a=[],t=Un(n.q);t&&a.push(t),Un(n.title)&&a.push("title:"+Ya(n.title)),Un(n.author)&&a.push("author:"+Ya(n.author)),[].concat(n.subject||[]).filter(r=>Un(r)).forEach(r=>a.push("subject:"+Ya(r))),/^[a-z]{3}$/.test(n.language||"")&&a.push("language:"+n.language),n.fullOnly&&a.push("ebook_access:public");let e=Number.isInteger(n.yearFrom)?n.yearFrom:null,i=Number.isInteger(n.yearTo)?n.yearTo:null;return(e!==null||i!==null)&&a.push(`first_publish_year:[${e??"*"} TO ${i??"*"}]`),a.join(" ")}var Kn="https://openlibrary.org",di="https://covers.openlibrary.org/b/id/",Va="https://archive.org",mi=new Set(["new","old","title"]),hi=["key","title","author_name","first_publish_year","cover_i","subject","language","edition_count","ebook_access","ia","number_of_pages_median"].join(",");async function Wa(n,a,t){let e=Ot(n);if(e!==void 0)return e;let i=t(await Nt(n,a));return Ht(n,i),i}async function Tn(n={},{signal:a}={}){let t=Dt(n),e=Na(n.page,1,500,1),i=Na(n.limit,1,100,20);if(!t)return{numFound:0,page:e,limit:i,docs:[]};let r=new URL("/search.json",Kn);return r.searchParams.set("q",t),r.searchParams.set("fields",hi),r.searchParams.set("limit",String(i)),r.searchParams.set("page",String(e)),mi.has(n.sort)&&r.searchParams.set("sort",n.sort),/^[a-z]{2}$/.test(n.uiLang||"")&&r.searchParams.set("lang",n.uiLang),Wa(r.toString(),a||new AbortController().signal,l=>{if(!l||!Array.isArray(l.docs))throw new C("parse");let d=Number(l.numFound??l.num_found??0);return{numFound:Number.isFinite(d)?d:0,page:e,limit:i,docs:l.docs.map($t).filter(Boolean)}})}async function Bt(n,{signal:a}={}){if(!Sn(n))throw new C("badKey");let t=a||new AbortController().signal,e=await Wa(`${Kn}${n}.json`,t,i=>Ra(i,n));return e.redirect&&e.redirect!==n?{...await Wa(`${Kn}${e.redirect}.json`,t,r=>Ra(r,e.redirect)),key:n}:e}function Rt(n,a="M"){let t=["S","M","L"].includes(a)?a:"M";return Number.isInteger(n)&&n>0?`${di}${n}-${t}.jpg`:null}function An(n){if(!Ln(n))return null;let a=encodeURIComponent(n);return{embed:`${Va}/embed/${a}`,pdf:`${Va}/download/${a}/${a}.pdf`,details:`${Va}/details/${a}`}}var fa=n=>Sn(n)?Kn+n:Kn;var z=(n,a="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${a}>${n}</svg>`,h={search:z('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),chart:z('<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-7"/><path d="M15 7h5v5"/>'),code:z('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>'),scale:z('<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>'),book:z('<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>'),flask:z('<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>'),globe:z('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),brain:z('<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h0a3 3 0 0 1-3-3"/>'),palette:z('<path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A4.6 4.6 0 0 0 21 9.8C21 6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>'),heart:z('<path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>'),cpu:z('<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/>'),grid:z('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),home:z('<path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),phone:z('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>'),pin:z('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),mail:z('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),clock:z('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),layers:z('<path d="M12 2l10 6-10 6L2 8z"/><path d="M2 16l10 6 10-6"/>'),calendar:z('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>'),download:z('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>'),external:z('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),arrow:z('<path d="M5 12h14M13 6l6 6-6 6"/>'),arrowL:z('<path d="M19 12H5M11 6l-6 6 6 6"/>'),chevL:z('<path d="M15 18l-6-6 6-6"/>'),chevR:z('<path d="M9 18l6-6-6-6"/>'),close:z('<path d="M18 6L6 18M6 6l12 12"/>'),filter:z('<path d="M4 6h16M7 12h10M10 18h4"/>'),check:z('<path d="M5 12l5 5L20 7"/>'),lock:z('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),info:z('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),alert:z('<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'),wifiOff:z('<path d="M2 2l20 20M8.5 16.4a5 5 0 0 1 7 0M5 12.9a10 10 0 0 1 5.2-2.7M19 12.9a10 10 0 0 0-2.2-1.6M1.4 9a15 15 0 0 1 4.3-2.6M22.6 9A15 15 0 0 0 11 5M12 20h.01"/>'),refresh:z('<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>'),list:z('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),medal:z('<circle cx="12" cy="15" r="6"/><path d="M8.5 10L6 2h4l2 5 2-5h4l-2.5 8"/>'),target:z('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),diploma:z('<path d="M22 10L12 5 2 10l10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>'),city:z('<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6M9 11h.01M15 11h.01"/>'),swipe:z('<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>'),minus:z('<path d="M5 12h14"/>'),plus:z('<path d="M12 5v14M5 12h14"/>'),expand:z('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),camera:z('<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>')};var fi=["all","title","author","subject"],pi=["","new","old","title"],Xa=["","local","ol"],D=Object.freeze({genre:"",sub:"",q:"",field:"all",lang:"",from:null,to:null,full:Q.defaultFullOnly,sort:"",src:"",type:""});function pa(n,a=new Date().getFullYear()){let t=Number.parseInt(n,10);return Number.isInteger(t)&&t>=Q.minYear&&t<=a+1?t:null}var gi=(n,a)=>n==null?a:!(n===!1||n==="0"||n==="false");function hn(n={}){let a=M.find(e=>e.id===n.genre),t={genre:a?a.id:"",sub:a&&a.subs.includes(n.sub)?n.sub:"",q:String(n.q||"").replace(/\s+/g," ").trim().slice(0,120),field:fi.includes(n.field)?n.field:"all",lang:$n.some(e=>e.code===n.lang)?n.lang:"",from:pa(n.from),to:pa(n.to),full:gi(n.full,D.full),sort:pi.includes(n.sort)?n.sort:"",src:Xa.includes(n.src)?n.src:"",type:wn.includes(n.type)?n.type:""};return t.from&&t.to&&t.from>t.to&&([t.from,t.to]=[t.to,t.from]),t.src==="ol"&&(t.type=""),t}var Gn=n=>JSON.stringify(n),V=n=>n.q.length>=Q.minQueryLength?n.q:"",Z=n=>n.src!=="local"&&!n.type,_t=n=>n.src!=="ol";function B(n={}){let a=hn({...D,...n}),t=new URLSearchParams;a.q&&t.set("q",a.q),a.field!=="all"&&t.set("field",a.field),a.sub&&t.set("sub",a.sub),a.src&&t.set("src",a.src),a.type&&t.set("type",a.type),a.lang&&t.set("lang",a.lang),a.from&&t.set("from",String(a.from)),a.to&&t.set("to",String(a.to)),a.full!==D.full&&t.set("full",a.full?"1":"0"),a.sort&&t.set("sort",a.sort);let e=t.toString();return(a.genre?`#/genre/${a.genre}`:"#/books")+(e?"?"+e:"")}function Ut(n,a){return hn({genre:n[0]==="genre"?n[1]:"",q:a.get("q"),field:a.get("field"),sub:a.get("sub"),lang:a.get("lang"),from:a.get("from"),to:a.get("to"),sort:a.get("sort"),src:a.get("src"),type:a.get("type"),full:a.has("full")?a.get("full"):void 0})}function In(n,a=1,t=Q.pageSize){let e=M.find(d=>d.id===n.genre),i=e?[n.sub||e.subject]:[],r={page:a,limit:t,language:n.lang,fullOnly:n.full,yearFrom:n.from,yearTo:n.to,sort:n.sort,subject:i},l=V(n);return l&&(n.field==="title"?r.title=l:n.field==="author"?r.author=l:n.field==="subject"?r.subject=i.concat(l):r.q=l),r}var Kt="eb-progress",T={all(){let n=A.get(Kt,{});return n&&typeof n=="object"?n:{}},get(n){return this.all()[n]||null},save(n,a,t){let e=this.all(),i=e[n]||{max:-1,last:0};e[n]={max:Math.max(i.max,a),last:a,total:t,at:Date.now()},A.set(Kt,e)},percent(n){let a=this.get(n.id);if(!a)return 0;let t=n.format==="pdf"?a.max/Math.max(1,n.pageCount):(a.max+1)/Math.max(1,n.chapters.length);return Math.min(100,Math.max(0,Math.round(t*100)))}};var fn=n=>n.source==="local"&&n.format==="pdf",W=n=>n.source==="local"?j(n.title):n.title,Pn=n=>(n.source==="local"?j(n.author):n.authors.join(", "))||s("meta.noAuthor"),ga=n=>n.ia&&n.ia[0]||null;function nn(n){return n.source==="local"?"local":n.access==="public"&&ga(n)?"full":n.access==="borrowable"||n.access==="printdisabled"?"fragment":"none"}function Gt(n,a){let t=i=>M.findIndex(r=>r.id===i);if(n.source==="local")return t(n.genre);if(a){let i=t(a);if(i!==-1)return i}let e=(n.subjects||[]).map(i=>i.toLowerCase());return M.findIndex(i=>[i.subject].concat(i.subs).some(r=>e.includes(r)))}function vn(n){return n.pdf?typeof n.pdf=="string"?n.pdf:n.pdf[U()]||n.pdf.ru:null}function on(n,a){let t=T.get(n.id),e=n.format==="pdf"?1:0,i=a!==void 0?a:t?t.last:e;return`#/read/local/${encodeURIComponent(n.id)}/${i}`}var Yn=(n,a)=>n.pageImages?n.pageImages[a-1]:n.pagesDir?`${n.pagesDir}/${a}.jpg`:null,Vn=n=>!!(n.pageImages||n.pagesDir),G=(n,a)=>s(n.format==="pdf"?"hit.page":"hit.chapter",{n:a}),ba=(n,a)=>n.format==="pdf"?a:a-1;var Yt={local:{cls:"b-local",icon:"book",key:"badge.local"},full:{cls:"b-full",icon:"check",key:"badge.full"},fragment:{cls:"b-fragment",icon:"lock",key:"badge.fragment"},none:{cls:"b-none",icon:"",key:"badge.none"}};function kn(n){let a=Yt[n]||Yt.none;return`<span class="badge ${a.cls}">${a.icon?h[a.icon]:""}${o(s(a.key))}</span>`}var Ja=n=>fn(n)?`<span class="badge b-full">${h.download}${o(s("badge.pdf",{n:n.pageCount}))}</span>`:`<span class="badge b-full">${h.check}${o(s("badge.full"))}</span>`,Vt=n=>nn(n)==="local"?kn("local")+Ja(n):kn(nn(n)),Qa='target="_blank" rel="noopener noreferrer"';function Wt(n,a,t){let e=o(s("act.pdf"));return a?`<a class="btn btn-outline" href="${o(n)}" ${t}>${h.download}<span>${e}</span></a>`:`<a class="icon-btn sm" href="${o(n)}" ${t} title="${e}" aria-label="${e}">${h.download}</a>`}function yi(n,a,t){let i=T.get(n.id)&&T.percent(n)<100?s("act.continue"):s("act.read"),r=vn(n),l=`<a class="btn btn-red${t}" href="${o(on(n))}">${h.book}<span>${o(i)}</span></a>`;return r&&(l+=Wt(r,a,"download"),a&&fn(n)&&(l+=`<a class="btn btn-soft" href="${o(r)}" target="_blank" rel="noopener">${h.external}<span>${o(s("act.openPdf"))}</span></a>`)),l}function vi(n,a,t){let e=`<a class="btn btn-red${t}" href="#/read/ia/${encodeURIComponent(ga(n))}">${h.book}<span>${o(s("act.readFree"))}</span></a>`,i=An(ga(n));return i?e+Wt(i.pdf,a,Qa):e}function ya(n,{inModal:a=!1}={}){let t=nn(n),e=a?"":" btn-sm";if(t==="local")return yi(n,a,e);if(t==="full")return vi(n,a,e);let i=o(fa(n.key));return t==="fragment"?`<a class="btn btn-outline${e}" href="${i}" ${Qa}><span>${o(s("act.fragment"))}</span>${h.external}</a>`:a?`<a class="btn btn-outline" href="${i}" ${Qa}><span>${o(s("act.ol"))}</span>${h.external}</a>`:`<button type="button" class="btn btn-soft btn-sm" data-action="details">${h.info}<span>${o(s("act.details"))}</span></button>`}var ki=6;function pn(n,{size:a="M",hint:t="",large:e=!1}={}){let i=Gt(n,t),r=M[i],l=i>=0?`cv-g${i%ki}`:"cv-gx",d=r?F(r):"Open Library",x=h[r&&r.icon||"book"]||h.book,L=n.source==="local"?j(n.author):n.authors[0]||"",q=n.source==="ol"?Rt(n.coverId,a):n.cover||null;return`<div class="${["cover",e&&"cover-lg",q&&n.source==="local"&&"cover-real"].filter(Boolean).join(" ")}">
      <div class="cv-ph ${l}" aria-hidden="true">
        <span class="cv-ph-sec">${x}${o(d)}</span>
        <span class="cv-ph-title">${o(W(n))}</span>
        <span class="cv-ph-line"></span>
        <span class="cv-ph-author">${o(L)}</span>
      </div>
      ${q?`<img class="cv-img" src="${o(q)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`:""}
    </div>`}function Xt(){let n=a=>a instanceof HTMLImageElement&&a.classList.contains("cv-img");document.addEventListener("error",a=>{n(a.target)&&a.target.remove()},!0),document.addEventListener("load",a=>{n(a.target)&&a.target.naturalWidth<10&&a.target.remove()},!0)}var Qt=new Map,Jt=new Set;function Cn(n,a){Qt=n||new Map,Jt=a||new Set}var Wn=n=>Qt.get(n)||null,Xn=()=>Jt;var qi=12,zi=10;function xi(n){return String(n).replace(/\r/g,"").replace(/^\s*\[\d+\]:.*$/gm,"").replace(/\[([^\]]+)\]\((?:[^)]+)\)/g,"$1").replace(/\[([^\]]+)\]\[\d+\]/g,"$1").replace(/^[-*_]{3,}\s*$/gm,"").replace(/[*_]{2}([^*_]+)[*_]{2}/g,"$1").trim().split(/\n\s*\n/).map(t=>t.trim()).filter(Boolean).slice(0,qi).map(t=>`<p>${o(t).replace(/\n/g,"<br>")}</p>`).join("")}var Y=(n,a)=>a==null||a===""?"":`<div><small>${o(n)}</small><b title="${o(a)}">${o(a)}</b></div>`;function $i(n){let a=(n.languages||[]).slice(0,3).map(oa).join(", ");return fn(n)?Y(s("md.year"),n.year||s("meta.noYear"))+Y(s("md.langs"),a)+Y(s("md.pages"),n.pageCount)+Y(s("md.type"),s("type."+n.type)):n.source==="local"?Y(s("md.year"),n.year)+Y(s("md.langs"),a)+Y(s("md.chapters"),n.chapters.length)+Y(s("md.level"),s("level."+n.level)):Y(s("md.year"),n.year||s("meta.noYear"))+Y(s("md.langs"),a||"—")+Y(s("md.editions"),n.editionCount)+Y(s("md.pages"),n.pages)}function wi(n,a){return n.source==="local"?`<p>${o(j(n.description))}</p>`:a==="loading"?'<span class="sk sk-line w90"></span><span class="sk sk-line w90 sk-gap"></span><span class="sk sk-line w70 sk-gap"></span>':a&&a.error?`<p>${o(s("md.descErr"))} <button type="button" class="md-toggle" data-md="retry">${o(s("err.retry"))}</button></p>`:(a&&a.description?xi(a.description):"")||`<p class="md-empty">${o(s("md.noDesc"))}</p>`}var Qn=(n,a)=>`<div class="md-section"><h3>${o(n)}</h3>${a}</div>`;function Si(n){let a=Wn(n.uid);if(!a||!a.pages.length)return"";let t=a.pages.slice(0,6).map(e=>{let i=N.snippet(n.id,e,Xn(),150);return`<li><a href="${o(on(n,ba(n,e)))}"><b>${o(G(n,e))}</b><span>${i}</span></a></li>`});return Qn(s("md.hits"),`<ul class="md-hits">${t.join("")}</ul>`)}function Li(n){if(!fn(n)||!Vn(n))return"";let a=Array.from({length:n.pageCount},(t,e)=>{let i=e+1;return`<a href="${o(on(n,i))}" aria-label="${o(G(n,i))}">
        <span class="md-thumb" style="aspect-ratio:1/${n.ratios[e]}"><img src="${o(Yn(n,i))}" alt="" loading="lazy" decoding="async"></span>
        <small>${i}</small></a>`});return Qn(s("md.pagesTitle"),`<div class="md-pages">${a.join("")}</div>`)}function Mi(n,a){let t=M.find(e=>e.id===n.genre);return t&&t.subs.includes(a)?B({genre:t.id,sub:a,src:"local"}):B({q:en(a),field:"subject"})}function ji(n){let a=n.subjects.filter(e=>e&&e.length<60).slice(0,zi);if(!a.length)return"";let t=a.map(e=>n.source==="local"?`<a href="${o(Mi(n,e))}">${o(en(e))}</a>`:`<a href="${o(B({q:e,field:"subject"}))}">${o(e)}</a>`);return Qn(s("md.subjects"),`<div class="md-subjects">${t.join("")}</div>`)}function Ei(n){if(n.source!=="local"||fn(n))return"";let a=n.chapters.map((t,e)=>`<li><a href="#/read/local/${encodeURIComponent(n.id)}/${e}"><i>${e+1}</i>${o(j(t.title))}</a></li>`);return Qn(s("md.toc"),`<ol class="md-toc">${a.join("")}</ol>`)}function Ti(n){let a=nn(n),t=fn(n),e={local:t?h.download:h.book,full:h.check,fragment:h.lock,none:h.info},i=t?s("note.localPdf",{n:n.pageCount}):s("note."+a);return`<div class="note note-${a}">${e[a]}<p>${o(i)}</p></div>`}function Zt(n,{hint:a="",details:t=null}={}){let e=n.source==="ol"?`<p class="md-source">${h.info}<a href="${o(fa(n.key))}" target="_blank" rel="noopener noreferrer">${o(s("md.source"))}</a></p>`:"";return`<div class="md-grid">
      <div class="md-cover">${pn(n,{size:"L",hint:a,large:!0})}</div>
      <div>
        <div class="md-badges">${Vt(n)}</div>
        <h2 class="md-title" id="mdTitle">${o(W(n))}</h2>
        <p class="md-authors">${o(Pn(n))}</p>
        ${n.publisher?`<p class="md-publisher">${h.book}<span>${o(n.publisher)}</span></p>`:""}
        <div class="md-meta">${$i(n)}</div>
        ${Ti(n)}
        <div class="md-actions">${ya(n,{inModal:!0})}</div>
        ${Si(n)}
        ${Qn(s("md.desc"),`<div class="md-desc" id="mdDesc">${wi(n,t)}</div><button type="button" class="md-toggle" data-md="toggle" hidden></button>`)}
        ${Li(n)}
        ${Ei(n)}
        ${ji(n)}
        ${e}
      </div>
    </div>`}var Za=new Set,On={lock(n){Za.add(n),document.body.style.overflow="hidden"},unlock(n){Za.delete(n),Za.size||(document.body.style.overflow="")}};var Ai=230,S={el:null,content:null,book:null,hint:"",lastFocus:null,controller:null,details:null};function va(){let n=S.book;if(!n)return;S.content.innerHTML=Zt(n,{hint:S.hint,details:S.details});let a=y("#mdDesc",S.content),t=y('[data-md="toggle"]',S.content);a&&t&&a.scrollHeight>Ai&&(a.classList.add("clamped"),t.hidden=!1,t.textContent=s("md.more"))}async function ne(){let n=S.book;if(!n||n.source!=="ol")return;S.controller&&S.controller.abort();let a=new AbortController;S.controller=a,S.details="loading",va();try{let t=await Bt(n.key,{signal:a.signal});if(S.book!==n)return;S.details=t}catch(t){if(rn(t)||S.book!==n)return;S.details={error:t}}va()}function Ii(n){if(n.key==="Escape"){n.preventDefault(),Jn();return}if(n.key!=="Tab")return;let a=Array.from(S.el.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(i=>i.offsetParent!==null);if(!a.length)return;let t=a[0],e=a[a.length-1];n.shiftKey&&document.activeElement===t?(n.preventDefault(),e.focus()):!n.shiftKey&&document.activeElement===e&&(n.preventDefault(),t.focus())}function ka(n,{hint:a=""}={}){let t=It(n);t&&(S.book=t,S.hint=a,S.details=null,S.lastFocus=document.activeElement,S.el.hidden=!1,On.lock("modal"),va(),y(".modal-card",S.el).scrollTop=0,y("#mdClose").focus(),t.source==="ol"&&ne())}function Jn({restoreFocus:n=!0}={}){!S.el||S.el.hidden||(S.controller&&S.controller.abort(),S.el.hidden=!0,S.book=null,On.unlock("modal"),n&&S.lastFocus&&document.contains(S.lastFocus)&&S.lastFocus.focus())}var nt=()=>!!S.el&&!S.el.hidden;function Pi(n){if(n.target===S.el){Jn();return}let a=n.target.closest("[data-md]");if(a&&(a.dataset.md==="retry"&&ne(),a.dataset.md==="toggle")){let t=y("#mdDesc").classList.toggle("clamped");a.textContent=s(t?"md.more":"md.less")}}function Ci(n){let a=n.target.closest('[data-action="details"]'),t=a&&a.closest("[data-uid]");if(!t)return;n.preventDefault();let e=t.closest("[data-hint]");ka(t.dataset.uid,{hint:e?e.dataset.hint:""})}function ae(){S.el=y("#bookModal"),S.content=y("#mdContent"),y("#mdClose").addEventListener("click",()=>Jn()),S.el.addEventListener("click",Pi),S.el.addEventListener("keydown",Ii),document.addEventListener("click",Ci),dn(()=>{nt()&&va()})}function gn(n){let a=n&&n.querySelector(".hs-track");if(!a||a.dataset.hsReady)return;a.dataset.hsReady="1";let t=n.querySelector('[data-hs="prev"]'),e=n.querySelector('[data-hs="next"]'),i=()=>{let q=a.scrollWidth-a.clientWidth,E=a.scrollLeft<=2,an=a.scrollLeft>=q-2;n.classList.toggle("can-left",q>2&&!E),n.classList.toggle("can-right",q>2&&!an),t&&(t.disabled=E),e&&(e.disabled=an||q<=2)};a.addEventListener("scroll",i,{passive:!0}),"ResizeObserver"in window&&new ResizeObserver(i).observe(a),window.addEventListener("load",i),i();let r=null,l=()=>{a.style.scrollSnapType="none",clearTimeout(r),r=setTimeout(()=>{a.style.scrollSnapType=""},220)};a.addEventListener("wheel",q=>{if(q.ctrlKey||Math.abs(q.deltaX)>=Math.abs(q.deltaY))return;let E=a.scrollWidth-a.clientWidth;if(E<=2)return;let an=q.deltaY>0;if(an&&a.scrollLeft>=E-1||!an&&a.scrollLeft<=1)return;q.preventDefault(),l();let tn=q.deltaMode===1?q.deltaY*40:q.deltaY;a.scrollLeft+=tn*1.15},{passive:!1});let d=null;a.addEventListener("pointerdown",q=>{q.pointerType!=="mouse"||q.button!==0||(d={x:q.clientX,left:a.scrollLeft,moved:!1,id:q.pointerId})}),a.addEventListener("pointermove",q=>{if(!d)return;let E=q.clientX-d.x;if(!d.moved&&Math.abs(E)>6){d.moved=!0;try{a.setPointerCapture(d.id)}catch{}a.classList.add("dragging"),a.style.scrollSnapType="none"}d.moved&&(a.scrollLeft=d.left-E)});let x=()=>{if(!d)return;let q=d.moved;d=null,a.classList.remove("dragging"),a.style.scrollSnapType="",q&&(a.dataset.justDragged="1",setTimeout(()=>{delete a.dataset.justDragged},60))};a.addEventListener("pointerup",x),a.addEventListener("pointercancel",x),a.addEventListener("click",q=>{a.dataset.justDragged&&(q.preventDefault(),q.stopPropagation())},!0),a.addEventListener("dragstart",q=>q.preventDefault());let L=q=>a.scrollBy({left:q*Math.max(240,a.clientWidth*.8),behavior:"smooth"});t&&t.addEventListener("click",()=>L(-1)),e&&e.addEventListener("click",()=>L(1))}var qa=null;function za(n=document){let a=H(".reveal:not(.in)",n),t=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(!("IntersectionObserver"in window)||t){a.forEach(e=>e.classList.add("in"));return}qa||(qa=new IntersectionObserver(e=>{e.forEach(i=>{i.isIntersecting&&(i.target.classList.add("in"),qa.unobserve(i.target))})},{threshold:.1,rootMargin:"0px 0px -40px 0px"})),a.forEach(e=>qa.observe(e))}function xa(n,a){let t=null,e=[];function i(...r){e=r,clearTimeout(t),t=setTimeout(()=>{t=null,n(...e)},a)}return i.cancel=()=>{clearTimeout(t),t=null},i}var Hn=Q.minQueryLength;function Oi(n,a,t,e,i){let r=i&&i.context.get(n.uid),l=[Pn(n),n.year,r&&r.pages.length?G(n,r.pages[0]):""].filter(Boolean).join(" · "),d=n.source==="local"&&i?N.markup(W(n),i.matched):ua(W(n),e);return`<div class="sug" role="option" id="${t}-o${a}" data-uid="${o(n.uid)}" aria-selected="false">
      <span class="sug-cover">${pn(n,{size:"S"})}</span>
      <span class="sug-txt"><b>${d}</b><small>${o(l)}</small></span>
      ${kn(nn(n))}
    </div>`}function $a(n,a){let t=n.querySelector(".sbox-input"),e=n.querySelector(".sbox-pop"),i=[],r=-1,l=null,d=null,x=()=>t.value.replace(/\s+/g," ").trim(),L=()=>document.activeElement===t;function q(){e.innerHTML&&(e.hidden=!1,t.setAttribute("aria-expanded","true"))}function E(){e.hidden=!0,t.setAttribute("aria-expanded","false"),t.removeAttribute("aria-activedescendant"),r=-1}function an(k){let f=e.querySelectorAll(".sug");f.forEach(($,v)=>$.setAttribute("aria-selected",String(v===k))),r=k,k>=0&&f[k]?(t.setAttribute("aria-activedescendant",f[k].id),f[k].scrollIntoView({block:"nearest"})):t.removeAttribute("aria-activedescendant")}function tn(k,f="info"){i=[],e.innerHTML=`<div class="sug-hint" role="status">${h[f]||h.info}<span>${o(k)}</span></div>`,L()&&q()}function Fa(k,f,$,v=null){if($===x()){if(d=$,!k.length){let g=v&&v.suggestion;tn(g?`${s("search.none")} ${s("search.didYouMean")} «${g}»`:s("search.none"),"search");return}i=k.map(ha),e.innerHTML=k.map((g,b)=>Oi(g,b,e.id,$,v)).join("")+`<button type="button" class="sug-all" data-sug="all"><span>${o(s("search.all"))}: ${o(J(f))}</span>${h.arrow}</button>`,r=-1,L()&&q()}}let ra=xa(()=>{let k=x(),f=k.length>=Hn?k:"";f!==l&&(l=f,a.onQuery(f))},Q.debounceMs);return t.addEventListener("input",()=>{let k=x();k?k.length<Hn&&tn(s("search.min",{n:Hn}),"info"):(E(),i=[],d=null),ra()}),t.addEventListener("keydown",k=>{if(k.key==="ArrowDown"||k.key==="ArrowUp"){if(!i.length)return;k.preventDefault(),q();let f=k.key==="ArrowDown"?1:-1;an((r+f+i.length)%i.length)}else if(k.key==="Escape"&&!e.hidden)k.preventDefault(),E();else if(k.key==="Enter"&&r>=0&&!e.hidden){k.preventDefault();let f=i[r];E(),ka(f)}}),n.addEventListener("submit",k=>{k.preventDefault(),ra.cancel();let f=x();if(f&&f.length<Hn){tn(s("search.min",{n:Hn}),"info"),t.focus();return}E(),l=f,a.onSubmit(f)}),e.addEventListener("mousedown",k=>k.preventDefault()),e.addEventListener("click",k=>{let f=k.target.closest(".sug");f?(E(),ka(f.dataset.uid)):k.target.closest('[data-sug="all"]')&&(E(),l=x(),a.onSubmit(x()))}),n.addEventListener("focusout",()=>{setTimeout(()=>{n.contains(document.activeElement)||E()},0)}),t.addEventListener("focus",()=>{d&&d===x()&&i.length&&q()}),{input:t,showResults:Fa,showHint:tn,showError:k=>tn(k,"alert"),hide:E,setLoading:k=>n.classList.toggle("loading",!!k),setValue(k){L()||(t.value=k),l=k.length>=Hn?k:""},isFocused:L}}var Hi=Object.freeze({books:[],context:new Map,matched:new Set,suggestion:null});function Fi(n,a){return!(a.genre&&n.genre!==a.genre||a.sub&&!n.subjects.includes(a.sub)||a.type&&n.type!==a.type||a.lang&&!n.languages.includes(a.lang)||a.from&&(!n.year||n.year<a.from)||a.to&&(!n.year||n.year>a.to))}function Ni(n,a,t,e,i){let r=l=>t.results.get(l.id).score;a.sort==="title"?n.sort((l,d)=>e(l).localeCompare(e(d),i)):a.sort==="new"?n.sort((l,d)=>(d.year||0)-(l.year||0)):a.sort==="old"?n.sort((l,d)=>(l.year||9999)-(d.year||9999)):t?n.sort((l,d)=>r(d)-r(l)):n.sort((l,d)=>(d.format==="pdf")-(l.format==="pdf"))}function wa(n,a,t,{titleOf:e=r=>r.title.ru,locale:i="ru"}={}){if(!_t(n))return Hi;let r=V(n),l=r?t.search(r,{field:n.field}):null,d=a.filter(L=>Fi(L,n)&&(!l||l.results.has(L.id)));Ni(d,n,l,e,i);let x=new Map;return l&&d.forEach(L=>x.set(L.uid,{pages:l.results.get(L.id).pages})),{books:d,context:x,matched:l?l.matched:new Set,suggestion:r&&!d.length?t.suggest(r):null}}var p={},m={state:{...D},visible:!1,box:null,controller:null,shelvesController:null,shelfObserver:null,shelfData:{},mode:null,results:at()};function at(n={}){return{local:[],ctx:null,docs:[],numFound:0,page:0,loading:!1,error:null,loadingMore:!1,moreError:null,olUsed:!0,...n}}var Sa=n=>wa(n,K(),N,{titleOf:a=>j(a.title),locale:U()});var Di=6,te=null;function tt(n){return[n.lang,n.field!=="all",n.from,n.to,n.full!==D.full,n.sort,n.sub,n.src,n.type].filter(Boolean).length}function Bi(){let n=U();if(te===n)return;te=n,p.fLang.innerHTML=`<option value="">${o(s("f.langAll"))}</option>`+$n.map(t=>`<option value="${o(t.code)}">${o(t[n]||t.ru)}</option>`).join(""),p.fSrc.innerHTML=Xa.map(t=>`<option value="${t}">${o(s("src."+(t||"all")))}</option>`).join("");let a=wn.filter(t=>K().some(e=>e.type===t));p.fType.innerHTML=`<option value="">${o(s("type.all"))}</option>`+a.map(t=>`<option value="${t}">${o(s("type."+t))}</option>`).join("")}function La(){let n=m.state;Bi(),p.fLang.value=n.lang,p.fField.value=n.field,p.fSort.value=n.sort,p.fSrc.value=n.src,p.fType.value=n.type,p.fType.disabled=n.src==="ol",p.fFull.checked=n.full,p.fFull.disabled=!Z(n),p.fFull.closest(".switch").classList.toggle("is-disabled",!Z(n)),document.activeElement!==p.fFrom&&(p.fFrom.value=n.from||""),document.activeElement!==p.fTo&&(p.fTo.value=n.to||""),[p.fFrom,p.fTo].forEach(t=>t.setAttribute("aria-invalid","false")),p.fFrom.max=p.fTo.max=String(new Date().getFullYear()+1);let a=tt(n);p.fReset.hidden=a===0,p.filtersCount.hidden=a===0,p.filtersCount.textContent=String(a),m.box.setValue(n.q)}function Ri(n){if(!n){p.catTitle.textContent=s("cat.title"),p.catDesc.textContent=s("cat.desc"),p.catCrumb.textContent=s("cat.crumb");return}let a=o(F(n));p.catTitle.innerHTML=`<span class="gico">${h[n.icon]||h.book}</span><span>${a}</span>`,p.catDesc.textContent=Bn(`genre.${n.id}.desc`)?s(`genre.${n.id}.desc`):n.subs.map(en).join(", "),p.catCrumb.innerHTML=`<a href="#/books">${o(s("cat.crumb"))}</a><span aria-hidden="true">/</span><span>${a}</span>`}function _i(n){let a=(e,i)=>{let r=e?n.genre===e.id:!n.genre,l=B({...n,genre:e?e.id:"",sub:""}),d=e?h[e.icon]||h.book:h.grid,x=K().filter(L=>!e||L.genre===e.id).length;return`<a class="gpill${e?"":" gpill-all"}" href="${o(l)}"${r?' aria-current="page"':""}>
          <span class="gpill-ico ${e?"g"+i%Di:""}">${d}</span><span>${o(e?F(e):s("genres.all"))}</span><span class="gpill-n">${x}</span></a>`};p.genreStrip.innerHTML=a(null,-1)+M.map(a).join("");let t=p.genreStrip.querySelector('[aria-current="page"]');if(t){let e=p.genreStrip;e.scrollLeft=Math.max(0,t.offsetLeft-(e.clientWidth-t.offsetWidth)/2)}}function Ui(n,a){if(p.subsRow.hidden=!a,!a)return;let t=(e,i)=>{let r=e?K().filter(l=>l.genre===a.id&&l.subjects.includes(e)).length:0;return`<button type="button" class="chip" data-sub="${o(e)}" aria-pressed="${n.sub===e}">${o(i)}${r?`<span class="chip-n">${r}</span>`:""}</button>`};p.subsStrip.innerHTML=t("",s("sub.all"))+a.subs.map(e=>t(e,en(e))).join("")}function Ma(){let n=m.state,a=M.find(t=>t.id===n.genre);Ri(a),_i(n),Ui(n,a)}function ee(n,a,t){return n.source==="local"&&Wn(n.uid)?N.markup(a,Xn()):ua(a,t)}function Ki(n){let a=Wn(n.uid);if(!a||!a.pages.length)return"";let t=a.pages[0],e=N.snippet(n.id,t,Xn(),120);return e?`<a class="bcard-hit" href="${o(on(n,ba(n,t)))}"><b>${o(G(n,t))}</b> ${e}</a>`:""}function Gi(n){let a=(n.languages||[]).slice(0,2).map(oa).join(", "),t=n.year?o(n.year):o(s("meta.noYear")),e=n.source==="local"?`<span>${h.layers}${o(s("type."+n.type))}</span>`:"";return`<span>${h.calendar}${t}</span>${a?`<span>${h.globe}${o(a)}</span>`:""}${e}`}function sn(n,{query:a="",hint:t=""}={}){ha(n);let e=nn(n),i=e==="local"?T.percent(n):0,r=W(n);return`<article class="bcard" data-uid="${o(n.uid)}">
      <button type="button" class="bcard-cover" data-action="details" aria-label="${o(s("act.detailsOf"))}: ${o(r)}">
        ${e==="local"?`<span class="bcard-flag">${kn("local")}</span>`:""}
        ${pn(n,{hint:t})}
      </button>
      <div class="bcard-body">
        <h3 class="bcard-title"><button type="button" data-action="details">${ee(n,r,a)}</button></h3>
        <p class="bcard-author">${ee(n,Pn(n),a)}</p>
        <p class="bcard-meta">${Gi(n)}</p>
        <div class="bcard-badges">${e==="local"?Ja(n):kn(e)}</div>
        ${Ki(n)}
        ${i?`<div class="bcard-progress" title="${i}%"><span style="width:${i}%"></span></div>`:""}
        <div class="bcard-actions">${ya(n)}</div>
      </div>
    </article>`}function Fn(n){return`<div class="bcard sk-card" aria-hidden="true"><div class="cover sk"></div>
      <div class="bcard-body"><span class="sk sk-line w90"></span><span class="sk sk-line w50"></span><span class="sk sk-line w40"></span><span class="sk sk-btn"></span></div></div>`.repeat(n)}var Yi=n=>`<button type="button" class="btn ${n.primary?"btn-red":"btn-outline"}" ${n.attrs}>${n.icon?h[n.icon]:""}<span>${o(n.label)}</span></button>`;function Zn({icon:n="search",title:a="",text:t="",list:e=[],actions:i=[],extraHtml:r=""}){return`<div class="state" role="status">
      <div class="state-ico">${h[n]||h.info}</div>
      <h3>${o(a)}</h3>
      ${t?`<p>${o(t)}</p>`:""}
      ${r}
      ${e.length?`<ul>${e.map(l=>`<li>${o(l)}</li>`).join("")}</ul>`:""}
      ${i.length?`<div class="state-actions">${i.map(Yi).join("")}</div>`:""}
    </div>`}function ln(n,a,t=""){let e=n==="error";return`<div class="alert${e?" alert-error":""}" role="${e?"alert":"note"}">
      ${e?h.alert:h.info}<div class="alert-body"><span>${o(a)}</span>${t}</div></div>`}var un=n=>s("err."+(n&&n.code||"unknown"));var Vi=500,Wi=6,Xi=()=>`<button type="button" class="btn btn-outline btn-sm" data-cat="retry">${h.refresh}<span>${o(s("err.retry"))}</span></button>`;function et(n,a,t,e){m.box.showResults(a.slice(0,Wi),t,n,e)}function Qi(n,a){let t=V(n),e=Sa(n);Cn(e.context,e.matched);let i=Z(n);m.mode="grid",m.results=at({local:e.books,ctx:e,loading:i,olUsed:i}),Nn(),a&&((!i||m.results.local.length)&&et(t,e.books,e.books.length,e),i&&m.box.setLoading(!0))}function Ji(n,a,t){let e=m.results;if(a){e.loadingMore=!1,e.moreError=n,Ea();return}e.loading=!1,e.error=n,Nn(),t&&(e.local.length?et(V(m.state),e.local,e.local.length,e.ctx):m.box.showError(un(n)))}async function ja({append:n=!1,fromTyping:a=!1}={}){m.shelvesController&&m.shelvesController.abort(),m.controller&&m.controller.abort();let t=new AbortController;m.controller=t;let e=m.state,i=n?m.results.page+1:1;if(n)m.results.loadingMore=!0,m.results.moreError=null,Ea();else if(Qi(e,a),!Z(e))return;try{let r=await Tn(In(e,i),{signal:t.signal});if(t!==m.controller)return;let l=m.results,d=new Set(l.docs.map(L=>L.key)),x=r.docs.filter(L=>!d.has(L.key));Object.assign(l,{numFound:r.numFound,page:i,loading:!1,loadingMore:!1}),l.docs=n?l.docs.concat(x):x,n?ar(x):Nn(),a&&et(V(e),l.local.concat(l.docs),l.local.length+l.numFound,l.ctx)}catch(r){if(rn(r)||t!==m.controller)return;Ji(r,n,a)}finally{t===m.controller&&m.box.setLoading(!1)}}function Zi(n,a){let t=[];n.full&&a.olUsed&&t.push({label:s("empty.fullOff"),attrs:'data-cat="full-off"',primary:!0,icon:"lock"}),tt(n)&&t.push({label:s("empty.reset"),attrs:'data-cat="reset"',icon:"refresh"});let e=a.ctx&&a.ctx.suggestion,i=e?`<p class="did-you-mean">${o(s("search.didYouMean"))} <button type="button" class="link-btn" data-cat="suggest" data-q="${o(e)}">${o(e)}</button></p>`:"",r=[s("empty.tip1"),s("empty.tipScript"),s("empty.tip2"),s("empty.tip3")];return Zn({icon:"search",title:s("empty.title"),text:s("empty.text"),extraHtml:i,list:r,actions:t})}function nr(n,a,t,e){let i="";if(a.error&&(i+=ln("error",s("err.partial")+" "+un(a.error),Xi())),a.olUsed&&n.full&&a.numFound<Q.pageSize&&!a.error){let d=`<button type="button" class="btn btn-outline btn-sm" data-cat="full-off">${o(s("res.showAll"))}</button>`;i+=ln("info",s("res.fullNote"),d)}let r=a.olUsed?s("res.split",{a:J(a.local.length),b:J(a.numFound)}):s("src.local")+(t&&a.local.length?" · "+s("search.inText"):""),l=a.local.concat(a.docs).map(d=>sn(d,{query:t,hint:n.genre})).join("");return i+`<div class="res-head"><h2>${o(s("res.found",{n:J(e)}))}</h2><small>${o(r)}</small></div><div class="books" id="resultsGrid" data-hint="${o(n.genre)}">${l}</div><div class="more" id="moreBox"></div>`}function Nn(){m.mode="grid";let n=m.state,a=m.results,t=V(n),e=a.local.length+a.numFound;p.catBody.setAttribute("aria-busy",String(a.loading));let i="";n.lang==="uzb"&&a.olUsed&&(i+=ln("info",s("res.uzbNote"))),n.type&&n.src!=="local"&&(i+=ln("info",s("f.typeNote")));let r=a.error&&!a.local.length;if(a.loading){let l=a.local.map(d=>sn(d,{query:t,hint:n.genre})).join("");i+=`<div class="res-head"><h2>${o(s("res.searching"))}</h2></div>`,i+=`<div class="books" data-hint="${o(n.genre)}">${l}${Fn(a.local.length?6:10)}</div>`}else r?i+=Zn({icon:a.error.code==="offline"?"wifiOff":"alert",title:s("err.title"),text:un(a.error),actions:[{label:s("err.retry"),attrs:'data-cat="retry"',primary:!0,icon:"refresh"}]}):e===0?i+=Zi(n,a):i+=nr(n,a,t,e);p.catBody.innerHTML=i,!a.loading&&e>0&&!r&&Ea()}function ar(n){let a=y("#resultsGrid");if(!a){Nn();return}let t=a.children.length,e=V(m.state);a.insertAdjacentHTML("beforeend",n.map(l=>sn(l,{query:e,hint:m.state.genre})).join("")),Ea();let i=a.children[t],r=i&&i.querySelector(".bcard-title button");r&&r.focus({preventScroll:!0})}function Ea(){let n=y("#moreBox");if(!n)return;let a=m.results,t=a.local.length+a.docs.length,e=a.local.length+a.numFound,i=a.docs.length<a.numFound&&a.page<Vi,r=e?Math.round(t/e*100):100,l=`<small>${o(s("res.shown",{a:J(t),b:J(e)}))}</small>
        <div class="more-bar" aria-hidden="true"><span style="width:${r}%"></span></div>`;if(a.moreError){let x=`<button type="button" class="btn btn-outline btn-sm" data-cat="more">${h.refresh}<span>${o(s("err.retry"))}</span></button>`;l+=ln("error",un(a.moreError),x)}else if(i){let x=a.loadingMore?s("res.loadingMore"):s("res.more");l+=`<button type="button" class="btn btn-red" data-cat="more"${a.loadingMore?" disabled":""}>${o(x)}</button>`}n.innerHTML=l;let d=y("#resultsGrid");a.loadingMore?d&&!d.querySelector(".sk-card")&&d.insertAdjacentHTML("beforeend",Fn(4)):d&&d.querySelectorAll(".sk-card").forEach(x=>x.remove())}var tr=6,er=4,ie=n=>`<button type="button" class="hs-btn" data-hs="${n}" aria-label="${n==="prev"?"←":"→"}">${n==="prev"?h.chevL:h.chevR}</button>`;function ir(){let n=K().filter(t=>T.get(t.id)&&T.percent(t)<100).sort((t,e)=>(T.get(e.id).at||0)-(T.get(t.id).at||0)).slice(0,er);if(!n.length)return"";let a=n.map(t=>{let e=T.get(t.id),i=T.percent(t),r=t.format==="pdf"?G(t,e.last||1):j((t.chapters[e.last]||t.chapters[0]).title);return`<a class="cont-item" href="${o(on(t))}">${pn(t)}
          <span class="cont-text"><b>${o(j(t.title))}</b><small>${o(r)} · ${i}%</small>
          <span class="bcard-progress"><span style="width:${i}%"></span></span></span></a>`});return`<section class="shelf"><div class="shelf-head"><div class="shelf-title"><span class="shelf-ico g1">${h.clock}</span><div><h2>${o(s("cont.title"))}</h2></div></div></div>
      <div class="cont-row">${a.join("")}</div></section>`}function rr(n,a,t,e){let i=Sa({...t,genre:n.id,sub:""}).books;if(!e&&!i.length)return"";let r=i.length?s("genres.local",{n:i.length}):"",l=i.map(d=>sn(d,{hint:n.id})).join("");return`<section class="shelf" data-shelf="${o(n.id)}" data-hint="${o(n.id)}">
          <div class="shelf-head">
            <div class="shelf-title"><span class="shelf-ico g${a%tr}">${h[n.icon]||h.book}</span>
              <div><h2>${o(F(n))}</h2><small data-shelf-count>${o(r)}</small></div></div>
            <a class="shelf-link" href="${o(B({...t,genre:n.id,sub:""}))}">${o(s("shelf.seeAll"))}${h.arrow}</a>
          </div>
          <div class="hs">${ie("prev")}<div class="hs-track" data-shelf-track>${l}<span class="ol-slot">${e?Fn(i.length?3:6):""}</span></div>${ie("next")}</div>
        </section>`}function it({fromMemory:n=!1}={}){m.mode="shelves",m.controller&&m.controller.abort(),m.shelvesController&&m.shelvesController.abort(),n||(m.shelfData={}),m.shelvesController=new AbortController,m.shelfObserver&&m.shelfObserver.disconnect(),p.catBody.setAttribute("aria-busy","false"),Cn(new Map,new Set);let a=m.state,t=Z(a),e=ir();a.lang==="uzb"&&t&&(e+=ln("info",s("res.uzbNote"))),a.type&&a.src!=="local"&&(e+=ln("info",s("f.typeNote")));let i=M.map((r,l)=>rr(r,l,a,t)).filter(Boolean);if(e+=i.join(""),!i.length){let r={label:s("empty.reset"),attrs:'data-cat="reset"',icon:"refresh"};e+=Zn({icon:"search",title:s("empty.title"),text:s("shelf.empty"),actions:[r]})}p.catBody.innerHTML=e,p.catBody.querySelectorAll(".hs").forEach(gn),t&&or()}function or(){let n=Array.from(p.catBody.querySelectorAll("[data-shelf]"));if(!("IntersectionObserver"in window)){n.forEach(Ta);return}m.shelfObserver=new IntersectionObserver(a=>{a.forEach(t=>{t.isIntersecting&&(m.shelfObserver.unobserve(t.target),Ta(t.target))})},{rootMargin:"600px 0px"}),n.forEach(a=>m.shelfObserver.observe(a))}async function sr(n,a,t){let e=m.shelvesController.signal;t.innerHTML=Fn(a?3:6);let i={...m.state,genre:n,sub:"",q:""};try{let r=await Tn(In(i,1),{signal:e});return{docs:r.docs,numFound:r.numFound}}catch(r){return rn(r)?null:{error:r}}}async function Ta(n){let a=M.find(d=>d.id===n.dataset.shelf);if(!a)return;let t=n.querySelector(".ol-slot"),e=n.querySelectorAll('.bcard[data-uid^="local:"]').length,i=m.shelvesController.signal,r=m.shelfData[a.id];if(!r||r.error){if(r=await sr(a.id,e,t),!r||i.aborted)return;m.shelfData[a.id]=r}let l=e?[s("genres.local",{n:e})]:[];if(r.error)t.innerHTML=`<div class="shelf-msg"><span>${o(un(r.error))}</span>
          <button type="button" class="btn btn-outline btn-sm" data-cat="retry-shelf">${h.refresh}<span>${o(s("err.retry"))}</span></button></div>`;else if(r.docs.length)l.push(s("shelf.count",{n:J(r.numFound)})),t.innerHTML=r.docs.map(d=>sn(d,{hint:a.id})).join("");else{l.push(s("shelf.count",{n:0}));let d=m.state.full?`<button type="button" class="btn btn-outline btn-sm" data-cat="full-off">${o(s("empty.fullOff"))}</button>`:"";t.innerHTML=e?"":`<div class="shelf-msg"><span>${o(s("shelf.empty"))}</span>${d}</div>`}n.querySelector("[data-shelf-count]").textContent=l.join(" · ")}var lr=["catTitle","catDesc","catCrumb","genreStrip","stripScroller","subsRow","subsStrip","subsScroller","filters","filtersToggle","filtersCount","fLang","fField","fFrom","fTo","fSort","fFull","fReset","fSrc","fType","catBody"],ur="(max-width: 899px)",cr=700,dr=()=>!m.state.genre&&!V(m.state);function re({fromTyping:n=!1}={}){dr()?(n&&m.box.hide(),it()):ja({fromTyping:n})}function bn(n,{fromTyping:a=!1}={}){let t=hn({...m.state,...n});Gn(t)!==Gn(m.state)&&(m.state=t,history.replaceState(null,"",B(t)),La(),Ma(),re({fromTyping:a}))}var oe=()=>bn({field:"all",lang:"",from:null,to:null,full:D.full,sort:"",sub:"",src:"",type:""});function mr(n){let a=n.target.closest("[data-cat]");if(!a)return;let t=a.dataset.cat;if(t==="retry")ja();else if(t==="more")ja({append:!0});else if(t==="full-off")bn({full:!1});else if(t==="reset")oe();else if(t==="suggest")bn({q:a.dataset.q||""});else if(t==="retry-shelf"){let e=a.closest("[data-shelf]");e&&(delete m.shelfData[e.dataset.shelf],Ta(e))}}function hr(){let n=()=>{[p.fFrom,p.fTo].every(e=>{let i=e.value===""||pa(e.value)!==null;return e.setAttribute("aria-invalid",String(!i)),i})&&bn({from:p.fFrom.value,to:p.fTo.value})},a=xa(n,cr);[p.fFrom,p.fTo].forEach(t=>{t.addEventListener("input",a),t.addEventListener("change",()=>{a.cancel(),n()})})}function fr(){let n=(a,t,e=()=>a.value)=>a.addEventListener("change",()=>bn({[t]:e()}));n(p.fLang,"lang"),n(p.fField,"field"),n(p.fSort,"sort"),n(p.fSrc,"src"),n(p.fType,"type"),n(p.fFull,"full",()=>p.fFull.checked),p.fReset.addEventListener("click",oe),hr(),p.filtersToggle.addEventListener("click",()=>{let a=p.filters.classList.toggle("open");p.filtersToggle.setAttribute("aria-expanded",String(a))}),p.subsStrip.addEventListener("click",a=>{let t=a.target.closest("[data-sub]");t&&bn({sub:t.dataset.sub})})}function se(){lr.forEach(n=>{p[n]=y("#"+n)}),m.box=$a(y("#catSearch"),{onQuery:n=>bn({q:n},{fromTyping:!0}),onSubmit:n=>{bn({q:n}),window.matchMedia(ur).matches&&(m.box.input.blur(),p.catBody.scrollIntoView({behavior:"smooth",block:"start"}))}}),fr(),p.catBody.addEventListener("click",mr),gn(p.stripScroller),gn(p.subsScroller),dn(()=>{m.visible&&(La(),Ma(),m.mode==="grid"?Nn():m.mode==="shelves"&&it({fromMemory:!0}))})}function rt(n){let a=m.visible,t=Gn(m.state);m.visible=!0,m.state=n,La(),Ma();let e=Gn(n)!==t;(!a||e||!m.mode)&&re(),(!a||e)&&window.scrollTo(0,0)}function le(){m.visible=!1,m.controller&&m.controller.abort(),m.shelvesController&&m.shelvesController.abort(),m.box&&m.box.hide()}var pr={spb:"Санкт-Петербург, Университетская набережная, 7-9",tas:"Ташкент, улица Шахрисабз, 16"},gr=4e3;function ue(n){H('.tabs [role="tab"]').forEach(t=>t.setAttribute("aria-selected",String(t.dataset.tab===n))),H("[data-panel]").forEach(t=>{t.hidden=t.dataset.panel!==n});let a=encodeURIComponent(pr[n]);y("#mapFrame").src=`https://maps.google.com/maps?q=${a}&z=16&output=embed`,y("#gmapLink").href=`https://www.google.com/maps/search/?api=1&query=${a}`,y("#ymapLink").href=`https://yandex.ru/maps/?text=${a}`}var Aa=null;function Ia(){let n=y("#contacts");n.scrollIntoView({behavior:"smooth",block:"start"}),Aa&&Aa.stop();let a=()=>{let l=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;Math.abs(n.getBoundingClientRect().top-l)>8&&n.scrollIntoView({behavior:"auto",block:"start"})},t="ResizeObserver"in window?new ResizeObserver(a):null,e=["wheel","touchstart","keydown"],i=()=>{t&&t.disconnect(),clearTimeout(r),e.forEach(l=>window.removeEventListener(l,i)),Aa=null},r=setTimeout(i,gr);t&&t.observe(y("#main")),e.forEach(l=>window.addEventListener(l,i,{passive:!0})),"onscrollend"in window&&window.addEventListener("scrollend",a,{once:!0}),Aa={stop:i},n.focus({preventScroll:!0}),n.classList.remove("contacts-flash"),n.offsetWidth,n.classList.add("contacts-flash")}function ce(){H('.tabs [role="tab"]').forEach(n=>n.addEventListener("click",()=>ue(n.dataset.tab))),ue("spb")}var br=6,ot=6,yr=[{y:"1724",k:1},{y:"1869",k:2},{y:"1896",k:3},{ic:"medal",k:4},{y:"2010",k:5},{ic:"code",k:6}],vr=["diploma","flask","target","globe","home","city"],kr=[{genre:"economics",sub:"insurance",src:"local"},{genre:"law",sub:"conflict of laws",src:"local"},{genre:"law",sub:"maritime law",src:"local"},{genre:"programming",sub:"management information systems",src:"local"},{genre:"law",sub:"political science",src:"local"},{genre:"programming",sub:"python"}],de=n=>K().filter(a=>!n||a.genre===n).length;function qr(n,a){let t=Bn(`genre.${n.id}.desc`)?`<p>${o(s(`genre.${n.id}.desc`))}</p>`:"",e=n.subs.map(i=>`<span>${o(en(i))}</span>`).join("");return`<a class="gcard g${a%br}" href="#/genre/${o(n.id)}">
      <span class="gcard-ico">${h[n.icon]||h.book}</span>
      <h3>${o(F(n))}</h3>${t}
      <span class="gcard-subs">${e}</span>
      <span class="gcard-foot"><span>${o(s("genres.local",{n:de(n.id)}))}<small>${o(s("genres.ol"))}</small></span><span class="gcard-go">${h.arrow}</span></span>
    </a>`}function zr(){return`<a class="gcard gcard-all" href="#/books">
      <span class="gcard-ico">${h.grid}</span><h3>${o(s("genres.all"))}</h3><p>${o(s("genres.all.d"))}</p>
      <span class="gcard-foot"><span>${o(s("genres.local",{n:de("")}))}<small>${o(s("genres.ol"))}</small></span><span class="gcard-go">${h.arrow}</span></span></a>`}function xr(){return K().filter(n=>n.format==="pdf").sort((n,a)=>(a.added||"").localeCompare(n.added||"")||(a.year||0)-(n.year||0))}function st(){y("#fameGrid").innerHTML=yr.map(n=>`<article class="card fame-card reveal">
      <div class="fame-year">${n.y?o(n.y):h[n.ic]}</div>
      <h3>${o(s(`fame.${n.k}t`))}</h3><p>${o(s(`fame.${n.k}d`))}</p></article>`).join(""),y("#whyGrid").innerHTML=vr.map((n,a)=>`<article class="card reveal">
      <span class="why-num" aria-hidden="true">0${a+1}</span><div class="why-ico">${h[n]}</div>
      <h3>${o(s(`why.${a+1}t`))}</h3><p>${o(s(`why.${a+1}d`))}</p></article>`).join(""),y("#genreTrack").innerHTML=zr()+M.map(qr).join(""),y("#arrivalsTrack").innerHTML=xr().map(n=>sn(n)).join(""),y("#heroTags").innerHTML=`<span>${o(s("hero.popular"))}</span>`+kr.map(n=>`<a class="tag" href="${o(B(n))}">${o(en(n.sub))}</a>`).join(""),za()}function me(){let n=null,a=$a(y("#heroSearch"),{async onQuery(t){if(n&&n.abort(),!t){a.setLoading(!1);return}n=new AbortController;let e=n,i=hn({...D,q:t}),r=wa(i,K(),N,{titleOf:d=>j(d.title),locale:U()}),l=r.books;if(Cn(r.context,r.matched),l.length&&a.showResults(l.slice(0,ot),l.length,t,r),!!Z(i)){a.setLoading(!0);try{let d=await Tn(In(i,1),{signal:e.signal});a.showResults(l.concat(d.docs).slice(0,ot),l.length+d.numFound,t,r)}catch(d){if(rn(d))return;l.length?a.showResults(l.slice(0,ot),l.length,t,r):a.showError(un(d))}finally{e===n&&a.setLoading(!1)}}},onSubmit(t){n&&n.abort(),location.hash=B({q:t})}})}var he="home";function qn(n){he=n,H("#nav a").forEach(a=>{let t=a.dataset.nav===n;a.classList.toggle("active",t),t?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")})}function na(){y("#nav").classList.remove("open"),y("#burger").setAttribute("aria-expanded","false")}function lt(){let n=(a,t,e,i)=>`<a href="${o(a)}" data-nav="${o(t)}">${h[i]||""}<span>${o(e)}</span></a>`;y("#nav").innerHTML=n("#/","home",s("nav.home"),"home")+n("#/books","books",s("nav.catalog"),"grid")+M.map(a=>n(`#/genre/${a.id}`,a.id,F(a),a.icon)).join("")+`<a href="#/contacts" data-action="contacts" data-nav="contacts">${h.phone}<span>${o(s("nav.contacts"))}</span></a>`,qn(he),y("#footerGenres").innerHTML=M.map(a=>`<li><a href="#/genre/${o(a.id)}">${o(F(a))}</a></li>`).join("")+`<li><a href="#/books">${o(s("genres.all"))}</a></li>`}function ut(n=document){H("[data-icon]",n).forEach(a=>{let t=h[a.dataset.icon];t&&!a.firstElementChild&&a.insertAdjacentHTML("afterbegin",t)})}function ct(){H(".lang button").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.lang===U())))}function $r(){let n=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",n),A.set("eb-theme",n)}function fe({onContacts:n}){document.addEventListener("click",t=>{if(t.target.closest('[data-action="theme"]')){$r();return}if(t.target.closest('[data-action="contacts"]')){t.preventDefault(),na(),n(),qn("contacts");return}let e=t.target.closest("[data-scroll]");if(e){let i=document.getElementById(e.dataset.scroll);i&&i.scrollIntoView({behavior:"smooth"});return}!t.target.closest("#nav")&&!t.target.closest("#burger")&&na()}),H(".lang button").forEach(t=>t.addEventListener("click",()=>zt(t.dataset.lang))),y("#burger").addEventListener("click",()=>{let t=y("#nav").classList.toggle("open");y("#burger").setAttribute("aria-expanded",String(t))}),document.addEventListener("keydown",t=>{t.key==="Escape"&&y("#nav").classList.contains("open")&&(na(),y("#burger").focus())});let a=y("#hdr");window.addEventListener("scroll",()=>a.classList.toggle("scrolled",window.scrollY>10),{passive:!0}),y("#year").textContent=String(new Date().getFullYear())}var aa=[.5,.65,.8,1,1.25,1.5,2],Pa=3,zn={min:15,max:26,fallback:19},u={},c={mode:null,book:null,chapter:0,page:1,iaId:null,returnHash:"#/books",fromApp:!1,lastFocus:null,renderedPdf:null,pageObserver:null,scrollingTo:!1,scrollTimer:null,view:A.get("eb-pdf-view","pages"),zoom:A.get("eb-pdf-zoom",Pa),fit:A.get("eb-pdf-fit",!0),fontSize:A.get("eb-fs",zn.fallback)};["pages","pdf"].includes(c.view)||(c.view="pages");(!Number.isInteger(c.zoom)||c.zoom<0||c.zoom>=aa.length)&&(c.zoom=Pa);typeof c.fit!="boolean"&&(c.fit=!0);(!Number.isInteger(c.fontSize)||c.fontSize<zn.min||c.fontSize>zn.max)&&(c.fontSize=zn.fallback);var xn=(n,a)=>`#/read/local/${encodeURIComponent(n.id)}/${a}`;function Ca(n){c.fontSize=Math.min(zn.max,Math.max(zn.min,n)),A.set("eb-fs",c.fontSize),u.rdContent.style.setProperty("--rfs",c.fontSize+"px")}function wr(n){let a=U(),t=n.content[a]&&n.content[a].length?n.content[a]:n.content.ru,e=!0;return t.map(i=>{if(i&&typeof i=="object"&&typeof i.code=="string")return`<pre><code>${o(i.code)}</code></pre>`;let r=e?' class="first"':"";return e=!1,`<p${r}>${o(i)}</p>`}).join("")}function Sr(n,a){let t=(T.get(n.id)||{max:-1}).max,e=n.chapters.map((i,r)=>{let l=r<=t&&r!==a,d=[r===a?"active":"",l?"done":""].join(" ").trim(),x=r===a?' aria-current="page"':"";return`<a href="${xn(n,r)}" class="${d}"${x}><i>${l?"✓":r+1}</i><span>${o(j(i.title))}</span></a>`});return`<h4>${o(s("rd.toc"))}</h4>`+e.join("")}function Lr(n,a){let t=n.chapters.length,e=a>0?`<a class="btn btn-outline" href="${xn(n,a-1)}">${h.arrowL}<span>${o(s("rd.prev"))}</span></a>`:"<span></span>";if(a<t-1){let i=o(j(n.chapters[a+1].title));e+=`<a class="btn btn-red" href="${xn(n,a+1)}"><span>${o(s("rd.next"))}: ${i}</span>${h.arrow}</a>`}else e+=`<div class="rd-end"><b>🎓 ${o(s("rd.end"))}</b><button type="button" class="btn btn-red btn-sm" data-rd="back">${o(s("rd.back"))}</button></div>`;return e}function pe(){let n=c.book,a=c.chapter,t=n.chapters[a],e=vn(n);u.rdPdf.hidden=!e,e&&(u.rdPdf.href=e,u.rdPdf.setAttribute("download",""),u.rdPdf.removeAttribute("target")),u.rdProg.style.width=(a+1)/n.chapters.length*100+"%",u.rdKicker.textContent=s("rd.chapter",{i:a+1,n:n.chapters.length}),u.rdChTitle.textContent=j(t.title),u.rdContent.innerHTML=wr(t),u.rdToc.innerHTML=Sr(n,a),u.rdNav.innerHTML=Lr(n,a)}var Mr=820,jr=16;function Er(n,a,t){let e=a>2?'loading="lazy"':"";return`<figure class="pg" id="pg-${a}" data-page="${a}" style="aspect-ratio:1/${n.ratios[a-1]}">
        <img src="${o(Yn(n,a))}" alt="${o(j(n.title))} — ${o(G(n,a))}" ${e} decoding="async">
        <figcaption>${a} / ${t}</figcaption></figure>`}function Tr(n,a){return`<button type="button" class="thumb" data-thumb="${a}" aria-label="${o(G(n,a))}">
        <span style="aspect-ratio:1/${n.ratios[a-1]}"><img src="${o(Yn(n,a))}" alt="" loading="lazy" decoding="async"></span><small>${a}</small></button>`}function Ar(){let n=new Map;c.pageObserver=new IntersectionObserver(a=>{a.forEach(i=>n.set(Number(i.target.dataset.page),i.intersectionRatio));let t=c.page,e=-1;n.forEach((i,r)=>{i>e&&(e=i,t=r)}),e>0&&t!==c.page&&!c.scrollingTo&&ge(t)},{root:u.rdPages,threshold:[0,.25,.5,.75,1]}),u.rdPagesInner.querySelectorAll(".pg").forEach(a=>c.pageObserver.observe(a))}function Ir(n){c.pageObserver&&c.pageObserver.disconnect();let a=Array.from({length:n.pageCount},(t,e)=>e+1);u.rdPagesInner.innerHTML=a.map(t=>Er(n,t,n.pageCount)).join(""),u.rdThumbs.innerHTML=`<h4>${o(s("rd.thumbs"))}</h4>`+a.map(t=>Tr(n,t)).join(""),Ar()}function ge(n){c.page=n,be(),T.save(c.book.id,n,c.book.pageCount),history.replaceState(null,"",`#/read/local/${encodeURIComponent(c.book.id)}/${n}`)}function be(){let n=c.book;if(!n||c.mode!=="pdf")return;u.pgInfo.textContent=s("rd.page",{i:c.page,n:n.pageCount}),u.pgPrev.disabled=c.page<=1,u.pgNext.disabled=c.page>=n.pageCount,u.rdProg.style.width=c.page/n.pageCount*100+"%",u.rdThumbs.querySelectorAll(".thumb").forEach(t=>{let e=Number(t.dataset.thumb)===c.page;t.classList.toggle("active",e),e?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")});let a=u.rdThumbs.querySelector(".thumb.active");if(a&&!u.rdThumbs.hidden){let t=a.offsetTop-u.rdThumbs.clientHeight/2+a.offsetHeight/2;u.rdThumbs.scrollTo({top:t,behavior:"smooth"})}}function ta(n,a=!0){let t=document.getElementById("pg-"+n);t&&(c.scrollingTo=!0,u.rdPages.scrollTo({top:t.offsetTop-jr,behavior:a?"smooth":"auto"}),clearTimeout(c.scrollTimer),c.scrollTimer=setTimeout(()=>{c.scrollingTo=!1},a?700:60))}function Dn(n){let a=c.book;if(!a||c.mode!=="pdf")return;let t=Math.min(Math.max(1,n),a.pageCount);ge(t),c.view==="pdf"||!Vn(a)?ve(!0):ta(t)}function dt(n=!0){let a=c.fit?"100%":Math.round(aa[c.zoom]*Mr)+"px";u.rdPagesInner.style.setProperty("--pg-max",a),u.zoomFit.setAttribute("aria-pressed",String(c.fit)),u.zoomOut.disabled=!c.fit&&c.zoom<=0,u.zoomIn.disabled=!c.fit&&c.zoom>=aa.length-1,n&&requestAnimationFrame(()=>ta(c.page,!1))}function Pr(n){c.fit=!1,c.zoom=Math.min(aa.length-1,Math.max(0,n)),A.set("eb-pdf-zoom",c.zoom),A.set("eb-pdf-fit",!1),dt()}var ea=n=>Pr(c.fit?Pa+n:c.zoom+n);function ye(n){c.fit=n,A.set("eb-pdf-fit",n),dt()}function mt(n){c.view=n,A.set("eb-pdf-view",n),ht(),n==="pages"&&requestAnimationFrame(()=>ta(c.page,!1))}function ve(n=!1){let a=vn(c.book);if(!a)return;let t=u.rdNative.querySelector("iframe");t&&!n&&t.dataset.book===c.book.id||(t&&t.remove(),t=document.createElement("iframe"),t.dataset.book=c.book.id,t.title=j(c.book.title),t.src=`${a}#page=${c.page}&view=FitH`,u.rdNative.appendChild(t))}function ke(){let n=u.rdNative.querySelector("iframe");n&&n.remove()}function Cr(n){u.rdPdf.hidden=!n,u.rdExternal.hidden=!n,n&&(u.rdPdf.href=n,u.rdPdf.setAttribute("download",""),u.rdPdf.removeAttribute("target"),u.rdExternal.href=n,u.rdExternal.setAttribute("aria-label",s("act.openPdf")),u.rdExternal.title=s("act.openPdf"))}function ht(){let n=c.book,a=vn(n);Cr(a);let t=Vn(n);u.viewPages.hidden=!t,u.viewPdf.hidden=!a,u.viewSwitch.hidden=!t||!a;let e=t?a?c.view:"pages":"pdf";u.viewPages.setAttribute("aria-pressed",String(e==="pages")),u.viewPdf.setAttribute("aria-pressed",String(e==="pdf")),u.viewPages.lastElementChild.textContent=s("rd.viewPages"),u.viewPdf.lastElementChild.textContent=s("rd.viewPdf"),c.renderedPdf!==n.id&&(c.renderedPdf=n.id,Ir(n)),u.rdPages.hidden=e!=="pages",u.rdThumbs.hidden=e!=="pages",u.rdFloat.hidden=e!=="pages",u.rdNative.hidden=e!=="pdf",e==="pdf"?ve():ke();let i=n.fragment?s("rd.fragmentNote",{n:n.pageCount}):"";u.rdFootText.textContent=e==="pdf"?s("rd.pdfHint"):i,u.rdFoot.hidden=!u.rdFootText.textContent,dt(!1),be()}function qe(){c.pageObserver&&c.pageObserver.disconnect(),ke(),c.renderedPdf=null,u.rdPagesInner.innerHTML="",u.rdThumbs.innerHTML=""}var Or="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms";function Hr(n){return n?W(n)+(n.authors&&n.authors.length?" — "+n.authors[0]:""):s("rd.iaFallback")}function ze(){let n=An(c.iaId);u.rdSec.textContent="Internet Archive · "+s("badge.full"),u.rdBook.textContent=Hr(c.book),u.rdPdf.hidden=!1,u.rdPdf.href=n.pdf,u.rdPdf.removeAttribute("download"),u.rdPdf.setAttribute("target","_blank"),u.rdExternal.href=n.details,u.rdExternal.setAttribute("aria-label",s("act.archive")),u.rdExternal.title=s("act.archive"),u.rdFootText.textContent=s("rd.iaNote"),u.rdFoot.hidden=!1;let a=u.rdFrame.querySelector("iframe");if(a&&a.dataset.ia===c.iaId)return;a&&a.remove(),u.rdFrame.classList.remove("loaded");let t=document.createElement("iframe");t.dataset.ia=c.iaId,t.src=n.embed,t.title=u.rdBook.textContent,t.allow="fullscreen",t.setAttribute("allowfullscreen",""),t.referrerPolicy="no-referrer-when-downgrade",t.setAttribute("sandbox",Or),t.addEventListener("load",()=>u.rdFrame.classList.add("loaded")),u.rdFrame.appendChild(t)}function ft(){let n=u.rdFrame.querySelector("iframe");n&&n.remove()}var Fr=["reader","rdClose","rdSec","rdBook","fsMinus","fsPlus","rdPdf","rdExternal","tocBtn","rdProgressBar","rdProg","rdBody","rdToc","rdKicker","rdChTitle","rdContent","rdNav","rdFrame","rdFoot","rdFootText","rdPdfView","rdThumbs","rdPages","rdPagesInner","rdNative","rdFloat","pgPrev","pgNext","pgInfo","zoomOut","zoomIn","zoomFit","viewSwitch","viewPages","viewPdf"];function Nr(n){let a=M.find(t=>t.id===n.genre);u.rdSec.textContent=(a?F(a):s("badge.local"))+" · "+s("badge.local"),u.rdBook.textContent=j(n.title)}function Oa(){let n=c.mode;if(u.rdBody.hidden=n!=="text",u.rdProgressBar.hidden=n==="ia",u.fsMinus.hidden=n!=="text",u.fsPlus.hidden=n!=="text",u.tocBtn.hidden=n!=="text",u.rdFrame.hidden=n!=="ia",u.rdPdfView.hidden=n!=="pdf",u.viewSwitch.hidden=n!=="pdf",u.rdExternal.hidden=n==="text",u.rdFoot.hidden=n==="text",n!=="ia"&&ft(),n==="ia"){ze();return}Nr(c.book),n==="text"?pe():ht()}function gt({returnHash:n,fromApp:a}={}){u.reader.hidden&&(c.lastFocus=document.activeElement,c.returnHash=n||"#/books",c.fromApp=!!a,u.reader.hidden=!1,On.lock("reader"),u.rdClose.focus())}function Dr(n,a,t){let e=Math.min(Math.max(0,a|0),n.chapters.length-1),i=c.book!==n||c.mode!=="text";Object.assign(c,{mode:"text",book:n,chapter:e,iaId:null}),T.save(n.id,e,n.chapters.length),gt(t),Oa(),u.rdBody.scrollTop=0,u.rdToc.classList.remove("open"),i&&Ca(c.fontSize)}function Br(n,a,t){let e=Math.min(Math.max(1,a|0||1),Math.max(1,n.pageCount)),i=c.mode==="pdf"&&c.book===n;Object.assign(c,{mode:"pdf",book:n,iaId:null}),gt(t),i?Dn(e):(c.page=e,Oa(),requestAnimationFrame(()=>ta(e,!1))),T.save(n.id,e,n.pageCount)}function xe(n,a,t){n.format==="pdf"?Br(n,a,t):Dr(n,a,t)}function $e(n,a){return An(n)?(Object.assign(c,{mode:"ia",iaId:n,book:Pt(n)}),gt(a),Oa(),!0):!1}function pt(){u.reader.hidden||(c.fromApp&&history.length>1?history.back():location.replace(c.returnHash))}function we(){u.reader.hidden||(u.reader.hidden=!0,u.rdToc.classList.remove("open"),ft(),qe(),c.mode=null,On.unlock("reader"),c.lastFocus&&document.contains(c.lastFocus)&&c.lastFocus.focus())}function Rr(n){if(!(u.reader.hidden||nt())){if(n.key==="Escape"){n.preventDefault(),pt();return}if(!n.target.closest("input, textarea, select")){if(c.mode==="text"){let a=c.book.chapters.length-1;n.key==="ArrowRight"&&c.chapter<a&&location.replace(xn(c.book,c.chapter+1)),n.key==="ArrowLeft"&&c.chapter>0&&location.replace(xn(c.book,c.chapter-1))}else if(c.mode==="pdf"&&c.view==="pages"){let a={ArrowRight:1,PageDown:1,ArrowLeft:-1,PageUp:-1};a[n.key]&&(n.preventDefault(),Dn(c.page+a[n.key])),(n.key==="+"||n.key==="=")&&ea(1),n.key==="-"&&ea(-1)}}}}function _r(){u.rdClose.addEventListener("click",pt),u.fsMinus.addEventListener("click",()=>Ca(c.fontSize-1)),u.fsPlus.addEventListener("click",()=>Ca(c.fontSize+1)),u.tocBtn.addEventListener("click",()=>{let n=u.rdToc.classList.toggle("open");u.tocBtn.setAttribute("aria-expanded",String(n))}),u.rdToc.addEventListener("click",n=>{n.target.closest("a")&&u.rdToc.classList.remove("open")}),u.rdNav.addEventListener("click",n=>{n.target.closest('[data-rd="back"]')&&pt()}),u.pgPrev.addEventListener("click",()=>Dn(c.page-1)),u.pgNext.addEventListener("click",()=>Dn(c.page+1)),u.zoomOut.addEventListener("click",()=>ea(-1)),u.zoomIn.addEventListener("click",()=>ea(1)),u.zoomFit.addEventListener("click",()=>ye(!c.fit)),u.viewPages.addEventListener("click",()=>mt("pages")),u.viewPdf.addEventListener("click",()=>mt("pdf")),u.rdThumbs.addEventListener("click",n=>{let a=n.target.closest("[data-thumb]");a&&Dn(Number(a.dataset.thumb))})}function Se(){Fr.forEach(n=>{u[n]=y("#"+n)}),_r(),u.reader.addEventListener("click",n=>{let a=n.target.closest('a[href^="#/read/local/"]');!a||n.ctrlKey||n.metaKey||n.shiftKey||(n.preventDefault(),location.replace(a.getAttribute("href")))}),document.addEventListener("keydown",Rr),dn(()=>{u.reader.hidden||Oa()})}function Le(n){let a=String(n||"").replace(/^#\/?/,""),[t,e=""]=a.split("?");return{parts:t.split("/").filter(Boolean).map(r=>{try{return decodeURIComponent(r)}catch{return r}}),params:new URLSearchParams(e)}}var Ha=null,je=!1,Ee="#/";function bt(n){Ha!==n&&(Ha=n,y("#view-home").hidden=n!=="home",y("#view-catalog").hidden=n!=="catalog",n!=="catalog"&&le())}function Ur(n){Ha||(bt("catalog"),rt(hn(D)),qn("books"));let a={returnHash:Ee,fromApp:je};if(n[1]==="local"){let t=Lt(n[2]);if(t){xe(t,Number.parseInt(n[3],10)||0,a);return}}else if(n[1]==="ia"&&Ln(n[2])&&$e(n[2],a))return;location.replace("#/books")}function Me(){let{parts:n,params:a}=Le(location.hash);if(na(),Jn({restoreFocus:!1}),n[0]==="read"){Ur(n);return}if(we(),Ee=location.hash||"#/",n[0]==="books"||n[0]==="genre"){bt("catalog");let e=Ut(n,a);rt(e),qn(e.genre||"books");return}let t=Ha==="home";bt("home"),n[0]==="contacts"?(qn("contacts"),requestAnimationFrame(Ia)):(qn("home"),t||window.scrollTo(0,0))}function Te(){window.addEventListener("hashchange",()=>{je=!0,Me()}),Me()}function Kr(n){let{ru:a,uz:t}=cn,e=M.find(d=>d.id===n.genre),i=n.subjects.flatMap(d=>[d,a["subj."+d]||"",t["subj."+d]||""]),r=e?[e.ru,e.uz,e.subject]:[],l=[a["type."+n.type]||"",t["type."+n.type]||""];return i.concat(r,l).join(" ")}function Gr(){H("[data-photo]").forEach(a=>{let t=()=>a.closest("figure").classList.add("ph-failed");a.addEventListener("error",t),a.complete&&a.naturalWidth===0&&a.getAttribute("src")&&t()});let n=y("#heroImg");n&&n.addEventListener("error",()=>n.remove()),H(".ph img").forEach(a=>a.addEventListener("error",()=>a.remove()))}function Ae(){let n=St();N.build(n,Mt(),Kr),ut(),Da(),ct(),lt(),st(),fe({onContacts:Ia}),ae(),Xt(),Se(),se(),me(),ce(),gn(y("#genreCarousel")),gn(y("#arrivalsScroller")),Gr(),dn(()=>{ct(),lt(),st(),ut()}),Te(),za()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ae):Ae();})();
