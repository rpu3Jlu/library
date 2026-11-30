(()=>{var E=(n,t=document)=>t.querySelector(n),dn=(n,t=document)=>Array.from(t.querySelectorAll(n));var N=[{id:"economics",subject:"economics",ru:"Экономика",uz:"Iqtisodiyot",icon:"chart",subs:["finance","insurance","management","marketing","economic history","macroeconomics","microeconomics"]},{id:"programming",subject:"computer programming",ru:"Программирование",uz:"Dasturlash",icon:"code",subs:["information technology","management information systems","python","javascript","algorithms","databases"]},{id:"law",subject:"law",ru:"Право",uz:"Huquq",icon:"scale",subs:["constitutional law","civil law","criminal law","international law","conflict of laws","comparative law","maritime law","jurisprudence","political science"]}],nt=[{code:"rus",ru:"Русский",uz:"Rus tili"},{code:"uzb",ru:"Узбекский",uz:"O'zbek tili"},{code:"eng",ru:"Английский",uz:"Ingliz tili"},{code:"ger",ru:"Немецкий",uz:"Nemis tili"}],tt=["textbook","lectures","monograph","journal","collection","laws","business","popular","stories","guide"],gn=Object.freeze({pageSize:20,debounceMs:400,minQueryLength:3,defaultFullOnly:!0,minYear:1450});var za={"about.p1":"Здесь собраны книги фонда института и бесплатные книги Open Library и Internet Archive. Книги фонда открываются прямо на сайте и ищутся по тексту страниц, в том числе без интернета.","about.p2":"Это учебный проект, а не официальный ресурс СПбГУ. Филиал университета в Ташкенте работает с 2023 года, программы и условия приёма — на сайте филиала:","about.title":"О библиотеке","act.archive":"Открыть на archive.org","act.continue":"Продолжить","act.details":"Подробнее","act.detailsOf":"Подробнее о книге","act.fragment":"Фрагмент на Open Library","act.ol":"Открыть на Open Library","act.openPdf":"Открыть PDF","act.pdf":"Скачать PDF","act.read":"Читать","act.readFree":"Читать бесплатно","badge.fragment":"Только фрагмент","badge.full":"Полная книга","badge.local":"Фонд института","badge.none":"Нет эл. версии","badge.pdf":"PDF · {n} стр.","book.similar":"Похожие издания","c.addr":"Адрес","c.mail":"Эл. почта","c.phone":"Телефон","c.site":"Сайт","c.spb.kind":"Университет","c.tas.kind":"Филиал","card.fragment":"Фрагмент · Open Library","card.full":"Полный текст · Internet Archive","card.localPdf":"Фрагмент · {n} стр.","card.localText":"Полный текст · {n} гл.","card.none":"Только описание · Open Library","cat.crumb":"Каталог","cat.desc":"Фонд института, книги Open Library и Internet Archive. Поиск по названию, автору и тексту страниц — на русском, узбекском и английском, кириллицей или латиницей.","cat.genres":"Разделы","cat.subs":"Темы","cat.title":"Каталог книг","cont.title":"Продолжить чтение","contact.sub":"Санкт-Петербургский университет и его филиал в Ташкенте.","contact.title":"Контакты","doc.title":"Электронная библиотека СПбГУ","empty.fullOff":"Показать книги с ограниченным доступом","empty.reset":"Сбросить фильтры","empty.text":"Попробуйте изменить запрос:","empty.tip1":"проверьте написание или используйте более общее слово;","empty.tip2":"введите английское название — в Open Library больше всего книг на английском;","empty.tip3":"расширьте диапазон лет или выберите «Все языки».","empty.tipScript":"пишите кириллицей или латиницей — поиск понимает оба варианта;","empty.title":"Ничего не найдено","err.badKey":"Некорректный идентификатор книги.","err.http":"Онлайн-библиотека вернула ошибку. Повторите попытку.","err.network":"Не удалось связаться с онлайн-библиотекой. Проверьте интернет или повторите позже.","err.notFound":"Книга не найдена в онлайн-библиотеке.","err.offline":"Нет подключения к интернету. Проверьте сеть и повторите попытку.","err.parse":"Онлайн-библиотека прислала некорректный ответ.","err.partial":"Онлайн-книги не загрузились. Ниже — результаты из фонда института.","err.rateLimited":"Слишком много запросов к онлайн-библиотеке. Подождите минуту и повторите.","err.retry":"Повторить","err.server":"Онлайн-библиотека временно недоступна. Повторите попытку позже.","err.timeout":"Онлайн-библиотека не ответила за 10 секунд. Попробуйте ещё раз чуть позже.","err.title":"Не удалось загрузить книги","err.unknown":"Что-то пошло не так. Повторите попытку.","f.about":"Учебный проект: книги по экономике, праву и программированию в открытом доступе.","f.disclaimer":"Неофициальный учебный проект, не является ресурсом СПбГУ. Официальный сайт — spbu.ru","f.done":"Показать книги","f.field":"Искать в","f.from":"с","f.full":"Только полные книги","f.fullHint":"Можно читать целиком","f.lang":"Язык книги","f.langAll":"Все языки","f.more":"Ещё фильтры","f.reset":"Сбросить","f.sections":"Разделы","f.sort":"Сортировка","f.source":"Источник","f.sources":"Источники","f.to":"по","f.toggle":"Фильтры","f.type":"Тип издания","f.typeNote":"Тип издания указан только у книг фонда института, поэтому книги Open Library и Internet Archive скрыты.","f.years":"Годы издания","facts.books":"Изданий в фонде","facts.full":"Читаются целиком","facts.langs":"Языки изданий","facts.sections":"Разделы","field.all":"Везде","field.author":"Авторе","field.subject":"Теме","field.title":"Названии","genre.economics.desc":"Микро- и макроэкономика, финансы, менеджмент и финансовая грамотность.","genre.law.desc":"Теория государства и права, гражданское, уголовное, конституционное и международное право.","genre.programming.desc":"Языки программирования, алгоритмы, структуры данных и базы данных.","genres.all":"Все книги","genres.local":"В фонде: {n}","genres.more":"ещё {n}","genres.ol":"и книги Open Library, Internet Archive","genres.title":"Разделы","hero.popular":"Темы фонда:","hero.sub":"Учебники, монографии и журналы по экономике, праву и программированию из фонда института, а также книги Open Library и Internet Archive. Ищите по названию, автору или тексту страниц.","hero.title":"Какая книга вам нужна?","hit.chapter":"гл. {n}","hit.page":"стр. {n}","hs.next":"Прокрутить вперёд","hs.prev":"Прокрутить назад","lang.group":"Язык сайта","level.beg":"Начальный","level.mid":"Средний","logo.home":"Библиотека СПбГУ — на главную","logo.sub":"Электронная библиотека","logo.word":"Библиотека","map.g":"Google Карты","map.y":"Яндекс Карты","md.chapters":"Глав","md.close":"Закрыть","md.desc":"Описание","md.descErr":"Не удалось загрузить описание.","md.editions":"Изданий","md.hits":"Найдено по запросу","md.langs":"Язык","md.less":"Свернуть","md.level":"Уровень","md.more":"Показать полностью","md.noDesc":"Описания у этой книги пока нет.","md.pages":"Страниц","md.pagesTitle":"Страницы","md.source":"Источник данных: Open Library","md.sourceIa":"Источник данных: Internet Archive","md.subjects":"Темы","md.toc":"Содержание","md.type":"Тип","md.year":"Первое издание","meta.noAuthor":"Автор не указан","meta.noYear":"Год не указан","nav.catalog":"Каталог","nav.contacts":"Контакты","nav.crumbs":"Навигационная цепочка","nav.home":"Главная","nav.main":"Основное меню","nav.menu":"Меню","nav.shelf":"Полка","nav.tabs":"Разделы сайта","new.all":"Весь фонд","new.sub":"Ознакомительные фрагменты изданий из фонда института: обложка, титульный лист и оглавление. Полные издания — в библиотеке института.","new.title":"Новые поступления","note.fragment":"Только ознакомительный фрагмент. Полную версию Open Library выдаёт по своим правилам, обычно после регистрации.","note.full":"Полный текст в общественном достоянии: читайте прямо на сайте или скачайте PDF из Internet Archive.","note.ia":"Полный текст в Internet Archive: читайте прямо на сайте или откройте запись на archive.org.","note.local":"Книга из фонда института — доступна полностью: читайте на сайте или скачайте PDF.","note.localPdf":"Ознакомительный фрагмент из фонда института ({n} стр.): обложка, титульный лист и содержание. Листайте на сайте или скачайте PDF.","note.none":"Электронной версии нет — доступны только сведения о книге.","rd.back":"Вернуться в каталог","rd.bigger":"Увеличить шрифт","rd.chapter":"Глава {i} из {n}","rd.close":"Закрыть читалку","rd.end":"Конец книги","rd.fit":"Целиком","rd.flipEnd":"Здесь заканчиваются страницы скана: это фрагмент, а не вся книга. Полный текст — в библиотеке института.","rd.fragmentNote":"Ознакомительный фрагмент: {n} стр. Полный текст книги — в библиотеке института.","rd.iaFallback":"Книга Internet Archive","rd.iaNote":"Книга в общественном достоянии. Текст предоставлен Internet Archive.","rd.loading":"Загружаем книгу из Internet Archive…","rd.next":"Следующая глава","rd.nextPage":"Следующая страница","rd.page":"Стр. {i} из {n}","rd.pdfHint":"Если PDF не отображается (так бывает на телефонах), нажмите «Открыть PDF» или переключитесь на «Страницы».","rd.prev":"Предыдущая глава","rd.prevPage":"Предыдущая страница","rd.smaller":"Уменьшить шрифт","rd.thumbs":"Страницы","rd.toc":"Содержание","rd.toolbar":"Листание и масштаб","rd.view":"Режим просмотра","rd.viewBook":"Книга","rd.viewPages":"Страницы","rd.viewPdf":"PDF","rd.zoomIn":"Увеличить","rd.zoomOut":"Уменьшить","res.found":"Найдено: {n}","res.fullNote":"Показаны только полные книги. Это в основном издания в общественном достоянии, поэтому новых книг среди них мало.","res.loadingMore":"Загружаем…","res.more":"Показать ещё","res.searching":"Ищем книги…","res.showAll":"Показать все книги","res.shown":"Показано {a} из {b}","res.split":"фонд института — {a}, {src} — {b}","res.uzbNote":"Книг на узбекском в Open Library мало: попробуйте искать без фильтра языка. В фонде института на узбекском есть учебные тексты и часть изданий.","search.all":"Все результаты","search.btn":"Найти","search.didYouMean":"Возможно, вы искали:","search.inText":"Найдено в тексте","search.label":"Поиск книг","search.min":"Введите не меньше {n} символов","search.none":"Ничего не нашлось. Попробуйте другое слово или английское название.","search.ph":"Например, «Звеков»","search.ph.short":"Название или автор","shelf.add":"На полку","shelf.count":"{src}: {n}","shelf.empty":"Под выбранные фильтры книг не нашлось.","shelf.emptyText":"Здесь пока пусто. Откройте книгу и нажмите «На полку», чтобы вернуться к ней позже.","shelf.lead":"Книги, которые вы отложили. Полка хранится в этом браузере.","shelf.remove":"На полке","shelf.seeAll":"Смотреть все","shelf.title":"Моя полка","shelf.toCatalog":"Перейти в каталог",skip:"Перейти к содержимому","sort.new":"Сначала новые","sort.old":"Сначала старые","sort.rel":"По релевантности","sort.title":"По названию","spb.addr":"199034, Санкт-Петербург, Университетская наб., д. 7–9","src.all":"Все источники","src.ia":"Internet Archive","src.local":"Фонд института","src.ol":"Open Library","src.remote":"Open Library и Internet Archive","sub.all":"Все темы","subj.algorithms":"Алгоритмы","subj.civil law":"Гражданское право","subj.comparative law":"Сравнительное правоведение","subj.computer networks":"Компьютерные сети","subj.conflict of laws":"Международное частное право","subj.constitutional law":"Конституционное право","subj.criminal law":"Уголовное право","subj.databases":"Базы данных","subj.economic history":"История экономики","subj.finance":"Финансы","subj.information technology":"Информационные технологии","subj.insurance":"Страхование","subj.international law":"Международное право","subj.javascript":"JavaScript","subj.jurisprudence":"Теория и философия права","subj.macroeconomics":"Макроэкономика","subj.management":"Менеджмент","subj.management information systems":"Информационные системы","subj.maritime law":"Морское право","subj.marketing":"Маркетинг","subj.microeconomics":"Микроэкономика","subj.notary":"Нотариат","subj.political science":"Политология","subj.python":"Python","subj.society":"Общество","tab.spb":"Санкт-Петербург","tab.tas":"Ташкент","tas.addr":"Ташкент, Мирабадский район, ул. Шахрисабз, 16 (ст. метро «Ойбек»)","theme.toggle":"Сменить тему","type.all":"Любой тип","type.business":"Деловая литература","type.collection":"Сборник трудов","type.guide":"Учебный материал","type.journal":"Научный журнал","type.laws":"Законодательство","type.lectures":"Курс лекций","type.monograph":"Монография","type.popular":"Научно-популярная","type.stories":"Сборник историй","type.textbook":"Учебник"};var Sa={"about.p1":"Bu yerda institut fondi kitoblari hamda Open Library va Internet Archive'ning bepul kitoblari jamlangan. Fond kitoblari to'g'ridan-to'g'ri saytda ochiladi va sahifalar matni bo'yicha, jumladan internetsiz ham qidiriladi.","about.p2":"Bu o'quv loyihasi, SPbDUning rasmiy resursi emas. Universitetning Toshkentdagi filiali 2023-yildan beri ishlaydi, dasturlar va qabul shartlari — filial saytida:","about.title":"Kutubxona haqida","act.archive":"archive.org'da ochish","act.continue":"Davom ettirish","act.details":"Batafsil","act.detailsOf":"Kitob haqida batafsil","act.fragment":"Open Library'dagi parcha","act.ol":"Open Library'da ochish","act.openPdf":"PDF ochish","act.pdf":"PDF yuklab olish","act.read":"O'qish","act.readFree":"Bepul o'qish","badge.fragment":"Faqat parcha","badge.full":"To'liq kitob","badge.local":"Institut fondi","badge.none":"Elektron versiyasi yo'q","badge.pdf":"PDF · {n} bet","book.similar":"O'xshash nashrlar","c.addr":"Manzil","c.mail":"Elektron pochta","c.phone":"Telefon","c.site":"Sayt","c.spb.kind":"Universitet","c.tas.kind":"Filial","card.fragment":"Parcha · Open Library","card.full":"To'liq matn · Internet Archive","card.localPdf":"Parcha · {n} bet","card.localText":"To'liq matn · {n} bob","card.none":"Faqat tavsif · Open Library","cat.crumb":"Katalog","cat.desc":"Institut fondi, Open Library va Internet Archive kitoblari. Nomi, muallifi va sahifalar matni bo'yicha qidiruv — rus, o'zbek va ingliz tillarida, kirill yoki lotin yozuvida.","cat.genres":"Bo'limlar","cat.subs":"Mavzular","cat.title":"Kitoblar katalogi","cont.title":"O'qishni davom ettirish","contact.sub":"Sankt-Peterburg universiteti va uning Toshkentdagi filiali.","contact.title":"Aloqa","doc.title":"SPbDU elektron kutubxonasi","empty.fullOff":"Cheklangan kirishli kitoblarni ham ko'rsatish","empty.reset":"Filtrlarni tozalash","empty.text":"So'rovni o'zgartirib ko'ring:","empty.tip1":"imloni tekshiring yoki umumiyroq so'z ishlating;","empty.tip2":"inglizcha nomini kiriting — Open Library'da eng ko'p kitoblar ingliz tilida;","empty.tip3":"yillar oralig'ini kengaytiring yoki «Barcha tillar»ni tanlang.","empty.tipScript":"kirill yoki lotin yozuvida yozing — qidiruv ikkalasini ham tushunadi;","empty.title":"Hech narsa topilmadi","err.badKey":"Kitob identifikatori noto'g'ri.","err.http":"Onlayn kutubxona xatolik qaytardi. Qayta urinib ko'ring.","err.network":"Onlayn kutubxona bilan bog'lanib bo'lmadi. Internetni tekshiring yoki keyinroq urinib ko'ring.","err.notFound":"Kitob onlayn kutubxonada topilmadi.","err.offline":"Internetga ulanish yo'q. Tarmoqni tekshiring va qayta urinib ko'ring.","err.parse":"Onlayn kutubxona noto'g'ri javob yubordi.","err.partial":"Onlayn kitoblar yuklanmadi. Quyida — institut fondidagi natijalar.","err.rateLimited":"Onlayn kutubxonaga so'rovlar juda ko'p. Bir daqiqa kuting va qayta urinib ko'ring.","err.retry":"Qayta urinish","err.server":"Onlayn kutubxona vaqtincha ishlamayapti. Keyinroq urinib ko'ring.","err.timeout":"Onlayn kutubxona 10 soniya ichida javob bermadi. Birozdan so'ng qayta urinib ko'ring.","err.title":"Kitoblarni yuklab bo'lmadi","err.unknown":"Nimadir xato ketdi. Qayta urinib ko'ring.","f.about":"O'quv loyihasi: iqtisodiyot, huquq va dasturlash bo'yicha ochiq kitoblar.","f.disclaimer":"Norasmiy o'quv loyihasi, SPbDU resursi emas. Rasmiy sayt — spbu.ru","f.done":"Kitoblarni ko'rsatish","f.field":"Qayerdan qidirish","f.from":"dan","f.full":"Faqat to'liq kitoblar","f.fullHint":"To'liq o'qish mumkin","f.lang":"Kitob tili","f.langAll":"Barcha tillar","f.more":"Qo'shimcha filtrlar","f.reset":"Tozalash","f.sections":"Bo'limlar","f.sort":"Saralash","f.source":"Manba","f.sources":"Manbalar","f.to":"gacha","f.toggle":"Filtrlar","f.type":"Nashr turi","f.typeNote":"Nashr turi faqat institut fondidagi kitoblarda ko'rsatilgan, shuning uchun Open Library va Internet Archive kitoblari yashirildi.","f.years":"Nashr yillari","facts.books":"Fonddagi nashrlar","facts.full":"To‘liq o‘qiladi","facts.langs":"Nashrlar tillari","facts.sections":"Bo‘limlar","field.all":"Hamma joyda","field.author":"Muallifida","field.subject":"Mavzusida","field.title":"Nomida","genre.economics.desc":"Mikro- va makroiqtisodiyot, moliya, menejment va moliyaviy savodxonlik.","genre.law.desc":"Davlat va huquq nazariyasi, fuqarolik, jinoyat, konstitutsiyaviy va xalqaro huquq.","genre.programming.desc":"Dasturlash tillari, algoritmlar, ma'lumotlar tuzilmalari va ma'lumotlar bazalari.","genres.all":"Barcha kitoblar","genres.local":"Fondda: {n}","genres.more":"yana {n}","genres.ol":"va Open Library, Internet Archive kitoblari","genres.title":"Bo'limlar","hero.popular":"Fond mavzulari:","hero.sub":"Institut fondidagi iqtisodiyot, huquq va dasturlash bo'yicha darsliklar, monografiyalar va jurnallar hamda Open Library va Internet Archive kitoblari. Nomi, muallifi yoki sahifalar matni bo'yicha qidiring.","hero.title":"Sizga qaysi kitob kerak?","hit.chapter":"{n}-bob","hit.page":"{n}-bet","hs.next":"Oldinga aylantirish","hs.prev":"Orqaga aylantirish","lang.group":"Sayt tili","level.beg":"Boshlang'ich","level.mid":"O'rta","logo.home":"SPbDU kutubxonasi — bosh sahifa","logo.sub":"Elektron kutubxona","logo.word":"Kutubxona","map.g":"Google Xaritalar","map.y":"Yandex Xaritalar","md.chapters":"Boblar","md.close":"Yopish","md.desc":"Tavsif","md.descErr":"Tavsifni yuklab bo'lmadi.","md.editions":"Nashrlar","md.hits":"So'rov bo'yicha topildi","md.langs":"Til","md.less":"Qisqartirish","md.level":"Daraja","md.more":"To'liq ko'rsatish","md.noDesc":"Bu kitob uchun hozircha tavsif yo'q.","md.pages":"Sahifalar","md.pagesTitle":"Sahifalar","md.source":"Ma'lumotlar manbai: Open Library","md.sourceIa":"Ma'lumotlar manbai: Internet Archive","md.subjects":"Mavzular","md.toc":"Mundarija","md.type":"Turi","md.year":"Birinchi nashr","meta.noAuthor":"Muallif ko'rsatilmagan","meta.noYear":"Yili ko'rsatilmagan","nav.catalog":"Katalog","nav.contacts":"Aloqa","nav.crumbs":"Navigatsiya zanjiri","nav.home":"Bosh sahifa","nav.main":"Asosiy menyu","nav.menu":"Menyu","nav.shelf":"Javon","nav.tabs":"Sayt bo'limlari","new.all":"Butun fond","new.sub":"Institut fondidagi nashrlardan tanishuv parchalari: muqova, titul varag'i va mundarija. To'liq nashrlar — institut kutubxonasida.","new.title":"Yangi kelgan kitoblar","note.fragment":"Faqat tanishuv parchasi. To'liq versiyani Open Library o'z qoidalariga ko'ra, odatda ro'yxatdan o'tgandan keyin beradi.","note.full":"To'liq matn ommaviy mulkda: to'g'ridan-to'g'ri saytda o'qing yoki Internet Archive'dan PDF yuklab oling.","note.ia":"To'liq matn Internet Archive'da: to'g'ridan-to'g'ri saytda o'qing yoki archive.org'dagi yozuvni oching.","note.local":"Institut fondidagi kitob — to'liq mavjud: saytda o'qing yoki PDF yuklab oling.","note.localPdf":"Institut fondidan tanishuv parchasi ({n} bet): muqova, titul varag'i va mundarija. Saytda varaqlang yoki PDF yuklab oling.","note.none":"Elektron versiyasi yo'q — faqat kitob haqidagi ma'lumotlar mavjud.","rd.back":"Katalogga qaytish","rd.bigger":"Shriftni kattalashtirish","rd.chapter":"{i}-bob · jami {n}","rd.close":"O'quvchini yopish","rd.end":"Kitob oxiri","rd.fit":"To‘liq","rd.flipEnd":"Skanerlangan sahifalar shu yerda tugaydi: bu kitobning bir qismi, to'liq emas. To'liq matn — institut kutubxonasida.","rd.fragmentNote":"Tanishuv parchasi: {n} bet. Kitobning to'liq matni — institut kutubxonasida.","rd.iaFallback":"Internet Archive kitobi","rd.iaNote":"Kitob ommaviy mulkda. Matn Internet Archive tomonidan taqdim etilgan.","rd.loading":"Kitob Internet Archive'dan yuklanmoqda…","rd.next":"Keyingi bob","rd.nextPage":"Keyingi sahifa","rd.page":"{i}-bet / {n}","rd.pdfHint":"Agar PDF ko'rinmasa (telefonlarda shunday bo'ladi), «PDF ochish» tugmasini bosing yoki «Sahifalar» rejimiga o'ting.","rd.prev":"Oldingi bob","rd.prevPage":"Oldingi sahifa","rd.smaller":"Shriftni kichraytirish","rd.thumbs":"Sahifalar","rd.toc":"Mundarija","rd.toolbar":"Varaqlash va masshtab","rd.view":"Ko'rish rejimi","rd.viewBook":"Kitob","rd.viewPages":"Sahifalar","rd.viewPdf":"PDF","rd.zoomIn":"Kattalashtirish","rd.zoomOut":"Kichraytirish","res.found":"Topildi: {n}","res.fullNote":"Faqat to'liq kitoblar ko'rsatilmoqda. Ular asosan ommaviy mulkka o'tgan nashrlar, shuning uchun yangi kitoblar kam.","res.loadingMore":"Yuklanmoqda…","res.more":"Yana ko'rsatish","res.searching":"Kitoblar qidirilmoqda…","res.showAll":"Barcha kitoblarni ko'rsatish","res.shown":"{b} tadan {a} tasi ko'rsatildi","res.split":"institut fondi — {a}, {src} — {b}","res.uzbNote":"Open Libraryda o'zbek tilidagi kitoblar kam: til filtrisiz qidirib ko'ring. Institut fondida o'zbek tilida o'quv matnlari va nashrlarning bir qismi bor.","search.all":"Barcha natijalar","search.btn":"Qidirish","search.didYouMean":"Balki siz buni qidirgandirsiz:","search.inText":"Matndan topildi","search.label":"Kitob qidirish","search.min":"Kamida {n} ta belgi kiriting","search.none":"Hech narsa topilmadi. Boshqa so'z yoki inglizcha nomni sinab ko'ring.","search.ph":"Masalan, «Zvekov»","search.ph.short":"Nomi yoki muallifi","shelf.add":"Javonga","shelf.count":"{src}: {n}","shelf.empty":"Tanlangan filtrlar bo'yicha kitob topilmadi.","shelf.emptyText":"Hozircha bo'sh. Kitobni oching va keyinroq qaytish uchun «Javonga» tugmasini bosing.","shelf.lead":"Siz ajratib qo'ygan kitoblar. Javon shu brauzerda saqlanadi.","shelf.remove":"Javonda","shelf.seeAll":"Barchasini ko'rish","shelf.title":"Mening javonim","shelf.toCatalog":"Katalogga o'tish",skip:"Asosiy qismga o'tish","sort.new":"Avval yangilari","sort.old":"Avval eskilari","sort.rel":"Mosligi bo'yicha","sort.title":"Nomi bo'yicha","spb.addr":"199034, Sankt-Peterburg, Universitetskaya sohili, 7–9-uy","src.all":"Barcha manbalar","src.ia":"Internet Archive","src.local":"Institut fondi","src.ol":"Open Library","src.remote":"Open Library va Internet Archive","sub.all":"Barcha mavzular","subj.algorithms":"Algoritmlar","subj.civil law":"Fuqarolik huquqi","subj.comparative law":"Qiyosiy huquqshunoslik","subj.computer networks":"Kompyuter tarmoqlari","subj.conflict of laws":"Xalqaro xususiy huquq","subj.constitutional law":"Konstitutsiyaviy huquq","subj.criminal law":"Jinoyat huquqi","subj.databases":"Ma'lumotlar bazalari","subj.economic history":"Iqtisodiyot tarixi","subj.finance":"Moliya","subj.information technology":"Axborot texnologiyalari","subj.insurance":"Sug'urta","subj.international law":"Xalqaro huquq","subj.javascript":"JavaScript","subj.jurisprudence":"Huquq nazariyasi va falsafasi","subj.macroeconomics":"Makroiqtisodiyot","subj.management":"Menejment","subj.management information systems":"Axborot tizimlari","subj.maritime law":"Dengiz huquqi","subj.marketing":"Marketing","subj.microeconomics":"Mikroiqtisodiyot","subj.notary":"Notariat","subj.political science":"Siyosatshunoslik","subj.python":"Python","subj.society":"Jamiyat","tab.spb":"Sankt-Peterburg","tab.tas":"Toshkent","tas.addr":"Toshkent, Mirobod tumani, Shahrisabz ko'chasi, 16 («Oybek» metro bekati)","theme.toggle":"Mavzuni almashtirish","type.all":"Har qanday tur","type.business":"Biznes adabiyoti","type.collection":"Asarlar to'plami","type.guide":"O'quv materiali","type.journal":"Ilmiy jurnal","type.laws":"Qonunchilik","type.lectures":"Ma'ruzalar kursi","type.monograph":"Monografiya","type.popular":"Ilmiy-ommabop","type.stories":"Hikoyalar to'plami","type.textbook":"Darslik"};var R={get(n,t){try{let e=localStorage.getItem(n);return e===null?t:JSON.parse(e)}catch{return t}},set(n,t){try{localStorage.setItem(n,JSON.stringify(t))}catch{}}};function et(n,t,e,a){let i=Number.parseInt(n,10);return Number.isFinite(i)?Math.min(e,Math.max(t,i)):a}var Ma=n=>String(n||"").replace(/^\p{L}/u,t=>t.toUpperCase()),bn=n=>Number(n||0).toLocaleString("ru-RU");var An={ru:za,uz:Sa},an=R.get("eb-lang","ru");An[an]||(an="ru");var $a=new Set,rn=()=>an;function o(n,t){let e=An[an][n];return e===void 0&&(e=An.ru[n]),e===void 0?n:(t&&(e=e.replace(/\{(\w+)\}/g,(a,i)=>t[i]!==void 0?String(t[i]):a)),e)}var yt=n=>An[an][n]!==void 0||An.ru[n]!==void 0,B=n=>n&&(n[an]||n.ru)||"",X=n=>n?n[an]||n.ru:"",wn=n=>yt("subj."+n)?o("subj."+n):Ma(n);function La(n){let t=nt.find(e=>e.code===n);return t?t[an]||t.ru:String(n||"").toUpperCase()}function $e(n=document){document.documentElement.lang=an,document.title=o("doc.title"),n.querySelectorAll("[data-i18n]").forEach(t=>{t.textContent=o(t.dataset.i18n)}),n.querySelectorAll("[data-i18n-html]").forEach(t=>{t.innerHTML=o(t.dataset.i18nHtml)}),n.querySelectorAll("[data-i18n-ph]").forEach(t=>{t.placeholder=o(t.dataset.i18nPh)}),n.querySelectorAll("[data-i18n-aria]").forEach(t=>{t.setAttribute("aria-label",o(t.dataset.i18nAria))}),n.querySelectorAll("[data-i18n-title]").forEach(t=>{t.title=o(t.dataset.i18nTitle)})}function Ea(n){!An[n]||n===an||(an=n,R.set("eb-lang",n),$e(),$a.forEach(t=>t(an)))}var on=n=>$a.add(n);var Le=[{id:"eco-basics",genre:"economics",subjects:["microeconomics","macroeconomics"],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Основы экономики",uz:"Iqtisodiyot asoslari"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Ключевые идеи экономики: выбор, спрос и предложение, деньги и инфляция.",uz:"Iqtisodiyotning asosiy g'oyalari: tanlov, talab va taklif, pul va inflyatsiya."},pdf:{ru:"books/eco-basics.ru.pdf",uz:"books/eco-basics.uz.pdf"},chapters:[{title:{ru:"Что изучает экономика",uz:"Iqtisodiyot nimani o'rganadi"},content:{ru:["Экономика — наука о том, как люди, компании и государства распределяют ограниченные ресурсы между безграничными потребностями. Время, деньги, земля, труд и знания всегда в дефиците, поэтому любое решение — это выбор.","Ключевое понятие экономики — альтернативная стоимость: ценность лучшей из упущенных возможностей. Если студент тратит вечер на подработку, его альтернативной стоимостью может быть подготовка к экзамену или отдых.","Экономику принято делить на микроэкономику, изучающую поведение отдельных покупателей и фирм, и макроэкономику, которая рассматривает страну целиком: производство, занятость, цены и экономический рост."],uz:["Iqtisodiyot — odamlar, kompaniyalar va davlatlar cheklangan resurslarni cheksiz ehtiyojlar o'rtasida qanday taqsimlashini o'rganadigan fan. Vaqt, pul, yer, mehnat va bilim doimo yetishmaydi, shuning uchun har bir qaror — bu tanlovdir.","Iqtisodiyotning asosiy tushunchasi — muqobil xarajat, ya'ni qo'ldan boy berilgan eng yaxshi imkoniyatning qiymati. Agar talaba kechqurunni qo'shimcha ishga sarflasa, uning muqobil xarajati imtihonga tayyorgarlik yoki dam olish bo'lishi mumkin.","Iqtisodiyot odatda mikroiqtisodiyot va makroiqtisodiyotga bo'linadi. Mikroiqtisodiyot alohida xaridorlar va firmalarning xulq-atvorini, makroiqtisodiyot esa butun mamlakatni — ishlab chiqarish, bandlik, narxlar va iqtisodiy o'sishni o'rganadi."]}},{title:{ru:"Спрос и предложение",uz:"Talab va taklif"},content:{ru:["Спрос показывает, сколько товара покупатели готовы приобрести по разным ценам. Обычно чем выше цена, тем меньше желающих купить — это закон спроса.","Предложение отражает, сколько товара продавцы готовы продать по разным ценам. Высокая цена делает производство выгоднее, поэтому предложение растёт вместе с ценой.","Точка, где кривые спроса и предложения пересекаются, называется равновесием. Если цена выше равновесной, возникает избыток товара, если ниже — дефицит. Рынок постоянно стремится к равновесию."],uz:["Talab xaridorlar turli narxlarda qancha tovar sotib olishga tayyor ekanini ko'rsatadi. Odatda narx qanchalik yuqori bo'lsa, sotib olishni istovchilar shunchalik kam bo'ladi — bu talab qonunidir.","Taklif sotuvchilar turli narxlarda qancha tovar sotishga tayyor ekanini aks ettiradi. Yuqori narx ishlab chiqarishni foydaliroq qiladi, shuning uchun taklif narx bilan birga o'sadi.","Talab va taklif egri chiziqlari kesishgan nuqta muvozanat deb ataladi. Narx muvozanatdan yuqori bo'lsa, tovar ortiqchaligi, past bo'lsa — taqchillik yuzaga keladi. Bozor doimo muvozanatga intiladi."]}},{title:{ru:"Деньги и инфляция",uz:"Pul va inflyatsiya"},content:{ru:["Деньги выполняют три функции: служат средством обмена, мерой стоимости и средством сбережения. Без денег людям пришлось бы искать партнёра для прямого обмена товарами.","Инфляция — это устойчивый рост общего уровня цен. Когда цены растут, на ту же сумму можно купить меньше товаров, то есть покупательная способность денег снижается.","Умеренная инфляция считается нормальной для растущей экономики, а высокая опасна: она обесценивает сбережения и мешает планировать. Поэтому центральные банки стремятся удерживать её на низком и предсказуемом уровне."],uz:["Pul uchta vazifani bajaradi: ayirboshlash vositasi, qiymat o'lchovi va jamg'arish vositasi. Pul bo'lmaganida odamlar tovarlarni bevosita almashtirish uchun sherik qidirishga majbur bo'lar edi.","Inflyatsiya — narxlar umumiy darajasining barqaror o'sishi. Narxlar oshganda o'sha summaga kamroq tovar sotib olish mumkin, ya'ni pulning xarid qobiliyati pasayadi.","O'rtacha inflyatsiya o'sib borayotgan iqtisodiyot uchun odatiy hisoblanadi, yuqori inflyatsiya esa xavfli: u jamg'armalarni qadrsizlantiradi va rejalashtirishga xalaqit beradi. Shuning uchun markaziy banklar uni past va bashorat qilinadigan darajada ushlab turishga harakat qiladi."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"eco-macro",genre:"economics",subjects:["macroeconomics"],level:"mid",year:2026,languages:["rus","uzb"],title:{ru:"Макроэкономика простыми словами",uz:"Makroiqtisodiyot oddiy tilda"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"ВВП, безработица и роль центрального банка — без сложных формул.",uz:"YaIM, ishsizlik va markaziy bankning roli — murakkab formulalarsiz."},pdf:{ru:"books/eco-macro.ru.pdf",uz:"books/eco-macro.uz.pdf"},chapters:[{title:{ru:"ВВП: мера экономики",uz:"YaIM: iqtisodiyot o'lchovi"},content:{ru:["Валовой внутренний продукт (ВВП) — рыночная стоимость всех конечных товаров и услуг, произведённых в стране за год. Это главный показатель размера экономики.","ВВП можно посчитать тремя способами: по расходам (потребление, инвестиции, государственные расходы и чистый экспорт), по доходам и по добавленной стоимости. При правильном расчёте все три способа дают одинаковый результат.","Чтобы сравнивать уровень жизни, используют ВВП на душу населения, а чтобы убрать влияние роста цен — реальный ВВП, рассчитанный в постоянных ценах."],uz:["Yalpi ichki mahsulot (YaIM) — mamlakatda bir yil davomida ishlab chiqarilgan barcha yakuniy tovar va xizmatlarning bozor qiymati. Bu iqtisodiyot hajmining asosiy ko'rsatkichidir.","YaIMni uch usulda hisoblash mumkin: xarajatlar bo'yicha (iste'mol, investitsiyalar, davlat xarajatlari va sof eksport), daromadlar bo'yicha va qo'shilgan qiymat bo'yicha. To'g'ri hisoblanganda uchala usul bir xil natija beradi.","Turmush darajasini solishtirish uchun aholi jon boshiga YaIM, narxlar o'sishi ta'sirini chiqarib tashlash uchun esa doimiy narxlarda hisoblangan real YaIM qo'llaniladi."]}},{title:{ru:"Занятость и безработица",uz:"Bandlik va ishsizlik"},content:{ru:["Безработным считается человек, который не имеет работы, ищет её и готов приступить. Уровень безработицы — доля безработных среди всей рабочей силы.","Экономисты выделяют фрикционную безработицу (поиск нового места), структурную (несоответствие навыков требованиям рынка) и циклическую, которая растёт во время спадов.","Полное отсутствие безработицы невозможно: людям всегда нужно время, чтобы сменить работу. Поэтому задача экономической политики — не обнулить её, а снизить до естественного уровня."],uz:["Ishsiz deb ishi yo'q, ish qidirayotgan va ishga kirishishga tayyor bo'lgan shaxs hisoblanadi. Ishsizlik darajasi — butun ishchi kuchi ichida ishsizlarning ulushi.","Iqtisodchilar friksion ishsizlik (yangi ish joyini qidirish), tarkibiy ishsizlik (ko'nikmalarning bozor talablariga mos kelmasligi) va tanazzul davrida o'sadigan tsiklik ishsizlikni ajratadi.","Ishsizlikning umuman bo'lmasligi mumkin emas: odamlarga ishni almashtirish uchun doimo vaqt kerak. Shuning uchun iqtisodiy siyosatning vazifasi uni nolga tushirish emas, balki tabiiy darajagacha kamaytirishdir."]}},{title:{ru:"Центральный банк и ставка",uz:"Markaziy bank va foiz stavkasi"},content:{ru:["Центральный банк отвечает за стабильность национальной валюты. Его главный инструмент — ключевая ставка, по которой он кредитует коммерческие банки.","Когда ставка повышается, кредиты дорожают, люди меньше занимают и больше сберегают — спрос и инфляция замедляются. Снижение ставки, наоборот, стимулирует займы, инвестиции и потребление.","Решения центрального банка действуют с задержкой в несколько кварталов, поэтому регулятор ориентируется на прогнозы, а не только на текущие данные."],uz:["Markaziy bank milliy valyutaning barqarorligi uchun javob beradi. Uning asosiy vositasi — tijorat banklariga kredit beriladigan asosiy stavka.","Stavka oshirilganda kreditlar qimmatlashadi, odamlar kamroq qarz olib, ko'proq jamg'aradi — talab va inflyatsiya sekinlashadi. Stavkaning pasaytirilishi esa, aksincha, qarz olish, investitsiya va iste'molni rag'batlantiradi.","Markaziy bank qarorlari bir necha chorak kechikish bilan ta'sir qiladi, shuning uchun regulyator faqat joriy ma'lumotlarga emas, prognozlarga ham tayanadi."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"eco-fin",genre:"economics",subjects:["finance"],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Финансовая грамотность",uz:"Moliyaviy savodxonlik"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Бюджет, сбережения, сложный процент и разумное отношение к кредитам.",uz:"Byudjet, jamg'arma, murakkab foiz va kreditlarga oqilona munosabat."},pdf:{ru:"books/eco-fin.ru.pdf",uz:"books/eco-fin.uz.pdf"},chapters:[{title:{ru:"Личный бюджет",uz:"Shaxsiy byudjet"},content:{ru:["Личный бюджет — план доходов и расходов на месяц. Он помогает понять, куда уходят деньги, и принимать решения осознанно.","Популярное правило «50/30/20»: половина дохода — на обязательные расходы, 30% — на желания, 20% — на сбережения и погашение долгов. Пропорции можно менять, главное — записывать траты.","Начните с простого: в течение месяца фиксируйте все покупки, затем разделите их на категории. Уже через несколько недель станет видно, на чём можно экономить без потери качества жизни."],uz:["Shaxsiy byudjet — bir oylik daromad va xarajatlar rejasi. U pul qayerga ketayotganini tushunishga va ongli qarorlar qabul qilishga yordam beradi.","Mashhur «50/30/20» qoidasi: daromadning yarmi — majburiy xarajatlarga, 30% — istaklarga, 20% — jamg'arma va qarzlarni to'lashga. Nisbatlarni o'zgartirish mumkin, eng muhimi — xarajatlarni yozib borish.","Oddiydan boshlang: bir oy davomida barcha xaridlarni qayd eting, so'ngra ularni toifalarga ajrating. Bir necha haftadan so'ng hayot sifatini yo'qotmasdan nimani tejash mumkinligi ko'rinadi."]}},{title:{ru:"Сбережения и сложный процент",uz:"Jamg'arma va murakkab foiz"},content:{ru:["Сложный процент — это начисление процентов не только на исходную сумму, но и на уже накопленные проценты. Со временем рост ускоряется, как снежный ком.","Пример: 1 000 000 сумов под 10% годовых через год превратятся в 1 100 000, а через десять лет при ежегодной капитализации — примерно в 2 594 000.","Главные союзники сбережений — время и регулярность. Небольшие, но постоянные взносы, начатые рано, часто дают больший результат, чем крупные суммы, отложенные поздно."],uz:["Murakkab foiz — foizlarning nafaqat dastlabki summaga, balki allaqachon to'plangan foizlarga ham hisoblanishi. Vaqt o'tishi bilan o'sish qor uyumi kabi tezlashadi.","Misol: yillik 10% bilan qo'yilgan 1 000 000 so'm bir yildan keyin 1 100 000 so'mga, har yili kapitallashtirilsa, o'n yildan keyin esa taxminan 2 594 000 so'mga aylanadi.","Jamg'armaning asosiy ittifoqchilari — vaqt va muntazamlik. Erta boshlangan kichik, ammo doimiy badallar ko'pincha kech jamg'arilgan katta summalardan ko'ra yaxshiroq natija beradi."]}},{title:{ru:"Кредиты и риски",uz:"Kreditlar va xavflar"},content:{ru:["Кредит позволяет получить вещь сегодня, но заплатить за неё больше в будущем. Перед оформлением важно смотреть на полную стоимость кредита, а не только на размер ежемесячного платежа.","Безопасная долговая нагрузка — когда платежи по всем кредитам не превышают примерно трети дохода. Если больше, любая непредвиденная трата может привести к просрочке.","Остерегайтесь мошенников: банк никогда не просит сообщить код из СМС или пароль. При малейшем сомнении положите трубку и перезвоните в банк по официальному номеру."],uz:["Kredit narsani bugun olish imkonini beradi, ammo kelajakda uning uchun ko'proq to'lashga to'g'ri keladi. Rasmiylashtirishdan oldin faqat oylik to'lov miqdoriga emas, kreditning to'liq qiymatiga qarash muhim.","Xavfsiz qarz yuki — barcha kreditlar bo'yicha to'lovlar daromadning taxminan uchdan biridan oshmaganda. Agar ko'proq bo'lsa, har qanday kutilmagan xarajat to'lovning kechikishiga olib kelishi mumkin.","Firibgarlardan ehtiyot bo'ling: bank hech qachon SMS kodi yoki parolni so'ramaydi. Ozgina shubha tug'ilsa, go'shakni qo'ying va bankka rasmiy raqam orqali qayta qo'ng'iroq qiling."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"inf-prog",genre:"programming",subjects:["python"],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Введение в программирование",uz:"Dasturlashga kirish"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Алгоритмы, переменные, условия и циклы с примерами на Python.",uz:"Python misollarida algoritmlar, o'zgaruvchilar, shartlar va sikllar."},pdf:{ru:"books/inf-prog.ru.pdf",uz:"books/inf-prog.uz.pdf"},chapters:[{title:{ru:"Что такое алгоритм",uz:"Algoritm nima"},content:{ru:["Алгоритм — это точная последовательность шагов, которая приводит к решению задачи. Рецепт блюда, маршрут до университета или инструкция к прибору — тоже алгоритмы.","Хороший алгоритм конечен (завершается), определён (каждый шаг понятен однозначно) и результативен (даёт ответ). Программа — это алгоритм, записанный на языке, понятном компьютеру.","Прежде чем писать код, полезно описать решение словами или блок-схемой. Так проще найти ошибки в логике, пока их исправление ещё ничего не стоит."],uz:["Algoritm — masalani yechishga olib keladigan qadamlarning aniq ketma-ketligi. Taom retsepti, universitetgacha bo'lgan yo'l yoki qurilma yo'riqnomasi ham algoritmdir.","Yaxshi algoritm chekli (tugaydi), aniq (har bir qadam bir ma'noda tushuniladi) va natijali (javob beradi) bo'ladi. Dastur — kompyuter tushunadigan tilda yozilgan algoritm.","Kod yozishdan oldin yechimni so'zlar yoki blok-sxema bilan tasvirlash foydali. Shunda mantiqdagi xatolarni ularni tuzatish hali arzon bo'lgan paytda topish osonroq."]}},{title:{ru:"Переменные и типы данных",uz:"O'zgaruvchilar va ma'lumot turlari"},content:{ru:["Переменная — это именованная ячейка памяти, в которой хранится значение. У каждого значения есть тип: целое число, дробное число, строка текста или логическое значение «истина/ложь».",{code:`name = "Алия"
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
    return -1`},"Xuddi shu «teng ikkiga bo'lish» tamoyilidan odamlar qog'oz lug'atdan so'z qidirganda beixtiyor foydalanadi."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"inf-net",genre:"programming",subjects:["computer networks"],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Компьютерные сети и интернет",uz:"Kompyuter tarmoqlari va internet"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Как устроен интернет: пакеты, IP, DNS, HTTP и безопасность.",uz:"Internet qanday ishlaydi: paketlar, IP, DNS, HTTP va xavfsizlik."},pdf:{ru:"books/inf-net.ru.pdf",uz:"books/inf-net.uz.pdf"},chapters:[{title:{ru:"Как устроен интернет",uz:"Internet qanday tuzilgan"},content:{ru:["Интернет — это сеть сетей: миллионы локальных сетей соединены между собой через провайдеров и магистральные каналы, включая подводные оптические кабели.","Данные передаются небольшими порциями — пакетами. Каждый пакет может пройти своим маршрутом, а на стороне получателя они снова собираются в исходное сообщение.","Правила обмена данными называются протоколами. Базовый набор протоколов интернета — TCP/IP: IP отвечает за адресацию и маршрутизацию, TCP — за надёжную доставку."],uz:["Internet — tarmoqlar tarmog'i: millionlab lokal tarmoqlar provayderlar va magistral kanallar, jumladan suv osti optik kabellari orqali o'zaro bog'langan.","Ma'lumotlar kichik qismlarda — paketlarda uzatiladi. Har bir paket o'z yo'nalishi bo'yicha o'tishi mumkin, qabul qiluvchi tomonda esa ular yana dastlabki xabarga yig'iladi.","Ma'lumot almashish qoidalari protokollar deb ataladi. Internetning asosiy protokollar to'plami — TCP/IP: IP manzillash va marshrutlash uchun, TCP esa ishonchli yetkazib berish uchun javob beradi."]}},{title:{ru:"IP-адреса и DNS",uz:"IP-manzillar va DNS"},content:{ru:["У каждого устройства в сети есть IP-адрес, например 93.184.216.34. Людям трудно запоминать такие числа, поэтому придумали доменные имена.","DNS — «телефонная книга» интернета. Когда вы вводите адрес сайта, браузер спрашивает у DNS-сервера соответствующий IP-адрес и только затем подключается к серверу.","Из-за нехватки адресов старого формата IPv4 (их около 4,3 млрд) постепенно внедряется IPv6, где количество адресов практически неограниченно."],uz:["Tarmoqdagi har bir qurilmaning IP-manzili bor, masalan 93.184.216.34. Odamlar uchun bunday raqamlarni eslab qolish qiyin, shuning uchun domen nomlari o'ylab topilgan.","DNS — internetning «telefon kitobi». Sayt manzilini kiritganingizda brauzer DNS-serverdan tegishli IP-manzilni so'raydi va shundan keyingina serverga ulanadi.","Eski IPv4 formatidagi manzillar (taxminan 4,3 mlrd) yetishmagani sababli manzillar soni amalda cheksiz bo'lgan IPv6 bosqichma-bosqich joriy etilmoqda."]}},{title:{ru:"HTTP и безопасность",uz:"HTTP va xavfsizlik"},content:{ru:["Браузер и сервер общаются по протоколу HTTP: браузер отправляет запрос, сервер возвращает ответ с кодом состояния — например, 200 (успех) или 404 (страница не найдена).","HTTPS — защищённая версия HTTP. Данные шифруются, поэтому посторонний не сможет прочитать пароль или номер карты при передаче. Значок замка в адресной строке говорит о защищённом соединении.","Базовые правила цифровой гигиены: уникальные пароли, двухфакторная аутентификация, своевременное обновление программ и осторожность с подозрительными ссылками."],uz:["Brauzer va server HTTP protokoli orqali muloqot qiladi: brauzer so'rov yuboradi, server esa holat kodi bilan javob qaytaradi — masalan, 200 (muvaffaqiyat) yoki 404 (sahifa topilmadi).","HTTPS — HTTPning himoyalangan versiyasi. Ma'lumotlar shifrlanadi, shuning uchun begona shaxs uzatish paytida parol yoki karta raqamini o'qiy olmaydi. Manzil satridagi qulf belgisi himoyalangan ulanishdan dalolat beradi.","Raqamli gigiyenaning asosiy qoidalari: takrorlanmas parollar, ikki bosqichli autentifikatsiya, dasturlarni o'z vaqtida yangilash va shubhali havolalarga ehtiyotkorlik."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"law-theory",genre:"law",subjects:[],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Теория государства и права",uz:"Davlat va huquq nazariyasi"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Понятие права, нормы, источники и правоотношения.",uz:"Huquq tushunchasi, normalar, manbalar va huquqiy munosabatlar."},pdf:{ru:"books/law-theory.ru.pdf",uz:"books/law-theory.uz.pdf"},chapters:[{title:{ru:"Понятие и признаки права",uz:"Huquq tushunchasi va belgilari"},content:{ru:["Право — система общеобязательных правил поведения, установленных или санкционированных государством и обеспеченных его защитой. Оно регулирует наиболее важные общественные отношения.","Признаки права: нормативность (общие правила для неопределённого круга лиц), формальная определённость (закрепление в официальных источниках), системность и государственная обеспеченность.","Право отличается от морали: моральные нормы держатся на совести и общественном мнении, а правовые — на возможности государственного принуждения."],uz:["Huquq — davlat tomonidan o'rnatilgan yoki ruxsat etilgan va uning himoyasi bilan ta'minlangan umummajburiy xulq-atvor qoidalari tizimi. U eng muhim ijtimoiy munosabatlarni tartibga soladi.","Huquq belgilari: normativlik (noaniq doiradagi shaxslar uchun umumiy qoidalar), rasmiy aniqlik (rasmiy manbalarda mustahkamlanganlik), tizimlilik va davlat tomonidan ta'minlanganlik.","Huquq axloqdan farq qiladi: axloqiy normalar vijdon va jamoatchilik fikriga tayanadi, huquqiy normalar esa davlat majburlovi imkoniyatiga asoslanadi."]}},{title:{ru:"Норма права и источники",uz:"Huquq normasi va manbalari"},content:{ru:["Норма права обычно состоит из трёх элементов: гипотезы (условия применения), диспозиции (самого правила поведения) и санкции (последствий нарушения).","Основные источники права: нормативный правовой акт (закон, указ, постановление), правовой обычай, судебный прецедент и нормативный договор. В странах романо-германской правовой семьи главным источником является закон.","Нормативные акты образуют иерархию: на вершине — конституция, ниже — законы, затем подзаконные акты. Нижестоящий акт не может противоречить вышестоящему."],uz:["Huquq normasi odatda uchta elementdan iborat: gipoteza (qo'llash shartlari), dispozitsiya (xulq-atvor qoidasining o'zi) va sanksiya (buzilish oqibatlari).","Huquqning asosiy manbalari: normativ-huquqiy hujjat (qonun, farmon, qaror), huquqiy odat, sud pretsedenti va normativ shartnoma. Roman-german huquq oilasiga mansub mamlakatlarda asosiy manba qonun hisoblanadi.","Normativ hujjatlar ierarxiyani tashkil etadi: eng yuqorida — konstitutsiya, undan pastda — qonunlar, so'ngra qonunosti hujjatlari. Quyi hujjat yuqori hujjatga zid bo'lishi mumkin emas."]}},{title:{ru:"Правоотношения",uz:"Huquqiy munosabatlar"},content:{ru:["Правоотношение — общественная связь, урегулированная нормой права, в которой стороны обладают взаимными правами и обязанностями.","Его структура: субъекты (физические и юридические лица, государство), объект (то, ради чего возникает отношение, — вещь, услуга, нематериальное благо) и содержание (права и обязанности сторон).","Правоотношения возникают, изменяются и прекращаются на основании юридических фактов — событий (например, рождения человека) и действий (например, заключения договора)."],uz:["Huquqiy munosabat — huquq normasi bilan tartibga solingan, tomonlar o'zaro huquq va majburiyatlarga ega bo'lgan ijtimoiy aloqa.","Uning tuzilishi: subyektlar (jismoniy va yuridik shaxslar, davlat), obyekt (munosabat nima uchun yuzaga kelsa — narsa, xizmat, nomoddiy ne'mat) va mazmun (tomonlarning huquq va majburiyatlari).","Huquqiy munosabatlar yuridik faktlar — hodisalar (masalan, insonning tug'ilishi) va harakatlar (masalan, shartnoma tuzish) asosida vujudga keladi, o'zgaradi va tugaydi."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"law-const",genre:"law",subjects:["constitutional law"],level:"mid",year:2026,languages:["rus","uzb"],title:{ru:"Конституционное право",uz:"Konstitutsiyaviy huquq"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Конституция, права человека и разделение властей.",uz:"Konstitutsiya, inson huquqlari va hokimiyatlar bo'linishi."},pdf:{ru:"books/law-const.ru.pdf",uz:"books/law-const.uz.pdf"},chapters:[{title:{ru:"Конституция — основной закон",uz:"Konstitutsiya — asosiy qonun"},content:{ru:["Конституция — основной закон государства, обладающий высшей юридической силой. Она закрепляет основы конституционного строя, права и свободы человека, устройство государственной власти.","Особенности конституции: верховенство, прямое действие и особый, усложнённый порядок изменения. Все остальные законы должны ей соответствовать.","Соблюдение конституции обеспечивают органы конституционного контроля — конституционные суды, которые проверяют законы на соответствие основному закону."],uz:["Konstitutsiya — eng oliy yuridik kuchga ega bo'lgan davlatning asosiy qonuni. U konstitutsiyaviy tuzum asoslarini, inson huquq va erkinliklarini, davlat hokimiyatining tuzilishini mustahkamlaydi.","Konstitutsiyaning xususiyatlari: ustunlik, to'g'ridan-to'g'ri amal qilish va alohida, murakkablashtirilgan o'zgartirish tartibi. Boshqa barcha qonunlar unga mos bo'lishi kerak.","Konstitutsiyaga rioya etilishini konstitutsiyaviy nazorat organlari — qonunlarning asosiy qonunga muvofiqligini tekshiradigan konstitutsiyaviy sudlar ta'minlaydi."]}},{title:{ru:"Права и свободы человека",uz:"Inson huquqlari va erkinliklari"},content:{ru:["Права человека принято делить на личные (право на жизнь, свободу, неприкосновенность), политические (избирательное право, свобода объединений), социально-экономические (право на труд, образование, охрану здоровья) и культурные.","Основные права неотчуждаемы и принадлежат каждому от рождения. Государство обязано их признавать, соблюдать и защищать.","Осуществление прав одного человека не должно нарушать права и свободы других. Ограничения допускаются только законом и лишь в той мере, в какой это необходимо для защиты конституционно значимых ценностей."],uz:["Inson huquqlari odatda shaxsiy (yashash, erkinlik, daxlsizlik huquqi), siyosiy (saylov huquqi, birlashmalar erkinligi), ijtimoiy-iqtisodiy (mehnat, ta'lim, sog'liqni saqlash huquqi) va madaniy huquqlarga bo'linadi.","Asosiy huquqlar ajralmas bo'lib, tug'ilganidan boshlab har kimga tegishli. Davlat ularni tan olishi, ularga rioya qilishi va ularni himoya qilishi shart.","Bir insonning huquqlarini amalga oshirish boshqalarning huquq va erkinliklarini buzmasligi kerak. Cheklovlarga faqat qonun bilan va konstitutsiyaviy ahamiyatga ega qadriyatlarni himoya qilish uchun zarur bo'lgan darajadagina yo'l qo'yiladi."]}},{title:{ru:"Разделение властей",uz:"Hokimiyatlar bo'linishi"},content:{ru:["Принцип разделения властей предполагает, что государственная власть делится на законодательную, исполнительную и судебную. Эту идею детально обосновал французский мыслитель Шарль Монтескьё в XVIII веке.","Законодательная власть принимает законы, исполнительная организует их исполнение, судебная разрешает споры и защищает права.","Ветви власти самостоятельны, но взаимно контролируют друг друга — это система «сдержек и противовесов», которая препятствует концентрации власти в одних руках."],uz:["Hokimiyatlar bo'linishi tamoyili davlat hokimiyati qonun chiqaruvchi, ijro etuvchi va sud hokimiyatlariga bo'linishini nazarda tutadi. Bu g'oyani XVIII asrda fransuz mutafakkiri Sharl Monteskyo batafsil asoslab bergan.","Qonun chiqaruvchi hokimiyat qonunlar qabul qiladi, ijro etuvchi hokimiyat ularning ijrosini tashkil etadi, sud hokimiyati esa nizolarni hal qiladi va huquqlarni himoya qiladi.","Hokimiyat tarmoqlari mustaqil, ammo bir-birini o'zaro nazorat qiladi — bu hokimiyatning bir qo'lda to'planishiga yo'l qo'ymaydigan «tiyib turish va muvozanatlar» tizimidir."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"law-civil",genre:"law",subjects:["civil law"],level:"mid",year:2026,languages:["rus","uzb"],title:{ru:"Основы гражданского права",uz:"Fuqarolik huquqi asoslari"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Субъекты гражданского права, договор и право собственности.",uz:"Fuqarolik huquqi subyektlari, shartnoma va mulk huquqi."},pdf:{ru:"books/law-civil.ru.pdf",uz:"books/law-civil.uz.pdf"},chapters:[{title:{ru:"Субъекты гражданского права",uz:"Fuqarolik huquqi subyektlari"},content:{ru:["Участниками гражданских отношений являются физические лица (граждане), юридические лица (организации) и публично-правовые образования.","Правоспособность — способность иметь права и обязанности — возникает у гражданина с рождения. Дееспособность — способность своими действиями приобретать и осуществлять права — в полном объёме обычно наступает с 18 лет.","Юридическое лицо имеет обособленное имущество, отвечает им по своим обязательствам и может от своего имени выступать в суде."],uz:["Fuqarolik munosabatlarining ishtirokchilari jismoniy shaxslar (fuqarolar), yuridik shaxslar (tashkilotlar) va ommaviy-huquqiy tuzilmalardir.","Huquq layoqati — huquq va majburiyatlarga ega bo'lish qobiliyati — fuqaroda tug'ilgan paytdan boshlab vujudga keladi. Muomala layoqati — o'z harakatlari bilan huquqlarni egallash va amalga oshirish qobiliyati — to'liq hajmda odatda 18 yoshdan boshlanadi.","Yuridik shaxs alohida mol-mulkka ega bo'ladi, o'z majburiyatlari bo'yicha shu mol-mulk bilan javob beradi va sudda o'z nomidan ishtirok eta oladi."]}},{title:{ru:"Гражданско-правовой договор",uz:"Fuqarolik-huquqiy shartnoma"},content:{ru:["Договор — соглашение двух или более лиц об установлении, изменении или прекращении гражданских прав и обязанностей. Это главный инструмент имущественного оборота.","Договор считается заключённым, когда стороны достигли согласия по всем существенным условиям, прежде всего о предмете. Для некоторых договоров закон требует письменной или нотариальной формы.","Ключевой принцип — свобода договора: стороны сами решают, заключать ли договор, с кем и на каких условиях, но в рамках закона."],uz:["Shartnoma — ikki yoki undan ortiq shaxsning fuqarolik huquq va majburiyatlarini belgilash, o'zgartirish yoki bekor qilish to'g'risidagi kelishuvi. Bu mulkiy muomalaning asosiy vositasidir.","Tomonlar barcha muhim shartlar, eng avvalo shartnoma predmeti bo'yicha kelishuvga erishganda shartnoma tuzilgan hisoblanadi. Ayrim shartnomalar uchun qonun yozma yoki notarial shaklni talab qiladi.","Asosiy tamoyil — shartnoma erkinligi: tomonlar shartnoma tuzish-tuzmaslikni, kim bilan va qanday shartlarda tuzishni o'zlari hal qiladi, biroq qonun doirasida."]}},{title:{ru:"Право собственности",uz:"Mulk huquqi"},content:{ru:["Право собственности включает три правомочия: владение (фактическое обладание вещью), пользование (извлечение её полезных свойств) и распоряжение (определение юридической судьбы вещи — продажа, дарение, завещание).","Собственник может защищать своё право с помощью виндикационного иска (истребование вещи из чужого незаконного владения) и негаторного иска (устранение нарушений, не связанных с лишением владения).","Право собственности не абсолютно: собственник не должен нарушать права других лиц и требования закона, например экологические и градостроительные нормы."],uz:["Mulk huquqi uchta vakolatni o'z ichiga oladi: egalik qilish (narsaga amalda ega bo'lish), foydalanish (uning foydali xususiyatlarini olish) va tasarruf etish (narsaning yuridik taqdirini belgilash — sotish, hadya qilish, vasiyat qilish).","Mulkdor o'z huquqini vindikatsion da'vo (narsani o'zganing g'ayriqonuniy egaligidan talab qilib olish) va negator da'vo (egalikdan mahrum qilish bilan bog'liq bo'lmagan buzilishlarni bartaraf etish) yordamida himoya qilishi mumkin.","Mulk huquqi mutlaq emas: mulkdor boshqa shaxslarning huquqlarini va qonun talablarini, masalan, ekologik va shaharsozlik normalarini buzmasligi kerak."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"insurance-chernova-t1",genre:"economics",type:"textbook",year:2010,languages:["rus"],subjects:["insurance","finance"],title:{ru:"Страхование: экономика, организация, управление. Том 1",uz:"Sug'urta: iqtisodiyot, tashkil etish, boshqaruv. 1-jild"},author:{ru:"Под ред. Г. В. Черновой",uz:"G. V. Chernova tahriri ostida"},publisher:"Экономика · Учебники экономического факультета СПбГУ",description:{ru:"Учебник экономического факультета СПбГУ о сущности страхования, страховании как методе управления риском, классификации страховой деятельности, страховом продукте, договоре страхования и структуре страхового рынка.",uz:"SPbDU iqtisodiyot fakulteti darsligi: sug'urtaning mohiyati, xavfni boshqarish usuli sifatida sug'urta, sug'urta faoliyati tasnifi, sug'urta mahsuloti, sug'urta shartnomasi va sug'urta bozori tuzilmasi."},format:"pdf",pdf:"books/pdf/insurance-chernova-t1.pdf",cover:"books/covers/insurance-chernova-t1.jpg",pagesDir:"books/pages/insurance-chernova-t1",pageCount:11,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"history-economic-thought",genre:"economics",type:"textbook",year:2014,languages:["rus"],subjects:["economic history"],title:{ru:"История экономических учений",uz:"Iqtisodiy ta'limotlar tarixi"},author:{ru:"И. А. Благих, А. Н. Дубянский; под ред. А. Н. Дубянского",uz:"I. A. Blagix, A. N. Dubyanskiy; A. N. Dubyanskiy tahriri ostida"},publisher:"Юрайт, Москва · Учебник для академического бакалавриата",description:{ru:"Учебник СПбГУ, допущенный для студентов экономических направлений: развитие экономической мысли от философов древности до первых научных школ, классическая политэкономия, марксизм и экономические учения XIX–XX веков.",uz:"Iqtisodiy yo'nalish talabalari uchun SPbDU darsligi: qadimgi faylasuflardan birinchi ilmiy maktablargacha iqtisodiy fikr rivoji, klassik siyosiy iqtisod, marksizm va XIX–XX asrlar iqtisodiy ta'limotlari."},format:"pdf",pdf:"books/pdf/history-economic-thought.pdf",cover:"books/covers/history-economic-thought.jpg",pagesDir:"books/pages/history-economic-thought",pageCount:7,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"internationales-marketing",genre:"economics",type:"textbook",year:null,languages:["ger","eng"],subjects:["marketing","management"],title:{ru:"Internationales Marketing in Transformationsländern",uz:"Internationales Marketing in Transformationsländern"},author:{ru:"Kerstin Pezoldt, Alexandra Koval (при участии С. Сутырина, О. Трофименко, Л. Поповой)",uz:"Kerstin Pezoldt, Alexandra Koval (S. Sutyrin, O. Trofimenko, L. Popova ishtirokida)"},publisher:"UVK Verlag, München · utb.",description:{ru:"Немецкоязычный учебник по международному маркетингу в странах с переходной экономикой (часть глав на английском): основы международного маркетинга, цифровизация, теория трансформации, анализ рынков и маркетинговые стратегии.",uz:"O'tish iqtisodiyotidagi mamlakatlarda xalqaro marketing bo'yicha nemis tilidagi darslik (ayrim boblar ingliz tilida): xalqaro marketing asoslari, raqamlashtirish, transformatsiya nazariyasi, bozor tahlili va marketing strategiyalari."},format:"pdf",pdf:"books/pdf/internationales-marketing.pdf",cover:"books/covers/internationales-marketing.jpg",pagesDir:"books/pages/internationales-marketing",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"peregovory-s-monstrami",genre:"economics",type:"business",year:null,languages:["rus"],subjects:["management"],title:{ru:"Переговоры с монстрами. Как договориться с сильными мира сего",uz:"Kuchlilar bilan muzokaralar: dunyoning qudratli kishilari bilan qanday kelishish mumkin"},author:{ru:"Игорь Рызов",uz:"Igor Rizov"},publisher:"Кремлёвская школа переговоров",description:{ru:"Деловая книга эксперта по переговорам о том, как договариваться с теми, кто сильнее: давление, манипуляции и способы сохранить свою позицию. В фрагменте — обложка и список литературы.",uz:"Muzokaralar bo'yicha ekspertning o'zidan kuchliroq tomon bilan kelishish, bosim va manipulyatsiyalarga qarshi turish haqidagi biznes kitobi. Parchada — muqova va adabiyotlar ro'yxati."},format:"pdf",pdf:"books/pdf/peregovory-s-monstrami.pdf",cover:"books/covers/peregovory-s-monstrami.jpg",pagesDir:"books/pages/peregovory-s-monstrami",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"ponyat-uzbekistan",genre:"economics",type:"popular",year:2026,languages:["rus"],subjects:["society"],title:{ru:"Понять Узбекистан. Записки странствующих социологов",uz:"O'zbekistonni tushunish. Sayohatchi sotsiologlar qaydlari"},author:{ru:"Сергей Борисов, Юлия Юшкова-Борисова",uz:"Sergey Borisov, Yuliya Yushkova-Borisova"},publisher:"Москва",description:{ru:"Социологические записки об Узбекистане: история государственности, внутреннее разнообразие страны, ценности, базар и экономика повседневности, ремёсла и традиции. Книга отнесена к разделу «Экономика» как исследование общества и хозяйственной жизни страны.",uz:"O'zbekiston haqida sotsiologik qaydlar: davlatchilik tarixi, mamlakatning ichki xilma-xilligi, qadriyatlar, bozor va kundalik iqtisodiyot, hunarmandchilik va an'analar. Kitob jamiyat va xo'jalik hayoti tadqiqoti sifatida «Iqtisodiyot» bo'limiga kiritilgan."},format:"pdf",pdf:"books/pdf/ponyat-uzbekistan.pdf",cover:"books/covers/ponyat-uzbekistan.jpg",pagesDir:"books/pages/ponyat-uzbekistan",pageCount:6,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"electronic-document-systems",genre:"programming",type:"textbook",year:null,languages:["rus"],subjects:["management information systems","information technology"],title:{ru:"Системы электронного документооборота",uz:"Elektron hujjat aylanishi tizimlari"},author:{ru:"А. А. Мусалиев, Б. А. Бегалов, Е. А. Мохова",uz:"A. A. Musaliyev, B. A. Begalov, Ye. A. Moxova"},publisher:"Ташкентский государственный экономический университет, Ташкент",description:{ru:"Учебное пособие о концепции и технологиях систем электронного документооборота (СЭД): классификация и свойства СЭД, ECM-системы, анализ мирового и российского рынка, выбор и внедрение СЭД, электронный документооборот в государственном управлении.",uz:"Elektron hujjat aylanishi tizimlari (EHAT) konsepsiyasi va texnologiyalari haqida o'quv qo'llanma: EHAT tasnifi va xususiyatlari, ECM-tizimlar, jahon va Rossiya bozori tahlili, EHATni tanlash va joriy etish, davlat boshqaruvida elektron hujjat aylanishi."},format:"pdf",pdf:"books/pdf/electronic-document-systems.pdf",cover:"books/covers/electronic-document-systems.jpg",pagesDir:"books/pages/electronic-document-systems",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"digital-strategy",genre:"programming",type:"textbook",year:2024,languages:["uzb"],subjects:["management information systems","information technology"],title:{ru:"Рақамли стратегия ва ахборот тизимлари (Цифровая стратегия и информационные системы)",uz:"Raqamli strategiya va axborot tizimlari"},author:{ru:"Б. А. Бегалов, Р. А. Дадабаева",uz:"B. A. Begalov, R. A. Dadabayeva"},publisher:"Oltin qalam nashriyoti, Тошкент · ТДИУ",description:{ru:"Учебник на узбекском языке для магистрантов специальности «Цифровая экономика»: бизнес-модели и конкурентные стратегии, информационные системы в организации, электронный бизнес, управление ИТ-проектами и цифровая трансформация.",uz:"«Raqamli iqtisodiyot» mutaxassisligi magistrlari uchun darslik: biznes-modellar va raqobatbardosh strategiyalar, tashkilotda axborot tizimlari, elektron biznes, AT loyihalarini boshqarish va raqamli transformatsiya."},format:"pdf",pdf:"books/pdf/digital-strategy.pdf",cover:"books/covers/digital-strategy.jpg",pagesDir:"books/pages/digital-strategy",pageCount:5,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"pravovedenie-67-4",genre:"law",type:"journal",year:2023,languages:["rus","eng"],subjects:["comparative law","constitutional law","civil law"],title:{ru:"Правоведение. Т. 67, № 4 (2023)",uz:"Pravovedeniye. 67-jild, 4-son (2023)"},author:{ru:"Научно-теоретический журнал СПбГУ",uz:"SPbDU ilmiy-nazariy jurnali"},publisher:"Санкт-Петербургский государственный университет",description:{ru:"Выпуск «Comparemus!» памяти профессора Г. Креспи Регицци: конституционное регулирование интернет-платформ в США, развитие российского административного права, реестры недвижимости Германии и России, санкции и договорные обязательства.",uz:"Professor G. Krespi Regitstsi xotirasiga bag'ishlangan «Comparemus!» soni: AQShda internet-platformalarni konstitutsiyaviy tartibga solish, Rossiya ma'muriy huquqi, Germaniya va Rossiya ko'chmas mulk reyestrlari, sanksiyalar va shartnoma majburiyatlari."},format:"pdf",pdf:"books/pdf/pravovedenie-67-4.pdf",cover:"books/covers/pravovedenie-67-4.jpg",pagesDir:"books/pages/pravovedenie-67-4",pageCount:2,ratios:[1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"pravovedenie-67-1",genre:"law",type:"journal",year:2023,languages:["rus","eng"],subjects:["comparative law","civil law","criminal law"],title:{ru:"Правоведение. Т. 67, № 1 (2023)",uz:"Pravovedeniye. 67-jild, 1-son (2023)"},author:{ru:"Научно-теоретический журнал СПбГУ",uz:"SPbDU ilmiy-nazariy jurnali"},publisher:"Санкт-Петербургский государственный университет",description:{ru:"Тематический выпуск «Смешанные юрисдикции. Часть I»: право Луизианы, Квебека и Шотландии, трасты, доктрина заблуждения, отпадение цели договора.",uz:"«Aralash yurisdiksiyalar. I qism» mavzuli soni: Luiziana, Kvebek va Shotlandiya huquqi, trastlar, adashish doktrinasi, shartnoma maqsadining yo'qolishi."},format:"pdf",pdf:"books/pdf/pravovedenie-67-1.pdf",cover:"books/covers/pravovedenie-67-1.jpg",pagesDir:"books/pages/pravovedenie-67-1",pageCount:2,ratios:[1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"pravovedenie-66-3",genre:"law",type:"journal",year:2022,languages:["rus","eng"],subjects:["comparative law","civil law"],title:{ru:"Правоведение. Т. 66, № 3 (2022)",uz:"Pravovedeniye. 66-jild, 3-son (2022)"},author:{ru:"Научно-теоретический журнал СПбГУ",uz:"SPbDU ilmiy-nazariy jurnali"},publisher:"Санкт-Петербургский государственный университет",description:{ru:"Выпуск о праве Республики Корея: семейное право, общая собственность, аренда «чонсе», наследование, внедоговорная ответственность в двух Кореях, ипотека морских судов.",uz:"Koreya Respublikasi huquqiga bag'ishlangan son: oila huquqi, umumiy mulk, «chonse» ijarasi, meros, ikki Koreyada shartnomadan tashqari javobgarlik, dengiz kemalari ipotekasi."},format:"pdf",pdf:"books/pdf/pravovedenie-66-3.pdf",cover:"books/covers/pravovedenie-66-3.jpg",pagesDir:"books/pages/pravovedenie-66-3",pageCount:2,ratios:[1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"pravovedenie-66-2",genre:"law",type:"journal",year:2022,languages:["rus","eng"],subjects:["comparative law","civil law"],title:{ru:"Правоведение. Т. 66, № 2 (2022)",uz:"Pravovedeniye. 66-jild, 2-son (2022)"},author:{ru:"Научно-теоретический журнал СПбГУ",uz:"SPbDU ilmiy-nazariy jurnali"},publisher:"Санкт-Петербургский государственный университет",description:{ru:"Статьи по сравнительному гражданскому праву: функции регистрационной системы, доктрина заблуждения, купля-продажа в исламской традиции, договор репо, защита добросовестного приобретателя недвижимости в КНР.",uz:"Qiyosiy fuqarolik huquqi bo'yicha maqolalar: ro'yxatga olish tizimining vazifalari, adashish doktrinasi, islom an'anasida oldi-sotdi, repo shartnomasi, XXRda ko'chmas mulkni insofli oluvchini himoya qilish."},format:"pdf",pdf:"books/pdf/pravovedenie-66-2.pdf",cover:"books/covers/pravovedenie-66-2.jpg",pagesDir:"books/pages/pravovedenie-66-2",pageCount:2,ratios:[1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"monitoring-pravoprimeneniya",genre:"law",type:"collection",year:null,languages:["rus"],subjects:["jurisprudence","civil law"],title:{ru:"Мониторинг правоприменения 2022–2023. Труды экспертов СПбГУ",uz:"Huquqni qo'llash monitoringi 2022–2023. SPbDU ekspertlari asarlari"},author:{ru:"Под науч. ред. С. А. Белова, Н. М. Кропачева",uz:"S. A. Belov, N. M. Kropachev ilmiy tahriri ostida"},publisher:"Издательство Санкт-Петербургского университета",description:{ru:"Сборник экспертных исследований правоприменительной практики: трудовое и социальное право, административное право и процесс, гражданское право, цифровые технологии и практика Конституционного суда.",uz:"Huquqni qo'llash amaliyoti bo'yicha ekspert tadqiqotlari to'plami: mehnat va ijtimoiy huquq, ma'muriy huquq va jarayon, fuqarolik huquqi, raqamli texnologiyalar va Konstitutsiyaviy sud amaliyoti."},format:"pdf",pdf:"books/pdf/monitoring-pravoprimeneniya.pdf",cover:"books/covers/monitoring-pravoprimeneniya.jpg",pagesDir:"books/pages/monitoring-pravoprimeneniya",pageCount:5,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"transnational-relations",genre:"law",type:"monograph",year:null,languages:["rus"],subjects:["international law","conflict of laws"],title:{ru:"Правовое регулирование транснациональных отношений",uz:"Transmilliy munosabatlarni huquqiy tartibga solish"},author:{ru:"Л. Н. Галенская",uz:"L. N. Galenskaya"},publisher:"Издательство Санкт-Петербургского университета",description:{ru:"Система правового регулирования международных отношений, принципы и субъекты транснационального права, правовое положение юридических и физических лиц, международных организаций и ТНК, источники и применение транснационального права.",uz:"Xalqaro munosabatlarni huquqiy tartibga solish tizimi, transmilliy huquq tamoyillari va subyektlari, yuridik va jismoniy shaxslar, xalqaro tashkilotlar va TMKlarning huquqiy holati, transmilliy huquq manbalari."},format:"pdf",pdf:"books/pdf/transnational-relations.pdf",cover:"books/covers/transnational-relations.jpg",pagesDir:"books/pages/transnational-relations",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"private-international-law",genre:"law",type:"lectures",year:1999,languages:["rus"],subjects:["conflict of laws","international law"],title:{ru:"Международное частное право. Курс лекций",uz:"Xalqaro xususiy huquq. Ma'ruzalar kursi"},author:{ru:"В. П. Звеков",uz:"V. P. Zvekov"},publisher:"НОРМА — ИНФРА-М, Москва",description:{ru:"Классический курс лекций: предмет и метод международного частного права, коллизионное и материальное право, источники, коллизионные нормы и их применение, международный гражданский процесс.",uz:"Klassik ma'ruzalar kursi: xalqaro xususiy huquq predmeti va usuli, kolliziya va moddiy huquq, manbalar, kolliziya normalari va ularni qo'llash, xalqaro fuqarolik jarayoni."},format:"pdf",pdf:"books/pdf/private-international-law.pdf",cover:"books/covers/private-international-law.jpg",pagesDir:"books/pages/private-international-law",pageCount:10,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"philosophy-of-law",genre:"law",type:"monograph",year:2026,languages:["rus"],subjects:["jurisprudence"],title:{ru:"Коммуникативная философия права. Введение в философскую антропологию права и морали",uz:"Huquqning kommunikativ falsafasi. Huquq va axloq falsafiy antropologiyasiga kirish"},author:{ru:"А. В. Поляков",uz:"A. V. Polyakov"},publisher:"НОРМА, Москва",description:{ru:"Монография о коммуникативной антропологии права: персонализм, взаимное правовое признание, борьба за признание в истории идей, коммуникативные ценности русской философии права и универсальные правовые ценности.",uz:"Huquqning kommunikativ antropologiyasi haqida monografiya: personalizm, o'zaro huquqiy tan olish, g'oyalar tarixida tan olinish uchun kurash, rus huquq falsafasining kommunikativ qadriyatlari."},format:"pdf",pdf:"books/pdf/philosophy-of-law.pdf",cover:"books/covers/philosophy-of-law.jpg",pagesDir:"books/pages/philosophy-of-law",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"morskoe-pravo-2022-4",genre:"law",type:"journal",year:2022,languages:["rus","eng"],subjects:["maritime law","international law"],title:{ru:"Морское право / Maritime Law Journal. Выпуск 4/2022",uz:"Dengiz huquqi / Maritime Law Journal. 4/2022-son"},author:{ru:"Гл. ред. К. И. Краснокутский",uz:"Bosh muharrir K. I. Krasnokutskiy"},publisher:"Ассоциация морского права RUMLA",description:{ru:"Первый в России двуязычный (русско-английский) журнал о морском праве: новости CMI, обзор судебной практики, статьи о перевозке грузов и аресте судов, унификация морского права.",uz:"Rossiyadagi birinchi ikki tilli (rus-ingliz) dengiz huquqi jurnali: CMI yangiliklari, sud amaliyoti sharhi, yuk tashish va kemalarni hibsga olish haqidagi maqolalar, dengiz huquqini unifikatsiya qilish."},format:"pdf",pdf:"books/pdf/morskoe-pravo-2022-4.pdf",cover:"books/covers/morskoe-pravo-2022-4.jpg",pagesDir:"books/pages/morskoe-pravo-2022-4",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"uzbekistan-laws-1992",genre:"law",type:"laws",year:1992,languages:["uzb","rus"],subjects:["civil law","constitutional law"],title:{ru:"Республика Узбекистан. Законы и указы (Ўзбекистон Республикаси. Қонун ва фармонлар)",uz:"O'zbekiston Respublikasi. Qonun va farmonlar"},author:{ru:"Сборник нормативных актов",uz:"Normativ hujjatlar to'plami"},publisher:"Ўзбекистон, Ташкент",description:{ru:"Двуязычный сборник первых законов независимого Узбекистана: о внешнеэкономической деятельности, иностранных инвестициях, собственности, гражданстве, разгосударствлении и приватизации, предприятиях, банках и налогах.",uz:"Mustaqil O'zbekistonning ilk qonunlari ikki tilli to'plami: tashqi iqtisodiy faoliyat, xorijiy investitsiyalar, mulk, fuqarolik, davlat tasarrufidan chiqarish va xususiylashtirish, korxonalar, banklar va soliqlar to'g'risida."},format:"pdf",pdf:"books/pdf/uzbekistan-laws-1992.pdf",cover:"books/covers/uzbekistan-laws-1992.jpg",pagesDir:"books/pages/uzbekistan-laws-1992",pageCount:3,ratios:[1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"notarius-kundaligi",genre:"law",type:"stories",year:2022,languages:["uzb"],subjects:["civil law","notary"],title:{ru:"Нотариус кундалиги (Дневник нотариуса)",uz:"Notarius kundaligi"},author:{ru:"Нотариальная палата Узбекистана",uz:"O'zbekiston Notarial palatasi"},publisher:"«Азмир нашр принт», Тошкент",description:{ru:"Сборник на узбекском языке: истории из практики нотариусов Узбекистана, роль нотариата в формировании имиджа нового Узбекистана, история института нотариата.",uz:"O'zbekiston notariuslari amaliyotidan hayotiy hikoyalar to'plami: Yangi O'zbekiston imijini shakllantirishda notariatning o'rni, notariat instituti tarixi."},format:"pdf",pdf:"books/pdf/notarius-kundaligi.pdf",cover:"books/covers/notarius-kundaligi.jpg",pagesDir:"books/pages/notarius-kundaligi",pageCount:9,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"siyosatshunoslik",genre:"law",type:"textbook",year:2024,languages:["uzb"],subjects:["political science"],title:{ru:"Сиёсатшунослик (Политология)",uz:"Siyosatshunoslik"},author:{ru:"Мукимжон Киргизбоев",uz:"Muqimjon Qirg'izboyev"},publisher:"«Sharq», Тошкент · Университет журналистики и массовых коммуникаций Узбекистана",description:{ru:"Учебник по политологии на узбекском языке для вузов: методология науки, политика и власть, политическая система и институты, политические процессы, политическая культура, мировая политика и политическая система Нового Узбекистана. Отнесён к разделу «Право» как наука о государстве и власти.",uz:"Oliy o'quv yurtlari uchun siyosatshunoslik darsligi: fan metodologiyasi, siyosat va hokimiyat, siyosiy tizim va institutlar, siyosiy jarayonlar, siyosiy madaniyat, jahon siyosati va Yangi O'zbekiston siyosiy tizimi. Davlat va hokimiyat haqidagi fan sifatida «Huquq» bo'limiga kiritilgan."},format:"pdf",pdf:"books/pdf/siyosatshunoslik.pdf",cover:"books/covers/siyosatshunoslik.jpg",pagesDir:"books/pages/siyosatshunoslik",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"}];var Aa={"insurance-chernova-t1":[`ЭКОНОМИКА,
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
Фойдаланилган адабиётлар — 496`]};var Fr=["public","borrowable","printdisabled","unclassified","no_ebook"],Nn=n=>typeof n=="string"&&/^\/works\/OL\d+W$/.test(n),Q=n=>typeof n=="string"&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/.test(n),Tn=(n,t)=>Array.isArray(n)?n.filter(e=>typeof e=="string").slice(0,t):[];function Ee(n){return!n||!Nn(n.key)?null:{source:"ol",uid:"ol:"+n.key,key:n.key,title:typeof n.title=="string"&&n.title.trim()?n.title.trim():"—",authors:Tn(n.author_name,4),year:Number.isInteger(n.first_publish_year)?n.first_publish_year:null,coverId:Number.isInteger(n.cover_i)&&n.cover_i>0?n.cover_i:null,subjects:Tn(n.subject,14),languages:Tn(n.language,12).filter(t=>/^[a-z]{3}$/.test(t)),editionCount:Number.isInteger(n.edition_count)?n.edition_count:null,pages:Number.isInteger(n.number_of_pages_median)?n.number_of_pages_median:null,access:Fr.includes(n.ebook_access)?n.ebook_access:"no_ebook",ia:Tn(n.ia,3).filter(Q)}}function Br(n){return typeof n=="string"?n:n&&typeof n=="object"&&typeof n.value=="string"?n.value:""}function Ae(n,t){let e=n&&typeof n=="object"?n:{},a=e.type&&e.type.key==="/type/redirect"&&Nn(e.location);return{key:t,title:typeof e.title=="string"?e.title:"",description:Br(e.description).trim(),subjects:Tn(e.subjects,20),covers:Array.isArray(e.covers)?e.covers.filter(i=>Number.isInteger(i)&&i>0):[],firstPublishDate:typeof e.first_publish_date=="string"?e.first_publish_date:"",redirect:a?e.location:null}}var Nr=2e3,Rr=1.414,Rt=n=>({ru:String(n&&n.ru||""),uz:String(n&&(n.uz||n.ru)||"")}),Te=n=>typeof n=="string"&&/^books\/(?:pdf\/)?[A-Za-z0-9._-]+\.pdf$/.test(n),Ta=n=>typeof n=="string"&&(/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(n)||/^books\/(?:covers|pages)\/[a-z0-9-]+(?:\/\d+)?\.(?:jpg|png|webp)$/.test(n)),Dr=n=>typeof n=="string"&&/^books\/pages\/[a-z0-9-]+$/.test(n);function _r(n){return{source:"local",uid:"local:"+n.id,id:n.id,genre:String(n.genre||""),type:tt.includes(n.type)?n.type:"guide",subjects:Tn(n.subjects,20),level:n.level==="mid"?"mid":"beg",year:Number.isInteger(n.year)?n.year:null,languages:Tn(n.languages,5),title:Rt(n.title),author:Rt(n.author),description:Rt(n.description),publisher:typeof n.publisher=="string"?n.publisher:"",added:typeof n.added=="string"?n.added:""}}function Ur(n){let t=Number.isInteger(n.pageCount)&&n.pageCount>0?Math.min(n.pageCount,Nr):0,e=Array.isArray(n.pageImages)&&n.pageImages.length===t&&n.pageImages.every(Ta)?n.pageImages:null;return{format:"pdf",pdf:Te(n.pdf)?n.pdf:null,cover:Ta(n.cover)?n.cover:null,pagesDir:Dr(n.pagesDir)?n.pagesDir:null,pageImages:e,pageCount:t,ratios:Array.from({length:t},(a,i)=>{let r=Array.isArray(n.ratios)?Number(n.ratios[i]):NaN;return Number.isFinite(r)&&r>.2&&r<5?r:Rr}),fragment:!!n.fragment,chapters:[]}}function Kr(n){let t=Array.isArray(n.chapters)?n.chapters:[];return{format:"text",pdf:{ru:Te(n.pdf&&n.pdf.ru)?n.pdf.ru:null,uz:Te(n.pdf&&n.pdf.uz)?n.pdf.uz:null},cover:null,chapters:t.map(e=>({title:Rt(e.title),content:{ru:Array.isArray(e.content&&e.content.ru)?e.content.ru:[],uz:Array.isArray(e.content&&e.content.uz)?e.content.uz:[]}}))}}function Gr(n){return n.format==="pdf"?!!n.pdf||n.pageCount>0&&!!(n.pagesDir||n.pageImages):n.chapters.length>0}function Vr(n){if(!n||typeof n.id!="string"||!/^[a-z0-9-]+$/.test(n.id))return null;let t=n.format==="pdf"?Ur(n):Kr(n),e={..._r(n),...t};return Gr(e)?e:null}var Yr=(n=Le)=>(Array.isArray(n)?n:[]).map(Vr).filter(Boolean),Dt=[];function ja(n=Le){return Dt=Yr(n),Dt}var V=()=>Dt,_t=n=>Dt.find(t=>t.id===n)||null,Ia=(n=Aa)=>n&&typeof n=="object"?n:{};var Wr={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","`":"&#96;"};function s(n){return n==null?"":String(n).replace(/[&<>"'`]/g,t=>Wr[t])}var Xr=n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function Ut(n,t){let e=String(n??""),a=String(t||"").toLowerCase().split(/\s+/).filter(r=>r.length>1).map(Xr);if(!a.length)return s(e);let i=new RegExp("("+a.join("|")+")","gi");return e.split(i).map((r,l)=>l%2?"<mark>"+s(r)+"</mark>":s(r)).join("")}var Ca={а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ё:"yo",ж:"j",з:"z",и:"i",й:"y",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"x",ц:"ts",ч:"ch",ш:"sh",щ:"sh",ъ:"",ы:"i",ь:"",э:"e",ю:"yu",я:"ya",ў:"o",қ:"k",ғ:"g",ҳ:"h",і:"i",ә:"a",ө:"o",ү:"u",ң:"n"},Qr=[[/kh/g,"x"],[/zh/g,"j"],[/q/g,"k"],[/w/g,"v"],[/ä/g,"a"],[/ö/g,"o"],[/ü/g,"u"],[/ß/g,"ss"],[/[éèê]/g,"e"]],Jr=["iyami","yami","ami","iyax","yax","ogo","ego","omu","emu","iye","iya","iyu","uyu","aya","yaya","iy","yy","oy","ey","ov","ev","om","em","am","im","ix","ax","ie","ye","ya","yu","oe","ee","a","e","i","o","u","y"],Pa=4,Kt=/[\p{L}\p{N}][\p{L}\p{N}'ʻ’ʼ`]*/gu;function Gt(n){let t=n.toLowerCase().replace(/['ʻ’ʼ`‘]/g,""),e="";for(let a of t)e+=Ca[a]!==void 0?Ca[a]:a;for(let[a,i]of Qr)e=e.replace(a,i);return e}function Zr(n){if(n.length<Pa+1||/^\d+$/.test(n))return n;for(let t of Jr)if(n.endsWith(t)&&n.length-t.length>=Pa)return n.slice(0,-t.length);return n}var at=n=>Zr(Gt(n)),Vt=n=>String(n||"").match(Kt)||[];function je(n,t,e){if(Math.abs(n.length-t.length)>e)return e+1;let a=Array.from({length:t.length+1},(i,r)=>r);for(let i=1;i<=n.length;i++){let r=[i],l=i;for(let c=1;c<=t.length;c++){let q=n[i-1]===t[c-1]?0:1;r[c]=Math.min(a[c]+1,r[c-1]+1,a[c-1]+q),r[c]<l&&(l=r[c])}if(l>e)return e+1;a=r}return a[t.length]}var no=[10,6,4,3,2,1],Oa=5,Ha={all:[0,1,2,3,4,5],title:[0],author:[1],subject:[2]},vt={exact:1,prefix:.85,truncated:.8,typo1:.6,typo2:.4},to=8;function eo(){let n=[],t=new Map,e=[],a=new Map,i=new Map,r=new Map;function l(d,y,k,h){if(!d)return;let w=t.get(d);w||t.set(d,w=[]);let L=w[w.length-1];L&&L[0]===y&&L[1]===k&&L[2]===h||w.push([y,k,h])}function c(d,y,k,h=0){for(let w of Vt(d)){if(w.length<2)continue;let L=at(w);l(L,y,k,h),a.has(L)||a.set(L,w.toLowerCase())}}function q(d,y){return d.format==="pdf"?Array.isArray(y[d.id])?y[d.id].map(String):[]:d.chapters.map(k=>[k.title.ru,k.title.uz].concat(k.content.ru,k.content.uz).filter(h=>typeof h=="string").join(`
`))}function I(d,y={},k=()=>""){n=d,t=new Map,a=new Map,r=new Map,d.forEach((h,w)=>{c(`${h.title.ru} ${h.title.uz}`,w,0),c(`${h.author.ru} ${h.author.uz}`,w,1),c(k(h),w,2),c(h.publisher||"",w,3),c(`${h.description.ru} ${h.description.uz}`,w,4);let L=q(h,y);r.set(h.id,L),L.forEach((O,H)=>c(O,w,Oa,H+1))}),e=Array.from(t.keys()),i=new Map(e.map(h=>[h,t.get(h).length]))}function M(d){let y=new Map;t.has(d)&&y.set(d,vt.exact);let k=d.length>=8?2:d.length>=4?1:0;for(let h of e)if(!y.has(h)){if(d.length>=3&&h.startsWith(d))y.set(h,vt.prefix);else if(h.length>=4&&d.startsWith(h)&&d.length-h.length<=2)y.set(h,vt.truncated);else if(k&&Math.abs(h.length-d.length)<=k&&h[0]===d[0]){let w=je(d,h,k),L=Math.abs(h.length-d.length)<=1&&h.slice(0,2)===d.slice(0,2);w<=k&&(w===1||L)&&y.set(h,w===1?vt.typo1:vt.typo2)}}return y}function S(d){let y=new Set;return Vt(d).map(at).filter(k=>k.length>=2&&!y.has(k)&&y.add(k))}function p(d,y,k){let h=new Map;for(let[w,L]of M(d)){let O=!1;for(let[H,D,G]of t.get(w)){if(!y.has(D))continue;O=!0;let Y=h.get(H);Y||h.set(H,Y={best:0,pages:new Set,fields:new Set}),Y.best=Math.max(Y.best,no[D]*L),Y.fields.add(D),D===Oa&&Y.pages.add(G)}O&&k.add(w)}return h}function b(d,y){for(let[k,h]of d){let w=y.get(k);if(!w){d.delete(k);continue}h.best+=w.best,w.fields.forEach(O=>h.fields.add(O));let L=new Set([...h.pages].filter(O=>w.pages.has(O)));h.pages=L.size?L:new Set([...h.pages,...w.pages])}}function $(d,{field:y="all"}={}){let k=S(d),h=new Set(Ha[y]||Ha.all),w=new Set;if(!k.length)return{results:new Map,matched:w,terms:k};let L=null;for(let D of k){let G=p(D,h,w);L?b(L,G):L=G}let O=new Map,H=Gt(d.trim());for(let[D,G]of L){let Y=n[D],Ln=Gt(`${Y.title.ru} ${Y.title.uz}`).includes(H)?to:0;O.set(Y.id,{score:G.best+Ln+Math.min(1,G.pages.size*.2),pages:[...G.pages].sort((En,qn)=>En-qn),fields:G.fields})}return{results:O,matched:w,terms:k}}function P(d,y){let k=String(d??"");if(!y||!y.size)return s(k);let h="",w=0;for(let L of k.matchAll(Kt))h+=s(k.slice(w,L.index)),h+=y.has(at(L[0]))?`<mark>${s(L[0])}</mark>`:s(L[0]),w=L.index+L[0].length;return h+s(k.slice(w))}function T(d,y,k,h=170){let w=String((r.get(d)||[])[y-1]||"").replace(/\s*\n\s*/g," · ");if(!w)return"";let L=-1;for(let D of w.matchAll(Kt))if(k.has(at(D[0]))){L=D.index;break}if(L===-1)return P(w.slice(0,h),k);let O=Math.max(0,L-50),H=w.slice(O,O+h);return O>0&&(H="…"+H.replace(/^\S*\s/,"")),O+h<w.length&&(H=H.replace(/\s\S*$/,"")+"…"),P(H,k)}function f(d){let y=!1,k=Vt(d).map(h=>{let w=at(h);if(t.has(w)||w.length<3)return h;let L=null,O=1/0;for(let H of e){if(Math.abs(H.length-w.length)>2)continue;let D=je(w,H,2);if(D>2)continue;let G=D*1e3-i.get(H);G<O&&(O=G,L=H)}return L?(y=!0,a.get(L)||h):h});return y?k.join(" "):null}return{build:I,search:$,markup:P,snippet:T,suggest:f}}var Z=eo();var ao=new Set(["offline","timeout","network","rateLimited","server","notFound","http","parse","badKey","aborted","unknown"]),U=class extends Error{constructor(t,e=0){let a=ao.has(t)?t:"unknown";super(`Open Library: ${a}${e?` (HTTP ${e})`:""}`),this.name="ApiError",this.code=a,this.status=e}},it=()=>new U("aborted"),sn=n=>!!n&&(n.code==="aborted"||n.name==="AbortError");function Fa(n){return n===404?new U("notFound",n):n===429?new U("rateLimited",n):n>=500?new U("server",n):new U("http",n)}var kt="spbu-ol:v1:";var Rn=new Map;function Ie(n,t){Rn.delete(n),Rn.set(n,t),Rn.size>150&&Rn.delete(Rn.keys().next().value)}function io(n,t=Date.now()){if(Rn.has(n)){let e=Rn.get(n);return Ie(n,e),e}try{let e=sessionStorage.getItem(kt+n);if(e){let a=JSON.parse(e);if(a&&t-a.t<18e5)return Ie(n,a.v),a.v;sessionStorage.removeItem(kt+n)}}catch{}}function ro(){try{for(let n=sessionStorage.length-1;n>=0;n--){let t=sessionStorage.key(n);t&&t.startsWith(kt)&&sessionStorage.removeItem(t)}}catch{}}function oo(n,t){Ie(n,t);let e=JSON.stringify({t:Date.now(),v:t});try{sessionStorage.setItem(kt+n,e)}catch{try{ro(),sessionStorage.setItem(kt+n,e)}catch{}}}async function Yt(n,t){let e=io(n);if(e!==void 0)return e;let a=await t();return oo(n,a),a}function Ba(n){let t=[],e=0,a=null;function i(){if(a||!t.length)return;let l=Math.max(0,e+n-Date.now());a=setTimeout(()=>{a=null;let c=t.shift();c&&(e=Date.now(),c.release()),i()},l)}function r(l){return new Promise((c,q)=>{if(l.aborted){q(it());return}let I={},M=()=>{let S=t.indexOf(I);S!==-1&&t.splice(S,1),q(it())};I.release=()=>{l.removeEventListener("abort",M),c()},l.addEventListener("abort",M,{once:!0}),t.push(I),i()})}return{acquire:r,size:()=>t.length}}var so=1e4;async function lo(n,t,e){if(await n.acquire(e),navigator.onLine===!1)throw new U("offline");let a=new AbortController,i=!1,r=setTimeout(()=>{i=!0,a.abort()},so),l=()=>a.abort();e.addEventListener("abort",l,{once:!0});let c=()=>i?new U("timeout"):e.aborted?it():null;try{let q=await fetch(t,{signal:a.signal,headers:{Accept:"application/json"},credentials:"omit",mode:"cors"});if(!q.ok)throw Fa(q.status);try{return await q.json()}catch{throw c()||new U("parse")}}catch(q){throw q instanceof U?q:c()||new U(navigator.onLine===!1?"offline":"network")}finally{clearTimeout(r),e.removeEventListener("abort",l)}}function co(n,t,e){let a=new AbortController,i={controller:a,users:0,promise:null};return i.promise=lo(n,e,a.signal).finally(()=>{t.get(e)===i&&t.delete(e)}),i.promise.catch(()=>{}),t.set(e,i),i}function uo(n,t,e,a){let i=t.get(e)||co(n,t,e);return i.users+=1,new Promise((r,l)=>{let c=!1,q=(M,S)=>{c||(c=!0,a&&a.removeEventListener("abort",I),M(S))};function I(){c||(i.users-=1,i.users<=0&&(t.get(e)===i&&t.delete(e),i.controller.abort()),q(l,it()))}if(a){if(a.aborted){I();return}a.addEventListener("abort",I,{once:!0})}i.promise.then(M=>q(r,M),M=>q(l,M))})}function Ce(n){let t=Ba(n),e=new Map;return(a,i)=>uo(t,e,a,i)}var Na=Ce(1e3);function mn(n){return String(n||"").replace(/[+\-&|!(){}[\]^"~*?:\\/]/g," ").replace(/\s+/g," ").trim().slice(0,150)}var Pe=n=>'"'+mn(n)+'"';function Ra(n){let t=[],e=mn(n.q);e&&t.push(e),mn(n.title)&&t.push("title:"+Pe(n.title)),mn(n.author)&&t.push("author:"+Pe(n.author)),[].concat(n.subject||[]).filter(r=>mn(r)).forEach(r=>t.push("subject:"+Pe(r))),/^[a-z]{3}$/.test(n.language||"")&&t.push("language:"+n.language),n.fullOnly&&t.push("ebook_access:public");let a=Number.isInteger(n.yearFrom)?n.yearFrom:null,i=Number.isInteger(n.yearTo)?n.yearTo:null;return(a!==null||i!==null)&&t.push(`first_publish_year:[${a??"*"} TO ${i??"*"}]`),t.join(" ")}var rt="https://openlibrary.org",mo="https://covers.openlibrary.org/b/id/",Oe="https://archive.org",fo=new Set(["new","old","title"]),Da=["key","title","author_name","first_publish_year","cover_i","subject","language","edition_count","ebook_access","ia","number_of_pages_median"].join(","),Wt=(n,t,e)=>Yt(n,async()=>e(await Na(n,t)));async function He(n={},{signal:t}={}){let e=Ra(n),a=et(n.page,1,500,1),i=et(n.limit,1,100,20);if(!e)return{numFound:0,page:a,limit:i,docs:[]};let r=new URL("/search.json",rt);return r.searchParams.set("q",e),r.searchParams.set("fields",Da),r.searchParams.set("limit",String(i)),r.searchParams.set("page",String(a)),fo.has(n.sort)&&r.searchParams.set("sort",n.sort),/^[a-z]{2}$/.test(n.uiLang||"")&&r.searchParams.set("lang",n.uiLang),Wt(r.toString(),t||new AbortController().signal,l=>{if(!l||!Array.isArray(l.docs))throw new U("parse");let c=Number(l.numFound??l.num_found??0);return{numFound:Number.isFinite(c)?c:0,page:a,limit:i,docs:l.docs.map(Ee).filter(Boolean)}})}async function _a(n,{signal:t}={}){if(!Nn(n))throw new U("badKey");let e=t||new AbortController().signal,a=await Wt(`${rt}${n}.json`,e,i=>Ae(i,n));return a.redirect&&a.redirect!==n?{...await Wt(`${rt}${a.redirect}.json`,e,r=>Ae(r,a.redirect)),key:n}:a}function Ua(n,t="M"){let e=["S","M","L"].includes(t)?t:"M";return Number.isInteger(n)&&n>0?`${mo}${n}-${e}.jpg`:null}function jn(n){if(!Q(n))return null;let t=encodeURIComponent(n);return{embed:`${Oe}/embed/${t}`,pdf:`${Oe}/download/${t}/${t}.pdf`,details:`${Oe}/details/${t}`}}var Xt=n=>Nn(n)?rt+n:rt;async function Ka(n,{signal:t}={}){if(!Nn(n))throw new U("badKey");let e=new URL("/search.json",rt);return e.searchParams.set("q",`key:"${n}"`),e.searchParams.set("fields",Da),e.searchParams.set("limit","1"),Wt(e.toString(),t||new AbortController().signal,a=>{let i=a&&Array.isArray(a.docs)?a.docs.map(Ee).find(Boolean):null;return i&&i.key===n?i:null})}var Be={rus:"Russian",uzb:"Uzbek",eng:"English",ger:"German"},ho="mediatype:texts AND NOT collection:(inlibrary OR printdisabled OR lendinglibrary)",po={new:"year desc",old:"year asc",title:"titleSorter asc"},go="downloads desc",Fe=n=>'"'+mn(n)+'"';function bo(n){if(!/^[a-z]{3}$/.test(n||""))return"";let t=Be[n];return t?`language:(${n} OR ${t})`:`language:${n}`}function yo(n){let t=[],e=mn(n.q);e&&t.push(`(title:(${e}) OR creator:(${e}) OR subject:(${e}))`),mn(n.title)&&t.push("title:"+Fe(n.title)),mn(n.author)&&t.push("creator:"+Fe(n.author)),[].concat(n.subject||[]).filter(l=>mn(l)).forEach(l=>t.push("subject:"+Fe(l)));let a=bo(n.language);a&&t.push(a);let i=Number.isInteger(n.yearFrom)?n.yearFrom:null,r=Number.isInteger(n.yearTo)?n.yearTo:null;return(i!==null||r!==null)&&t.push(`year:[${i??"*"} TO ${r??"*"}]`),t}function Ga(n={}){let t=yo(n);return t.length?t.concat(ho).join(" AND "):""}var Va=n=>po[n]||go;var vo=4,ko=14,xo=12,qo=1e3,wo=2100,zo=Object.fromEntries(Object.entries(Be).map(([n,t])=>[t.toLowerCase(),n]));function ot(n){return[].concat(n??[]).filter(t=>typeof t=="string").map(t=>t.trim()).filter(Boolean)}var Qt=n=>ot(n)[0]||"",So=n=>[...new Set(ot(n).flatMap(t=>t.split(";").map(e=>e.trim())))].filter(Boolean).slice(0,ko);function Mo(n){let t=ot(n).map(e=>{let a=e.toLowerCase();return zo[a]||(/^[a-z]{3}$/.test(a)?a:null)});return[...new Set(t.filter(Boolean))].slice(0,xo)}function $o(n,t){let e=typeof n=="number"?String(n):Qt(n)||Qt(t),a=/^\s*(\d{4})/.exec(e),i=a?Number(a[1]):NaN;return i>=qo&&i<=wo?i:null}function Lo(n){let t=typeof n=="number"?n:Number.parseInt(Qt(n),10);return Number.isInteger(t)&&t>0?t:null}var Eo={amp:"&",lt:"<",gt:">",quot:'"',"#39":"'",apos:"'",nbsp:" "};function Ao(n){return String(n||"").replace(/<br\s*\/?>/gi,`
`).replace(/<\/(p|div|li|h\d)>/gi,`

`).replace(/<[^>]*>/g,"").replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g,(t,e)=>Eo[e]).replace(/\n{3,}/g,`

`).trim()}function Ne(n){if(!n||!Q(n.identifier))return null;let t=n.identifier;return{source:"ia",uid:"ia:"+t,id:t,title:Qt(n.title)||"—",authors:ot(n.creator).slice(0,vo),year:$o(n.year,n.date),subjects:So(n.subject),languages:Mo(n.language),pages:Lo(n.imagecount),access:"public",ia:[t]}}var To=["inlibrary","printdisabled","lendinglibrary"];function Ya(n,t){let e=n&&typeof n=="object"&&n.metadata;if(!e||typeof e!="object"||!Q(t)||e.mediatype&&e.mediatype!=="texts"||ot(e.collection).some(r=>To.includes(r)))return null;let a=Ne({...e,identifier:t});if(!a)return null;let i=Ao(ot(e.description).join(`

`));return{...a,description:/\p{L}/u.test(i)?i:""}}var Re="https://archive.org",jo=Ce(250),Io=["identifier","title","creator","year","language","subject","imagecount"],Wa=(n,t,e)=>Yt(n,async()=>e(await jo(n,t||new AbortController().signal)));async function De(n={},{signal:t}={}){let e=Ga(n),a=et(n.page,1,500,1),i=et(n.limit,1,100,20);if(!e)return{numFound:0,page:a,limit:i,docs:[]};let r=new URL("/advancedsearch.php",Re);return r.searchParams.set("q",e),Io.forEach(l=>r.searchParams.append("fl[]",l)),r.searchParams.set("sort[]",Va(n.sort)),r.searchParams.set("rows",String(i)),r.searchParams.set("page",String(a)),r.searchParams.set("output","json"),Wa(r.toString(),t,l=>{let c=l&&l.response;if(!c||!Array.isArray(c.docs))throw new U("parse");let q=Number(c.numFound);return{numFound:Number.isFinite(q)?q:0,page:a,limit:i,docs:c.docs.map(Ne).filter(Boolean)}})}async function _e(n,{signal:t}={}){if(!Q(n))throw new U("badKey");let e=`${Re}/metadata/${encodeURIComponent(n)}`;return Wa(e,t,a=>Ya(a,n))}var Xa=n=>Q(n)?`${Re}/services/img/${encodeURIComponent(n)}`:null;var Qa="eb-progress",K={all(){let n=R.get(Qa,{});return n&&typeof n=="object"?n:{}},get(n){return this.all()[n]||null},save(n,t,e){let a=this.all(),i=a[n]||{max:-1,last:0};a[n]={max:Math.max(i.max,t),last:t,total:e,at:Date.now()},R.set(Qa,a)},percent(n){let t=this.get(n.id);if(!t)return 0;let e=n.format==="pdf"?t.max/Math.max(1,n.pageCount):(t.max+1)/Math.max(1,n.chapters.length);return Math.min(100,Math.max(0,Math.round(e*100)))}};var Dn=n=>n.source==="local"&&n.format==="pdf",J=n=>n.source==="local"?B(n.title):n.title,st=n=>(n.source==="local"?B(n.author):n.authors.join(", "))||o("meta.noAuthor"),Ue=n=>n.ia&&n.ia[0]||null;function zn(n){return n.source==="local"?"local":n.access==="public"&&Ue(n)?"full":n.access==="borrowable"||n.access==="printdisabled"?"fragment":"none"}function Ja(n,t){let e=i=>N.findIndex(r=>r.id===i);if(n.source==="local")return e(n.genre);if(t){let i=e(t);if(i!==-1)return i}let a=(n.subjects||[]).map(i=>i.toLowerCase());return N.findIndex(i=>[i.subject].concat(i.subs).some(r=>a.includes(r)))}function In(n){return n.pdf?typeof n.pdf=="string"?n.pdf:n.pdf[rn()]||n.pdf.ru:null}function Sn(n,t){let e=K.get(n.id),a=n.format==="pdf"?1:0,i=t!==void 0?t:e?e.last:a;return`#/read/local/${encodeURIComponent(n.id)}/${i}`}var _n=(n,t)=>n.pageImages?n.pageImages[t-1]:n.pagesDir?`${n.pagesDir}/${t}.jpg`:null,xt=n=>!!(n.pageImages||n.pagesDir),ln=(n,t)=>o(n.format==="pdf"?"hit.page":"hit.chapter",{n:t}),Jt=(n,t)=>n.format==="pdf"?t:t-1;function lt(n){return n.source==="ol"?`#/book/ol/${encodeURIComponent(n.key.replace("/works/",""))}`:`#/book/${n.source==="ia"?"ia":"local"}/${encodeURIComponent(n.id)}`}var Po=["#5b4322","#25405c","#2f4f45"],Oo="#4a4038",Ho=300,Za=1800;function Fo(n){let t=Number.isInteger(n)&&n>0?Math.min(n,Za):Ho;return Number((.05+.33*Math.sqrt(t/Za)).toFixed(3))}function Bo(n){let t=String(n||"").split(":")[0].trim(),e=t.split(/\s+/);return e.length>7?`${e.slice(0,7).join(" ")}…`:t}function No(n){let t=Math.max(...n.split(/\s+/).map(e=>e.length),1);return Math.min(n.length>44?8.8:10.4,98/t).toFixed(1)}function Ro(n){return n.source!=="local"?n.pages:n.format==="pdf"?null:n.chapters.length*40}function Do(n,t){return n.source==="ol"?Ua(n.coverId,t):n.source==="ia"?Xa(n.id):n.cover||null}function yn(n,{size:t="M",hint:e=""}={}){let a=Ja(n,e),i=Po[a]||Oo,r=Bo(J(n)),l=n.source==="local"?B(n.author):n.authors[0]||"",c=Do(n,t),q=c?`<img class="cv-img" src="${s(c)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`:"";return`<span class="volume-box" aria-hidden="true">
      <span class="volume" style="--depth:${Fo(Ro(n))};--c:${i}">
        <span class="cover${c?" cover-scan":""}">
          <span class="cv-label"><span class="cv-title" style="font-size:${No(r)}cqw">${s(r)}</span><span class="cv-author">${s(l)}</span></span>
          ${q}
        </span>
        <span class="edge edge-pages"></span><span class="edge edge-top"></span><span class="edge edge-spine"></span>
      </span>
    </span>`}function ni(){let n=t=>t instanceof HTMLImageElement&&t.classList.contains("cv-img");document.addEventListener("error",t=>{n(t.target)&&t.target.remove()},!0),document.addEventListener("load",t=>{n(t.target)&&t.target.naturalWidth<10&&t.target.remove()},!0)}var ti=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null,_o=()=>!!(ti&&ti.matches);function qt(n){if(!document.startViewTransition||_o()){n();return}document.startViewTransition(n)}var Uo="book-cover",ct=null;function wt(n){ct&&ct!==n&&(ct.style.viewTransitionName=""),ct=n||null,ct&&(ct.style.viewTransitionName=Uo)}function ei(){document.addEventListener("click",n=>{let t=n.target.closest(".bcard-title a");t&&wt(t.closest(".bcard").querySelector(".volume-box"))},!0)}var A=(n,t="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${t}>${n}</svg>`,j={search:A('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),chart:A('<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-7"/><path d="M15 7h5v5"/>'),code:A('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>'),scale:A('<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>'),file:A('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5"/>'),book:A('<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>'),flask:A('<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>'),globe:A('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),brain:A('<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h0a3 3 0 0 1-3-3"/>'),palette:A('<path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A4.6 4.6 0 0 0 21 9.8C21 6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>'),heart:A('<path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>'),cpu:A('<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/>'),grid:A('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),home:A('<path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),phone:A('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>'),pin:A('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),mail:A('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),clock:A('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),layers:A('<path d="M12 2l10 6-10 6L2 8z"/><path d="M2 16l10 6 10-6"/>'),calendar:A('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>'),download:A('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>'),external:A('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),arrow:A('<path d="M5 12h14M13 6l6 6-6 6"/>'),arrowL:A('<path d="M19 12H5M11 6l-6 6 6 6"/>'),chevL:A('<path d="M15 18l-6-6 6-6"/>'),chevR:A('<path d="M9 18l6-6-6-6"/>'),close:A('<path d="M18 6L6 18M6 6l12 12"/>'),filter:A('<path d="M4 6h16M7 12h10M10 18h4"/>'),check:A('<path d="M5 12l5 5L20 7"/>'),bookmark:A('<path d="M7 4.5h10v15l-5-3.6-5 3.6z"/>'),lock:A('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),info:A('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),alert:A('<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'),wifiOff:A('<path d="M2 2l20 20M8.5 16.4a5 5 0 0 1 7 0M5 12.9a10 10 0 0 1 5.2-2.7M19 12.9a10 10 0 0 0-2.2-1.6M1.4 9a15 15 0 0 1 4.3-2.6M22.6 9A15 15 0 0 0 11 5M12 20h.01"/>'),refresh:A('<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>'),list:A('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),medal:A('<circle cx="12" cy="15" r="6"/><path d="M8.5 10L6 2h4l2 5 2-5h4l-2.5 8"/>'),target:A('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),diploma:A('<path d="M22 10L12 5 2 10l10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>'),portico:A('<path d="M3 9l9-5 9 5M4 9h16M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 21h18M4 18h16"/>'),dome:A('<path d="M5 21V12a7 7 0 0 1 14 0v9M3 21h18M12 3v2M9.5 21v-4a2.5 2.5 0 0 1 5 0v4M5 12h14"/>'),city:A('<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6M9 11h.01M15 11h.01"/>'),swipe:A('<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>'),minus:A('<path d="M5 12h14"/>'),plus:A('<path d="M12 5v14M5 12h14"/>'),expand:A('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),camera:A('<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>')};function Cn(n){let t=n&&n.querySelector(".hs-track");if(!t||t.dataset.hsReady)return;t.dataset.hsReady="1";let e=n.querySelector('[data-hs="prev"]'),a=n.querySelector('[data-hs="next"]'),i=()=>{let M=t.scrollWidth-t.clientWidth,S=t.scrollLeft<=2,p=t.scrollLeft>=M-2;n.classList.toggle("can-left",M>2&&!S),n.classList.toggle("can-right",M>2&&!p),e&&(e.disabled=S),a&&(a.disabled=p||M<=2)};t.addEventListener("scroll",i,{passive:!0}),"ResizeObserver"in window&&new ResizeObserver(i).observe(t),window.addEventListener("load",i),i();let r=null,l=()=>{t.style.scrollSnapType="none",clearTimeout(r),r=setTimeout(()=>{t.style.scrollSnapType=""},220)};t.addEventListener("wheel",M=>{if(M.ctrlKey||Math.abs(M.deltaX)>=Math.abs(M.deltaY))return;let S=t.scrollWidth-t.clientWidth;if(S<=2)return;let p=M.deltaY>0;if(p&&t.scrollLeft>=S-1||!p&&t.scrollLeft<=1)return;M.preventDefault(),l();let b=M.deltaMode===1?M.deltaY*40:M.deltaY;t.scrollLeft+=b*1.15},{passive:!1});let c=null;t.addEventListener("pointerdown",M=>{M.pointerType!=="mouse"||M.button!==0||(c={x:M.clientX,left:t.scrollLeft,moved:!1,id:M.pointerId})}),t.addEventListener("pointermove",M=>{if(!c)return;let S=M.clientX-c.x;if(!c.moved&&Math.abs(S)>6){c.moved=!0;try{t.setPointerCapture(c.id)}catch{}t.classList.add("dragging"),t.style.scrollSnapType="none"}c.moved&&(t.scrollLeft=c.left-S)});let q=()=>{if(!c)return;let M=c.moved;c=null,t.classList.remove("dragging"),t.style.scrollSnapType="",M&&(t.dataset.justDragged="1",setTimeout(()=>{delete t.dataset.justDragged},60))};t.addEventListener("pointerup",q),t.addEventListener("pointercancel",q),t.addEventListener("click",M=>{t.dataset.justDragged&&(M.preventDefault(),M.stopPropagation())},!0),t.addEventListener("dragstart",M=>M.preventDefault());let I=M=>t.scrollBy({left:M*Math.max(240,t.clientWidth*.8),behavior:"smooth"});e&&e.addEventListener("click",()=>I(-1)),a&&a.addEventListener("click",()=>I(1))}var ut=n=>`<button type="button" class="hs-btn" data-hs="${n}" aria-label="${s(o("hs."+n))}">${n==="prev"?j.chevL:j.chevR}</button>`;function Zt(n,t){let e=null,a=[];function i(...r){a=r,clearTimeout(e),e=setTimeout(()=>{e=null,n(...a)},t)}return i.cancel=()=>{clearTimeout(e),e=null},i}var Ko=["all","title","author","subject"],Go=["","new","old","title"],Ke=["","local","ol","ia"],nn=Object.freeze({genre:"",sub:"",q:"",field:"all",lang:"",from:null,to:null,full:gn.defaultFullOnly,sort:"",src:"",type:""});function ne(n,t=new Date().getFullYear()){let e=Number.parseInt(n,10);return Number.isInteger(e)&&e>=gn.minYear&&e<=t+1?e:null}var Vo=(n,t)=>n==null?t:!(n===!1||n==="0"||n==="false");function Pn(n={}){let t=N.find(a=>a.id===n.genre),e={genre:t?t.id:"",sub:t&&t.subs.includes(n.sub)?n.sub:"",q:String(n.q||"").replace(/\s+/g," ").trim().slice(0,120),field:Ko.includes(n.field)?n.field:"all",lang:nt.some(a=>a.code===n.lang)?n.lang:"",from:ne(n.from),to:ne(n.to),full:Vo(n.full,nn.full),sort:Go.includes(n.sort)?n.sort:"",src:Ke.includes(n.src)?n.src:"",type:tt.includes(n.type)?n.type:""};return e.from&&e.to&&e.from>e.to&&([e.from,e.to]=[e.to,e.from]),(e.src==="ol"||e.src==="ia")&&(e.type=""),e}var zt=n=>JSON.stringify(n),fn=n=>n.q.length>=gn.minQueryLength?n.q:"",On=n=>n.src!=="local"&&!n.type,vn=n=>On(n)&&n.src!=="ia",ai=n=>n.src===""||n.src==="local";function tn(n={}){let t=Pn({...nn,...n}),e=new URLSearchParams;t.q&&e.set("q",t.q),t.field!=="all"&&e.set("field",t.field),t.sub&&e.set("sub",t.sub),t.src&&e.set("src",t.src),t.type&&e.set("type",t.type),t.lang&&e.set("lang",t.lang),t.from&&e.set("from",String(t.from)),t.to&&e.set("to",String(t.to)),t.full!==nn.full&&e.set("full",t.full?"1":"0"),t.sort&&e.set("sort",t.sort);let a=e.toString();return(t.genre?`#/genre/${t.genre}`:"#/books")+(a?"?"+a:"")}function ii(n,t){return Pn({genre:n[0]==="genre"?n[1]:"",q:t.get("q"),field:t.get("field"),sub:t.get("sub"),lang:t.get("lang"),from:t.get("from"),to:t.get("to"),sort:t.get("sort"),src:t.get("src"),type:t.get("type"),full:t.has("full")?t.get("full"):void 0})}function dt(n,t=1,e=gn.pageSize){let a=N.find(c=>c.id===n.genre),i=a?[n.sub||a.subject]:[],r={page:t,limit:e,language:n.lang,fullOnly:n.full,yearFrom:n.from,yearTo:n.to,sort:n.sort,subject:i},l=fn(n);return l&&(n.field==="title"?r.title=l:n.field==="author"?r.author=l:n.field==="subject"?r.subject=i.concat(l):r.q=l),r}var Ge=new Map;function te(n){return Ge.set(n.uid,n),n.uid}var ee=n=>Ge.get(n);function ri(n){for(let t of Ge.values())if(t.ia&&t.ia.includes(n))return t;return null}var oi={local:{cls:"b-local",icon:"book",key:"badge.local"},full:{cls:"b-full",icon:"check",key:"badge.full"},fragment:{cls:"b-fragment",icon:"lock",key:"badge.fragment"},none:{cls:"b-none",icon:"",key:"badge.none"}};function si(n){let t=oi[n]||oi.none;return`<span class="badge ${t.cls}">${t.icon?j[t.icon]:""}${s(o(t.key))}</span>`}var Ve='target="_blank" rel="noopener noreferrer"',Un=(n,t,e,a,i)=>`<a class="btn ${n}" href="${s(t)}" ${e}>${a}<span>${s(i)}</span></a>`;function Yo(n){let e=K.get(n.id)&&K.percent(n)<100?o("act.continue"):o("act.read"),a=Un("btn-red",Sn(n),"",j.book,e),i=In(n);return i&&(a+=Un("btn-outline",i,"download",j.download,o("act.pdf")),Dn(n)&&(a+=Un("btn-ghost",i,'target="_blank" rel="noopener"',j.external,o("act.openPdf")))),a}function Wo(n){let t=Ue(n),e=Un("btn-red",`#/read/ia/${encodeURIComponent(t)}`,"",j.book,o("act.readFree")),a=jn(t);return a?n.source==="ia"?e+Un("btn-outline",a.details,Ve,j.external,o("act.archive")):e+Un("btn-outline",a.pdf,Ve,j.download,o("act.pdf")):e}function li(n){let t=zn(n);if(t==="local")return Yo(n);if(t==="full")return Wo(n);let e=o(t==="fragment"?"act.fragment":"act.ol");return Un("btn-outline",Xt(n.key),Ve,j.external,e)}var mt=gn.minQueryLength;function ci(n){let t=ee(n);t&&(location.hash=lt(t))}function Xo(n,t,e,a,i){let r=i&&i.context.get(n.uid),l=[st(n),n.year,r&&r.pages.length?ln(n,r.pages[0]):""].filter(Boolean).join(" · "),c=n.source==="local"&&i?Z.markup(J(n),i.matched):Ut(J(n),a);return`<div class="sug" role="option" id="${e}-o${t}" data-uid="${s(n.uid)}" aria-selected="false">
      <span class="sug-cover">${yn(n,{size:"S"})}</span>
      <span class="sug-txt"><b>${c}</b><small>${s(l)}</small></span>
      ${si(zn(n))}
    </div>`}function ae(n,t){let e=n.querySelector(".sbox-input"),a=n.querySelector(".sbox-pop"),i=[],r=-1,l=null,c=null,q=()=>e.value.replace(/\s+/g," ").trim(),I=()=>document.activeElement===e;function M(){a.innerHTML&&(a.hidden=!1,e.setAttribute("aria-expanded","true"))}function S(){a.hidden=!0,e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-activedescendant"),r=-1}function p(f){let d=a.querySelectorAll(".sug");d.forEach((y,k)=>y.setAttribute("aria-selected",String(k===f))),r=f,f>=0&&d[f]?(e.setAttribute("aria-activedescendant",d[f].id),d[f].scrollIntoView({block:"nearest"})):e.removeAttribute("aria-activedescendant")}function b(f,d="info"){i=[],a.innerHTML=`<div class="sug-hint" role="status">${j[d]||j.info}<span>${s(f)}</span></div>`,I()&&M()}function $(f,d,y,k=null){if(y===q()){if(c=y,!f.length){let h=k&&k.suggestion;b(h?`${o("search.none")} ${o("search.didYouMean")} «${h}»`:o("search.none"),"search");return}i=f.map(te),a.innerHTML=f.map((h,w)=>Xo(h,w,a.id,y,k)).join("")+`<button type="button" class="sug-all" data-sug="all"><span>${s(o("search.all"))}: ${s(bn(d))}</span>${j.arrow}</button>`,r=-1,I()&&M()}}let T=Zt(()=>{let f=q(),d=f.length>=mt?f:"";d!==l&&(l=d,t.onQuery(d))},gn.debounceMs);return e.addEventListener("input",()=>{let f=q();f?f.length<mt&&b(o("search.min",{n:mt}),"info"):(S(),i=[],c=null),T()}),e.addEventListener("keydown",f=>{if(f.key==="ArrowDown"||f.key==="ArrowUp"){if(!i.length)return;f.preventDefault(),M();let d=f.key==="ArrowDown"?1:-1;p((r+d+i.length)%i.length)}else if(f.key==="Escape"&&!a.hidden)f.preventDefault(),S();else if(f.key==="Enter"&&r>=0&&!a.hidden){f.preventDefault();let d=i[r];S(),ci(d)}}),n.addEventListener("submit",f=>{f.preventDefault(),T.cancel();let d=q();if(d&&d.length<mt){b(o("search.min",{n:mt}),"info"),e.focus();return}S(),l=d,t.onSubmit(d)}),a.addEventListener("mousedown",f=>f.preventDefault()),a.addEventListener("click",f=>{let d=f.target.closest(".sug");d?(S(),ci(d.dataset.uid)):f.target.closest('[data-sug="all"]')&&(S(),l=q(),t.onSubmit(q()))}),n.addEventListener("focusout",()=>{setTimeout(()=>{n.contains(document.activeElement)||S()},0)}),e.addEventListener("focus",()=>{c&&c===q()&&i.length&&M()}),{input:e,showResults:$,showHint:b,showError:f=>b(f,"alert"),hide:S,setLoading:f=>n.classList.toggle("loading",!!f),setValue(f){I()||(e.value=f),l=f.length>=mt?f:""},isFocused:I}}var Ye=new Set,ft={lock(n){Ye.add(n),document.body.style.overflow="hidden"},unlock(n){Ye.delete(n),Ye.size||(document.body.style.overflow="")}};var Qo=Object.freeze({books:[],context:new Map,matched:new Set,suggestion:null});function Jo(n,t){return!(t.genre&&n.genre!==t.genre||t.sub&&!n.subjects.includes(t.sub)||t.type&&n.type!==t.type||t.lang&&!n.languages.includes(t.lang)||t.from&&(!n.year||n.year<t.from)||t.to&&(!n.year||n.year>t.to))}function Zo(n,t,e,a,i){let r=l=>e.results.get(l.id).score;t.sort==="title"?n.sort((l,c)=>a(l).localeCompare(a(c),i)):t.sort==="new"?n.sort((l,c)=>(c.year||0)-(l.year||0)):t.sort==="old"?n.sort((l,c)=>(l.year||9999)-(c.year||9999)):e?n.sort((l,c)=>r(c)-r(l)):n.sort((l,c)=>(c.format==="pdf")-(l.format==="pdf"))}function ie(n,t,e,{titleOf:a=r=>r.title.ru,locale:i="ru"}={}){if(!ai(n))return Qo;let r=fn(n),l=r?e.search(r,{field:n.field}):null,c=t.filter(I=>Jo(I,n)&&(!l||l.results.has(I.id)));Zo(c,n,l,a,i);let q=new Map;return l&&c.forEach(I=>q.set(I.uid,{pages:l.results.get(I.id).pages})),{books:c,context:q,matched:l?l.matched:new Set,suggestion:r&&!c.length?e.suggest(r):null}}var v={},g={state:{...nn},visible:!1,box:null,controller:null,shelvesController:null,shelfObserver:null,shelfData:{},mode:null,results:We()};function We(n={}){return{local:[],ctx:null,docs:[],numFound:0,page:0,exhausted:!1,loading:!1,error:null,loadingMore:!1,moreError:null,remoteUsed:!0,...n}}var re=n=>ie(n,V(),Z,{titleOf:t=>B(t.title),locale:rn()}),St=n=>o(n.src?"src."+n.src:"src.remote");var ui=null;function Xe(n){return[n.lang,n.field!=="all",n.from,n.to,n.full!==nn.full,n.sort,n.sub,n.src,n.type].filter(Boolean).length}var di=n=>V().filter(t=>!n||t.genre===n).length;function oe(n,t,e){n.querySelector(".pick-list").innerHTML=e.map(({value:a,label:i,count:r})=>`<label class="pick-item">
        <input type="radio" name="${t}" value="${s(a)}">
        <span>${s(i)}</span>${r!==void 0?`<span class="pick-n">${r}</span>`:""}
      </label>`).join("")}function ns(){let n=rn();if(ui===n)return;ui=n,oe(v.fGenre,"genre",[{value:"",label:o("genres.all"),count:di("")},...N.map(e=>({value:e.id,label:X(e),count:di(e.id)}))]),oe(v.fSrc,"src",Ke.map(e=>({value:e,label:o("src."+(e||"all"))})));let t=tt.filter(e=>V().some(a=>a.type===e));oe(v.fType,"type",[{value:"",label:o("type.all")},...t.map(e=>({value:e,label:o("type."+e)}))]),oe(v.fLang,"lang",[{value:"",label:o("f.langAll")},...nt.map(e=>({value:e.code,label:e[n]||e.ru}))])}var se=(n,t)=>n.querySelectorAll('input[type="radio"]').forEach(e=>{e.checked=e.value===t});function le(){let n=g.state;ns(),se(v.fGenre,n.genre),se(v.fSrc,n.src),se(v.fType,n.type),se(v.fLang,n.lang),v.fType.disabled=n.src==="ol"||n.src==="ia",v.fField.value=n.field,v.fSort.value=n.sort,v.fFull.checked=n.full,v.fFull.disabled=!vn(n),v.fFull.closest(".switch").classList.toggle("is-disabled",!vn(n)),document.activeElement!==v.fFrom&&(v.fFrom.value=n.from||""),document.activeElement!==v.fTo&&(v.fTo.value=n.to||""),[v.fFrom,v.fTo].forEach(e=>e.setAttribute("aria-invalid","false")),v.fFrom.max=v.fTo.max=String(new Date().getFullYear()+1),(n.field!=="all"||n.from||n.to)&&(v.moreFilters.open=!0);let t=Xe(n);v.fReset.hidden=t===0,v.filtersCount.hidden=t===0,v.filtersCount.textContent=String(t),g.box.setValue(n.q)}function ts(n){if(!n){v.catTitle.textContent=o("cat.title"),v.catDesc.textContent=o("cat.desc"),v.catCrumb.textContent=o("cat.crumb");return}let t=s(X(n));v.catTitle.textContent=X(n),v.catDesc.textContent=yt(`genre.${n.id}.desc`)?o(`genre.${n.id}.desc`):n.subs.map(wn).join(", "),v.catCrumb.innerHTML=`<a href="#/books">${s(o("cat.crumb"))}</a><span aria-hidden="true">/</span><span>${t}</span>`}function es(n,t){if(v.subsRow.hidden=!t,!t)return;let e=(a,i)=>{let r=a?V().filter(l=>l.genre===t.id&&l.subjects.includes(a)).length:0;return`<button type="button" class="chip" data-sub="${s(a)}" aria-pressed="${n.sub===a}">${s(i)}${r?`<span class="chip-n">${r}</span>`:""}</button>`};v.subsStrip.innerHTML=e("",o("sub.all"))+t.subs.map(a=>e(a,wn(a))).join("")}function ce(){let n=g.state,t=N.find(e=>e.id===n.genre);ts(t),es(n,t)}function mi(n,t,e,a){let i=new Set(a?n.docs.map(l=>l.uid):[]),r=t.docs.filter(l=>!i.has(l.uid));return{docs:a?n.docs.concat(r):r,fresh:r,numFound:t.numFound,page:e,exhausted:!r.length}}var fi=n=>!n.exhausted&&n.docs.length<n.numFound&&n.page<500;function as(n,t){let e=new Set(n.docs.flatMap(r=>r.ia||[])),a=t.docs.filter(r=>!e.has(r.id)),i=[];for(let r=0;r<Math.max(n.docs.length,a.length);r++)r<n.docs.length&&i.push(n.docs[r]),r<a.length&&i.push(a[r]);return{numFound:n.numFound+t.numFound,page:n.page,limit:n.limit,docs:i}}var is=n=>({numFound:0,page:n.page||1,limit:n.limit||20,docs:[]});async function Hn(n,t,{signal:e}={}){if(t==="ol")return He(n,{signal:e});if(t==="ia")return De(n,{signal:e});if(t)return is(n);let[a,i]=await Promise.allSettled([He(n,{signal:e}),De(n,{signal:e})]),r=[a,i].filter(c=>c.status==="rejected").map(c=>c.reason),l=r.find(sn);if(l)throw l;if(r.length===2)throw r[0];return r.length?a.status==="fulfilled"?a.value:i.value:as(a.value,i.value)}var hi=new Map,pi=new Set;function ht(n,t){hi=n||new Map,pi=t||new Set}var Mt=n=>hi.get(n)||null,$t=()=>pi;function gi(n,t,e){return n.source==="local"&&Mt(n.uid)?Z.markup(t,$t()):Ut(t,e)}function rs(n){let t=Mt(n.uid);if(!t||!t.pages.length)return"";let e=t.pages[0],a=Z.snippet(n.id,e,$t(),120);return a?`<a class="bcard-hit" href="${s(Sn(n,Jt(n,e)))}"><b>${s(ln(n,e))}</b> ${a}</a>`:""}function os(n){let t=zn(n);return t==="local"?n.format==="pdf"?o("card.localPdf",{n:n.pageCount}):o("card.localText",{n:n.chapters.length}):o("card."+t)}function en(n,{query:t="",hint:e=""}={}){te(n);let a=zn(n)==="local"?K.percent(n):0,i=J(n),r=[st(n),n.year].filter(Boolean).join(", ");return`<article class="bcard" data-uid="${s(n.uid)}">
      <div class="bcard-cover">${yn(n,{hint:e})}</div>
      <h3 class="bcard-title"><a href="${s(lt(n))}">${gi(n,i,t)}</a></h3>
      <p class="bcard-author">${gi(n,r,t)}</p>
      <p class="bcard-access">${s(os(n))}</p>
      ${rs(n)}
      ${a?`<div class="bcard-progress" title="${a}%"><span style="width:${a}%"></span></div>`:""}
    </article>`}function Fn(n){return`<div class="bcard sk-card" aria-hidden="true"><span class="sk sk-cover"></span>
      <span class="sk sk-line w90"></span><span class="sk sk-line w50"></span><span class="sk sk-line w40"></span></div>`.repeat(n)}var ss=n=>`<button type="button" class="btn ${n.primary?"btn-red":"btn-outline"}" ${n.attrs}>${n.icon?j[n.icon]:""}<span>${s(n.label)}</span></button>`;function Kn({icon:n="search",title:t="",text:e="",list:a=[],actions:i=[],extraHtml:r=""}){return`<div class="state" role="status">
      <div class="state-ico">${j[n]||j.info}</div>
      <h3>${s(t)}</h3>
      ${e?`<p>${s(e)}</p>`:""}
      ${r}
      ${a.length?`<ul>${a.map(l=>`<li>${s(l)}</li>`).join("")}</ul>`:""}
      ${i.length?`<div class="state-actions">${i.map(ss).join("")}</div>`:""}
    </div>`}function Mn(n,t,e=""){let a=n==="error";return`<div class="alert${a?" alert-error":""}" role="${a?"alert":"note"}">
      ${a?j.alert:j.info}<div class="alert-body"><span>${s(t)}</span>${e}</div></div>`}var hn=n=>o("err."+(n&&n.code||"unknown"));var ls=6,cs=()=>`<button type="button" class="btn btn-outline btn-sm" data-cat="retry">${j.refresh}<span>${s(o("err.retry"))}</span></button>`;function Qe(n,t,e,a){g.box.showResults(t.slice(0,ls),e,n,a)}function us(n,t){let e=fn(n),a=re(n);ht(a.context,a.matched);let i=On(n);g.mode="grid",g.results=We({local:a.books,ctx:a,loading:i,remoteUsed:i}),pt(),t&&((!i||g.results.local.length)&&Qe(e,a.books,a.books.length,a),i&&g.box.setLoading(!0))}function ds(n,t,e){let a=g.results;if(t){a.loadingMore=!1,a.moreError=n,de();return}a.loading=!1,a.error=n,pt(),e&&(a.local.length?Qe(fn(g.state),a.local,a.local.length,a.ctx):g.box.showError(hn(n)))}async function ue({append:n=!1,fromTyping:t=!1}={}){g.shelvesController&&g.shelvesController.abort(),g.controller&&g.controller.abort();let e=new AbortController;g.controller=e;let a=g.state,i=n?g.results.page+1:1;if(n)g.results.loadingMore=!0,g.results.moreError=null,de();else if(us(a,t),!On(a))return;try{let r=await Hn(dt(a,i),a.src,{signal:e.signal});if(e!==g.controller)return;let l=g.results,c=mi(l,r,i,n);Object.assign(l,c,{loading:!1,loadingMore:!1}),n?hs(c.fresh):pt(),t&&Qe(fn(a),l.local.concat(l.docs),l.local.length+l.numFound,l.ctx)}catch(r){if(sn(r)||e!==g.controller)return;ds(r,n,t)}finally{e===g.controller&&g.box.setLoading(!1)}}function ms(n,t){let e=[];n.full&&vn(n)&&e.push({label:o("empty.fullOff"),attrs:'data-cat="full-off"',primary:!0,icon:"lock"}),Xe(n)&&e.push({label:o("empty.reset"),attrs:'data-cat="reset"',icon:"refresh"});let a=t.ctx&&t.ctx.suggestion,i=a?`<p class="did-you-mean">${s(o("search.didYouMean"))} <button type="button" class="link-btn" data-cat="suggest" data-q="${s(a)}">${s(a)}</button></p>`:"",r=[o("empty.tip1"),o("empty.tipScript"),o("empty.tip2"),o("empty.tip3")];return Kn({icon:"search",title:o("empty.title"),text:o("empty.text"),extraHtml:i,list:r,actions:e})}function fs(n,t,e,a){let i="";if(t.error&&(i+=Mn("error",o("err.partial")+" "+hn(t.error),cs())),vn(n)&&n.full&&t.numFound<gn.pageSize&&!t.error){let c=`<button type="button" class="btn btn-outline btn-sm" data-cat="full-off">${s(o("res.showAll"))}</button>`;i+=Mn("info",o("res.fullNote"),c)}let r=t.remoteUsed?o("res.split",{a:bn(t.local.length),src:St(n),b:bn(t.numFound)}):o("src.local")+(e&&t.local.length?" · "+o("search.inText"):""),l=t.local.concat(t.docs).map(c=>en(c,{query:e,hint:n.genre})).join("");return i+`<div class="res-head"><h2>${s(o("res.found",{n:bn(a)}))}</h2><small>${s(r)}</small></div><div class="books" id="resultsGrid" data-hint="${s(n.genre)}">${l}</div><div class="more" id="moreBox"></div>`}function pt(){g.mode="grid";let n=g.state,t=g.results,e=fn(n),a=t.local.length+t.numFound;v.catBody.setAttribute("aria-busy",String(t.loading));let i="";n.lang==="uzb"&&vn(n)&&(i+=Mn("info",o("res.uzbNote"))),n.type&&n.src!=="local"&&(i+=Mn("info",o("f.typeNote")));let r=t.error&&!t.local.length;if(t.loading){let l=t.local.map(c=>en(c,{query:e,hint:n.genre})).join("");i+=`<div class="res-head"><h2>${s(o("res.searching"))}</h2></div>`,i+=`<div class="books" data-hint="${s(n.genre)}">${l}${Fn(t.local.length?6:10)}</div>`}else r?i+=Kn({icon:t.error.code==="offline"?"wifiOff":"alert",title:o("err.title"),text:hn(t.error),actions:[{label:o("err.retry"),attrs:'data-cat="retry"',primary:!0,icon:"refresh"}]}):a===0?i+=ms(n,t):i+=fs(n,t,e,a);v.catBody.innerHTML=i,!t.loading&&a>0&&!r&&de()}function hs(n){let t=E("#resultsGrid");if(!t){pt();return}let e=t.children.length,a=fn(g.state);t.insertAdjacentHTML("beforeend",n.map(l=>en(l,{query:a,hint:g.state.genre})).join("")),de();let i=t.children[e],r=i&&i.querySelector(".bcard-title button");r&&r.focus({preventScroll:!0})}function de(){let n=E("#moreBox");if(!n)return;let t=g.results,e=t.local.length+t.docs.length,a=t.local.length+t.numFound,i=fi(t),r=a?Math.round(e/a*100):100,l=`<small>${s(o("res.shown",{a:bn(e),b:bn(a)}))}</small>
        <div class="more-bar" aria-hidden="true"><span style="width:${r}%"></span></div>`;if(t.moreError){let q=`<button type="button" class="btn btn-outline btn-sm" data-cat="more">${j.refresh}<span>${s(o("err.retry"))}</span></button>`;l+=Mn("error",hn(t.moreError),q)}else if(i){let q=t.loadingMore?o("res.loadingMore"):o("res.more");l+=`<button type="button" class="btn btn-red" data-cat="more"${t.loadingMore?" disabled":""}>${s(q)}</button>`}n.innerHTML=l;let c=E("#resultsGrid");t.loadingMore?c&&!c.querySelector(".sk-card")&&c.insertAdjacentHTML("beforeend",Fn(4)):c&&c.querySelectorAll(".sk-card").forEach(q=>q.remove())}var ps=4;function gs(n){let t=K.get(n.id),e=K.percent(n),a=n.format==="pdf"?ln(n,t.last||1):B((n.chapters[t.last]||n.chapters[0]).title);return`<a class="cont-item" href="${s(Sn(n))}">${yn(n)}
      <span class="cont-text"><b>${s(B(n.title))}</b><small>${s(a)} · ${e}%</small>
      <span class="bcard-progress"><span style="width:${e}%"></span></span></span></a>`}function me(){let n=V().filter(t=>K.get(t.id)&&K.percent(t)<100).sort((t,e)=>(K.get(e.id).at||0)-(K.get(t.id).at||0)).slice(0,ps);return n.length?`<section class="shelf"><div class="shelf-head"><div class="shelf-title"><h2 id="contTitle">${s(o("cont.title"))}</h2></div></div>
      <div class="cont-row">${n.map(gs).join("")}</div></section>`:""}function bs(n,t,e){let a=re({...t,genre:n.id,sub:""}).books;if(!e&&!a.length)return"";let i=a.length?o("genres.local",{n:a.length}):"",r=a.map(l=>en(l,{hint:n.id})).join("");return`<section class="shelf" data-shelf="${s(n.id)}" data-hint="${s(n.id)}">
          <div class="shelf-head">
            <div class="shelf-title">
              <div><h2>${s(X(n))}</h2><small data-shelf-count>${s(i)}</small></div></div>
            <a class="shelf-link" href="${s(tn({...t,genre:n.id,sub:""}))}">${s(o("shelf.seeAll"))}${j.arrow}</a>
          </div>
          <div class="hs">${ut("prev")}<div class="hs-track" data-shelf-track>${r}<span class="ol-slot">${e?Fn(a.length?3:6):""}</span></div>${ut("next")}</div>
        </section>`}function Je({fromMemory:n=!1}={}){g.mode="shelves",g.controller&&g.controller.abort(),g.shelvesController&&g.shelvesController.abort(),n||(g.shelfData={}),g.shelvesController=new AbortController,g.shelfObserver&&g.shelfObserver.disconnect(),v.catBody.setAttribute("aria-busy","false"),ht(new Map,new Set);let t=g.state,e=On(t),a=me();t.lang==="uzb"&&vn(t)&&(a+=Mn("info",o("res.uzbNote"))),t.type&&t.src!=="local"&&(a+=Mn("info",o("f.typeNote")));let i=N.map(r=>bs(r,t,e)).filter(Boolean);if(a+=i.join(""),!i.length){let r={label:o("empty.reset"),attrs:'data-cat="reset"',icon:"refresh"};a+=Kn({icon:"search",title:o("empty.title"),text:o("shelf.empty"),actions:[r]})}v.catBody.innerHTML=a,v.catBody.querySelectorAll(".hs").forEach(Cn),e&&ys()}function ys(){let n=Array.from(v.catBody.querySelectorAll("[data-shelf]"));if(!("IntersectionObserver"in window)){n.forEach(fe);return}g.shelfObserver=new IntersectionObserver(t=>{t.forEach(e=>{e.isIntersecting&&(g.shelfObserver.unobserve(e.target),fe(e.target))})},{rootMargin:"600px 0px"}),n.forEach(t=>g.shelfObserver.observe(t))}async function vs(n,t,e){let a=g.shelvesController.signal;e.innerHTML=Fn(t?3:6);let i={...g.state,genre:n,sub:"",q:""};try{let r=await Hn(dt(i,1),i.src,{signal:a});return{docs:r.docs,numFound:r.numFound}}catch(r){return sn(r)?null:{error:r}}}async function fe(n){let t=N.find(c=>c.id===n.dataset.shelf);if(!t)return;let e=n.querySelector(".ol-slot"),a=n.querySelectorAll('.bcard[data-uid^="local:"]').length,i=g.shelvesController.signal,r=g.shelfData[t.id];if(!r||r.error){if(r=await vs(t.id,a,e),!r||i.aborted)return;g.shelfData[t.id]=r}let l=a?[o("genres.local",{n:a})]:[];if(r.error)e.innerHTML=`<div class="shelf-msg"><span>${s(hn(r.error))}</span>
          <button type="button" class="btn btn-outline btn-sm" data-cat="retry-shelf">${j.refresh}<span>${s(o("err.retry"))}</span></button></div>`;else if(r.docs.length)l.push(o("shelf.count",{src:St(g.state),n:bn(r.numFound)})),e.innerHTML=r.docs.map(c=>en(c,{hint:t.id})).join("");else{l.push(o("shelf.count",{src:St(g.state),n:0}));let c=vn(g.state)&&g.state.full?`<button type="button" class="btn btn-outline btn-sm" data-cat="full-off">${s(o("empty.fullOff"))}</button>`:"";e.innerHTML=a?"":`<div class="shelf-msg"><span>${s(o("shelf.empty"))}</span>${c}</div>`}n.querySelector("[data-shelf-count]").textContent=l.join(" · ")}var ks=["catTitle","catDesc","catCrumb","subsRow","subsStrip","subsScroller","filters","filtersToggle","filtersCount","filtersClose","filtersDone","filtersBackdrop","moreFilters","fGenre","fLang","fField","fFrom","fTo","fSort","fFull","fReset","fSrc","fType","catBody"],yi="(max-width: 999px)",xs=700,qs=()=>!g.state.genre&&!fn(g.state);function vi({fromTyping:n=!1}={}){qs()?(n&&g.box.hide(),Je()):ue({fromTyping:n})}function pn(n,{fromTyping:t=!1}={}){let e=Pn({...g.state,...n});zt(e)!==zt(g.state)&&(g.state=e,history.replaceState(null,"",tn(e)),le(),ce(),vi({fromTyping:t}))}var ki=()=>pn({field:"all",lang:"",from:null,to:null,full:nn.full,sort:"",sub:"",src:"",type:""});function ws(n){let t=n.target.closest("[data-cat]");if(!t)return;let e=t.dataset.cat;if(e==="retry")ue();else if(e==="more")ue({append:!0});else if(e==="full-off")pn({full:!1});else if(e==="reset")ki();else if(e==="suggest")pn({q:t.dataset.q||""});else if(e==="retry-shelf"){let a=t.closest("[data-shelf]");a&&(delete g.shelfData[a.dataset.shelf],fe(a))}}function zs(){let n=()=>{[v.fFrom,v.fTo].every(a=>{let i=a.value===""||ne(a.value)!==null;return a.setAttribute("aria-invalid",String(!i)),i})&&pn({from:v.fFrom.value,to:v.fTo.value})},t=Zt(n,xs);[v.fFrom,v.fTo].forEach(e=>{e.addEventListener("input",t),e.addEventListener("change",()=>{t.cancel(),n()})})}function he(n){v.filters.classList.toggle("open",n),v.filtersBackdrop.hidden=!n,v.filtersToggle.setAttribute("aria-expanded",String(n)),n?(ft.lock("filters"),v.filtersClose.focus()):ft.unlock("filters")}function bi(){v.filters.classList.contains("open")&&(he(!1),v.filtersToggle.focus())}function Ss(n){location.hash=tn({...g.state,genre:n,sub:""})}function Ms(){let n={src:"src",type:"type",lang:"lang"};v.filters.addEventListener("change",t=>{let e=t.target;e.name==="genre"?Ss(e.value):n[e.name]&&pn({[n[e.name]]:e.value})}),v.fField.addEventListener("change",()=>pn({field:v.fField.value})),v.fSort.addEventListener("change",()=>pn({sort:v.fSort.value})),v.fFull.addEventListener("change",()=>pn({full:v.fFull.checked})),v.fReset.addEventListener("click",ki),zs(),v.filtersToggle.addEventListener("click",()=>he(!0)),[v.filtersClose,v.filtersDone,v.filtersBackdrop].forEach(t=>t.addEventListener("click",bi)),v.filters.addEventListener("keydown",t=>{t.key==="Escape"&&bi()}),window.matchMedia(yi).addEventListener("change",t=>{t.matches||he(!1)}),v.subsStrip.addEventListener("click",t=>{let e=t.target.closest("[data-sub]");e&&pn({sub:e.dataset.sub})})}function xi(){ks.forEach(n=>{v[n]=E("#"+n)}),g.box=ae(E("#catSearch"),{onQuery:n=>pn({q:n},{fromTyping:!0}),onSubmit:n=>{pn({q:n}),window.matchMedia(yi).matches&&(g.box.input.blur(),v.catBody.scrollIntoView({behavior:"smooth",block:"start"}))}}),Ms(),v.catBody.addEventListener("click",ws),Cn(v.subsScroller),on(()=>{g.visible&&(le(),ce(),g.mode==="grid"?pt():g.mode==="shelves"&&Je({fromMemory:!0}))})}function Ze(n){let t=g.visible,e=zt(g.state);g.visible=!0,g.state=n,le(),ce();let a=zt(n)!==e;(!t||a||!g.mode)&&vi(),(!t||a)&&window.scrollTo(0,0)}function qi(){g.visible=!1,v.filters&&he(!1),g.controller&&g.controller.abort(),g.shelvesController&&g.shelvesController.abort(),g.box&&g.box.hide()}var $s={spb:"Санкт-Петербург, Университетская набережная, 7-9",tas:"Ташкент, улица Шахрисабз, 16"},Ls=4e3;function wi(){dn("[data-map]").forEach(n=>{let t=encodeURIComponent($s[n.dataset.map]);n.innerHTML=`<a class="map-link" href="https://yandex.ru/maps/?text=${t}" target="_blank" rel="noopener noreferrer">${s(o("map.y"))}${j.external}</a><a class="map-link" href="https://www.google.com/maps/search/?api=1&amp;query=${t}" target="_blank" rel="noopener noreferrer">${s(o("map.g"))}${j.external}</a>`})}var pe=null;function ge(){let n=E("#contacts");n.scrollIntoView({behavior:"smooth",block:"start"}),pe&&pe.stop();let t=()=>{let l=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;Math.abs(n.getBoundingClientRect().top-l)>8&&n.scrollIntoView({behavior:"auto",block:"start"})},e="ResizeObserver"in window?new ResizeObserver(t):null,a=["wheel","touchstart","keydown"],i=()=>{e&&e.disconnect(),clearTimeout(r),a.forEach(l=>window.removeEventListener(l,i)),pe=null},r=setTimeout(i,Ls);e&&e.observe(E("#main")),a.forEach(l=>window.addEventListener(l,i,{passive:!0})),"onscrollend"in window&&window.addEventListener("scrollend",t,{once:!0}),pe={stop:i},n.focus({preventScroll:!0}),n.classList.remove("contacts-flash"),n.offsetWidth,n.classList.add("contacts-flash")}function zi(){wi(),on(wi)}var Si=n=>n.id.replace(/(-\d+)+$/,""),Mi=n=>(n.id.match(/(-\d+)+$/)?.[0]??"").split("-").filter(Boolean).map(Number);function Es(n,t){let e=Mi(n),a=Mi(t);for(let i=0;i<Math.max(e.length,a.length);i++){let r=(e[i]??0)-(a[i]??0);if(r)return r}return 0}function $i(n){let t=new Map;for(let a of n){if(a.type!=="journal")continue;let i=Si(a),r=t.get(i);(!r||Es(a,r)>0)&&t.set(i,a)}let e=new Set;return n.flatMap(a=>{if(a.type!=="journal")return[a];let i=Si(a);return e.has(i)?[]:(e.add(i),[t.get(i)])})}var na=6,As=[{genre:"economics",sub:"insurance",src:"local"},{genre:"law",sub:"conflict of laws",src:"local"},{genre:"law",sub:"maritime law",src:"local"},{genre:"programming",sub:"management information systems",src:"local"},{genre:"law",sub:"political science",src:"local"}],Ts=n=>V().filter(t=>t.genre===n).length,Li=4;function js(n,t){let e=yt(`genre.${n.id}.desc`)?`<p>${s(o(`genre.${n.id}.desc`))}</p>`:"",a=n.subs.length-Li,i=n.subs.slice(0,Li).map(l=>`<a href="${s(tn({genre:n.id,sub:l}))}">${s(wn(l))}</a>`).join("")+(a>0?`<a class="sec-more" href="#/genre/${s(n.id)}">${s(o("genres.more",{n:a}))}</a>`:""),r=Ts(n.id);return`<li class="sec-item" style="--cv-bg: var(--cv-${t}-bg); --cv-ink: var(--cv-${t}-ink)">
      <span class="sec-ico" aria-hidden="true">${j[n.icon]||""}</span>
      <h3><a href="#/genre/${s(n.id)}">${s(X(n))}</a></h3>
      <span class="sec-count">${s(o("genres.local",{n:r}))} · ${s(o("genres.ol"))}</span>
      ${e}
      <div class="sec-subs">${i}</div>
    </li>`}function Ei(){return $i(V().filter(n=>n.format==="pdf").sort((n,t)=>(t.added||"").localeCompare(n.added||"")||(t.year||0)-(n.year||0)))}function Is(){let n=me(),t=E("#homeContinue");t.hidden=!n,t.innerHTML=n?`<div class="container">${n}</div>`:""}var Cs=3,Ps=["morskoe-pravo-2022-4","insurance-chernova-t1","philosophy-of-law"];function Os(n){let t=Ps.map(a=>V().find(i=>i.id===a)).filter(Boolean),e=n.filter(a=>!t.includes(a));return t.concat(e).slice(0,Cs)}function Hs(n){E("#heroShelf").innerHTML=Os(n).map((t,e)=>`<li style="--i:${e}"><a href="${s(lt(t))}" aria-label="${s(J(t))}">${yn(t)}</a></li>`).join("")}var Ai={rus:"RU",uzb:"UZ",eng:"EN"};function Fs(){let n=V(),t=new Map;n.flatMap(i=>i.languages||[]).filter(i=>Ai[i]).forEach(i=>t.set(i,(t.get(i)||0)+1));let e=[...t.entries()].sort((i,r)=>r[1]-i[1]).map(([i])=>Ai[i]),a=[["facts.books",String(n.length)],["facts.full",String(n.filter(i=>i.format==="text").length)],["facts.langs",e.join(" · ")],["facts.sections",String(N.length)]];E("#aboutFacts").innerHTML=a.map(([i,r])=>`<div><dt>${s(o(i))}</dt><dd>${s(r)}</dd></div>`).join("")}function ta(){Is(),Fs(),Hs(Ei()),E("#genreList").innerHTML=N.map((n,t)=>js(n,t)).join(""),E("#arrivalsTrack").innerHTML=Ei().map(n=>en(n)).join(""),E("#heroTags").innerHTML=`<span>${s(o("hero.popular"))}</span>`+As.map(n=>`<a class="tag" href="${s(tn(n))}">${s(wn(n.sub))}</a>`).join("")}function Ti(){let n=null,t=ae(E("#heroSearch"),{async onQuery(e){if(n&&n.abort(),!e){t.setLoading(!1);return}n=new AbortController;let a=n,i=Pn({...nn,q:e}),r=ie(i,V(),Z,{titleOf:c=>B(c.title),locale:rn()}),l=r.books;if(ht(r.context,r.matched),l.length&&t.showResults(l.slice(0,na),l.length,e,r),!!On(i)){t.setLoading(!0);try{let c=await Hn(dt(i,1),i.src,{signal:a.signal});t.showResults(l.concat(c.docs).slice(0,na),l.length+c.numFound,e,r)}catch(c){if(sn(c))return;l.length?t.showResults(l.slice(0,na),l.length,e,r):t.showError(hn(c))}finally{a===n&&t.setLoading(!1)}}},onSubmit(e){n&&n.abort(),location.hash=tn({q:e})}})}var Ii="eb-shelf",Bs=200,Ci=new Set,Ns={ol:["source","uid","key","title","authors","year","coverId","subjects","languages","editionCount","pages","access","ia"],ia:["source","uid","id","title","authors","year","subjects","languages","pages","access","ia"]};function Rs(n){let t=Ns[n.source];return t?Object.fromEntries(t.map(e=>[e,n[e]])):null}function Lt(){let n=R.get(Ii,[]);return Array.isArray(n)?n.filter(t=>t&&typeof t.uid=="string"):[]}function ji(n){R.set(Ii,n.slice(0,Bs)),Ci.forEach(t=>t(n.length))}var kn={items:()=>Lt(),has:n=>Lt().some(t=>t.uid===n),count:()=>Lt().length,add(n){this.has(n.uid)||ji([{uid:n.uid,book:Rs(n),at:Date.now()},...Lt()])},remove(n){ji(Lt().filter(t=>t.uid!==n))},toggle(n){return this.has(n.uid)?(this.remove(n.uid),!1):(this.add(n),!0)},onChange:n=>Ci.add(n)};var Pi="home",Ds=new Set(["home","books","shelf"]);function $n(n){Pi=n;let t=N.some(i=>i.id===n),e=Ds.has(n)?n:t?"books":"",a=(i,r)=>{i.classList.toggle("active",r),r?i.setAttribute("aria-current","page"):i.removeAttribute("aria-current")};dn("#nav a").forEach(i=>a(i,i.dataset.nav===(t?"books":n))),dn(".tabbar a").forEach(i=>a(i,i.dataset.nav===e)),ea()}function ea(){let n=E("#nav .nav-ind");if(!n)return;let t=E("#nav a.active"),e=!!(t&&t.offsetWidth);n.classList.toggle("on",e),e&&(n.style.setProperty("--x",`${t.offsetLeft}px`),n.style.setProperty("--w",`${t.offsetWidth}px`),n.classList.contains("ready")||requestAnimationFrame(()=>n.classList.add("ready")))}function aa(n=kn.count()){dn("[data-shelf-count]").forEach(t=>{t.hidden=!n,t.textContent=String(n)})}function Et(){E("#nav").classList.remove("open"),E("#burger").setAttribute("aria-expanded","false")}function ia(){let n=(t,e,a,i)=>`<a href="${s(t)}" data-nav="${s(e)}">${j[i]||""}<span>${s(a)}</span></a>`;E("#nav").innerHTML='<span class="nav-ind" aria-hidden="true"></span>'+n("#/books","books",o("nav.catalog"),"grid")+`<a href="#/shelf" data-nav="shelf">${j.bookmark}<span>${s(o("nav.shelf"))}</span><span class="count" data-shelf-count hidden></span></a><a href="#/contacts" data-action="contacts" data-nav="contacts">${j.phone}<span>${s(o("nav.contacts"))}</span></a>`,$n(Pi),aa(),E("#footerGenres").innerHTML=N.map(t=>`<li><a href="#/genre/${s(t.id)}">${s(X(t))}</a></li>`).join("")+`<li><a href="#/books">${s(o("genres.all"))}</a></li>`}function ra(n=document){dn("[data-icon]",n).forEach(t=>{let e=j[t.dataset.icon];e&&!t.firstElementChild&&t.insertAdjacentHTML("afterbegin",e)})}function oa(){dn(".lang button").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.lang===rn())))}function _s(){let n=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",n),R.set("eb-theme",n)}function Oi({onContacts:n}){document.addEventListener("click",e=>{if(e.target.closest('[data-action="theme"]')){qt(_s);return}if(e.target.closest('[data-action="contacts"]')){e.preventDefault(),Et(),n(),$n("contacts");return}let a=e.target.closest("[data-scroll]");if(a){let i=document.getElementById(a.dataset.scroll);i&&i.scrollIntoView({behavior:"smooth"});return}!e.target.closest("#nav")&&!e.target.closest("#burger")&&Et()}),dn(".lang button").forEach(e=>e.addEventListener("click",()=>qt(()=>Ea(e.dataset.lang)))),E("#burger").addEventListener("click",()=>{let e=E("#nav").classList.toggle("open");E("#burger").setAttribute("aria-expanded",String(e))}),document.addEventListener("keydown",e=>{e.key==="Escape"&&E("#nav").classList.contains("open")&&(Et(),E("#burger").focus())});let t=E("#hdr");window.addEventListener("scroll",()=>t.classList.toggle("scrolled",window.scrollY>10),{passive:!0}),window.addEventListener("resize",ea,{passive:!0}),document.fonts&&document.fonts.ready.then(ea),E("#year").textContent=String(new Date().getFullYear())}var Us=12,Ks=10;function Gs(n){return String(n).replace(/\r/g,"").replace(/^\s*\[\d+\]:.*$/gm,"").replace(/\[([^\]]+)\]\((?:[^)]+)\)/g,"$1").replace(/\[([^\]]+)\]\[\d+\]/g,"$1").replace(/^[-*_]{3,}\s*$/gm,"").replace(/[*_]{2}([^*_]+)[*_]{2}/g,"$1").trim().split(/\n\s*\n/).map(e=>e.trim()).filter(Boolean).slice(0,Us).map(e=>`<p>${s(e).replace(/\n/g,"<br>")}</p>`).join("")}var cn=(n,t)=>t==null||t===""?"":`<div><small>${s(n)}</small><b title="${s(t)}">${s(t)}</b></div>`;function Vs(n){let t=(n.languages||[]).slice(0,3).map(La).join(", ");return Dn(n)?cn(o("md.year"),n.year||o("meta.noYear"))+cn(o("md.langs"),t)+cn(o("md.pages"),n.pageCount)+cn(o("md.type"),o("type."+n.type)):n.source==="local"?cn(o("md.year"),n.year)+cn(o("md.langs"),t)+cn(o("md.chapters"),n.chapters.length)+cn(o("md.level"),o("level."+n.level)):cn(o("md.year"),n.year||o("meta.noYear"))+cn(o("md.langs"),t||"—")+cn(o("md.editions"),n.editionCount)+cn(o("md.pages"),n.pages)}function Ys(n,t){return n.source==="local"?`<p>${s(B(n.description))}</p>`:t==="loading"?'<span class="sk sk-line w90"></span><span class="sk sk-line w90 sk-gap"></span><span class="sk sk-line w70 sk-gap"></span>':t&&t.error?`<p>${s(o("md.descErr"))} <button type="button" class="bp-toggle" data-bp="retry">${s(o("err.retry"))}</button></p>`:(t&&t.description?Gs(t.description):"")||`<p class="bp-empty">${s(o("md.noDesc"))}</p>`}var At=(n,t)=>`<div class="bp-section"><h3>${s(n)}</h3>${t}</div>`;function Ws(n){let t=Mt(n.uid);if(!t||!t.pages.length)return"";let e=t.pages.slice(0,6).map(a=>{let i=Z.snippet(n.id,a,$t(),150);return`<li><a href="${s(Sn(n,Jt(n,a)))}"><b>${s(ln(n,a))}</b><span>${i}</span></a></li>`});return At(o("md.hits"),`<ul class="bp-hits">${e.join("")}</ul>`)}function Xs(n){if(!Dn(n)||!xt(n))return"";let t=Array.from({length:n.pageCount},(e,a)=>{let i=a+1;return`<a href="${s(Sn(n,i))}" aria-label="${s(ln(n,i))}">
        <span class="bp-thumb" style="aspect-ratio:1/${n.ratios[a]}"><img src="${s(_n(n,i))}" alt="" loading="lazy" decoding="async"></span>
        <small>${i}</small></a>`});return At(o("md.pagesTitle"),`<div class="bp-pages">${t.join("")}</div>`)}function Qs(n,t){let e=N.find(a=>a.id===n.genre);return e&&e.subs.includes(t)?tn({genre:e.id,sub:t,src:"local"}):tn({q:wn(t),field:"subject"})}function Js(n){let t=n.subjects.filter(a=>a&&a.length<60).slice(0,Ks);if(!t.length)return"";let e=t.map(a=>n.source==="local"?`<a href="${s(Qs(n,a))}">${s(wn(a))}</a>`:`<a href="${s(tn({q:a,field:"subject"}))}">${s(a)}</a>`);return At(o("md.subjects"),`<div class="bp-subjects">${e.join("")}</div>`)}function Zs(n){if(n.source!=="local"||Dn(n))return"";let t=n.chapters.map((e,a)=>`<li><a href="#/read/local/${encodeURIComponent(n.id)}/${a}"><i>${a+1}</i>${s(B(e.title))}</a></li>`);return At(o("md.toc"),`<ol class="bp-toc">${t.join("")}</ol>`)}function nl(n){return Dn(n)?o("note.localPdf",{n:n.pageCount}):n.source==="ia"?o("note.ia"):o("note."+zn(n))}function tl(n,t){let e=o(t?"shelf.remove":"shelf.add");return`<button type="button" class="btn btn-outline" data-bp="shelf" aria-pressed="${t}">${j.bookmark}<span>${s(e)}</span></button>`}function el(n){let t=null;if(n.source==="ol"?t=Xt(n.key):n.source==="ia"&&(t=(jn(n.id)||{}).details),!t)return"";let e=o(n.source==="ia"?"md.sourceIa":"md.source");return`<p class="bp-source"><a href="${s(t)}" target="_blank" rel="noopener noreferrer">${s(e)}</a></p>`}function al(n){let t=N.find(a=>a.id===n.genre),e=t?`<a href="#/genre/${s(t.id)}">${s(X(t))}</a><span aria-hidden="true">/</span>`:"";return`<nav class="crumbs" aria-label="${s(o("nav.crumbs"))}"><a href="#/books">${s(o("cat.crumb"))}</a><span aria-hidden="true">/</span>${e}<span>${s(J(n))}</span></nav>`}function Hi(n,{hint:t="",details:e=null,onShelf:a=!1}={}){let i=st(n),r=(q,I)=>q.trim().toLowerCase()===I.trim().toLowerCase(),l=n.publisher&&!r(n.publisher,i)?n.publisher:"",c=el(n);return`<div class="container bp">
      ${al(n)}
      <div class="bp-grid">
        <div class="bp-cover">${yn(n,{size:"L",hint:t})}</div>
        <div class="bp-info">
          <p class="bp-authors">${s(i)}</p>
          <h1 class="bp-title" id="bpTitle" tabindex="-1">${s(J(n))}</h1>
          ${l?`<p class="bp-publisher">${s(l)}</p>`:""}
          <div class="bp-meta">${Vs(n)}</div>
          <p class="bp-note">${s(nl(n))}</p>
          <div class="bp-actions">${li(n)}${tl(n,a)}</div>
          ${Ws(n)}
          ${At(o("md.desc"),`<div class="bp-desc" id="bpDesc">${Ys(n,e)}</div><button type="button" class="bp-toggle" data-bp="toggle" hidden></button>`)}
          ${Xs(n)}
          ${Zs(n)}
          ${Js(n)}
          ${c}
        </div>
      </div>
      <section class="bp-similar" id="bpSimilar" aria-labelledby="bpSimilarTitle" hidden></section>
    </div>`}var il=260,sa=10,C={root:null,book:null,details:null,controller:null};function Tt({focus:n=!1}={}){let t=C.book;C.root.innerHTML=Hi(t,{details:C.details,onShelf:kn.has(t.uid)});let e=E("#bpDesc",C.root),a=E('[data-bp="toggle"]',C.root);e&&a&&e.scrollHeight>il&&(e.classList.add("clamped"),a.hidden=!1,a.textContent=o("md.more")),wt(E(".bp-cover .volume-box",C.root)),n&&E("#bpTitle",C.root).focus({preventScroll:!0}),sl()}var Bi=()=>C.book?C.book.uid:null;async function rl(n,t){if(n.source==="ol")return _a(n.key,{signal:t});let e=await _e(n.id,{signal:t});return{description:e?e.description:""}}async function Ni(){let n=C.book;if(n.source!=="local"){C.details="loading",Tt();try{C.details=await rl(n,C.controller.signal)}catch(t){if(sn(t))return;C.details={error:t}}C.book===n&&Tt()}}async function ol(n,t){if(n.source==="local")return V().filter(i=>i.genre===n.genre&&i.id!==n.id).slice(0,sa);if(!n.subjects.length)return[];let e={subject:n.subjects[0],limit:sa+1};return(await Hn(e,n.source,{signal:t})).docs.filter(i=>i.uid!==n.uid).slice(0,sa)}var Fi=null,la=[];async function sl(){let n=E("#bpSimilar",C.root),t=C.book,e=a=>{n.hidden=!a.length,n.innerHTML=`<h2 id="bpSimilarTitle">${s(o("book.similar"))}</h2>
      <div class="hs hs-grid">${ut("prev")}<div class="hs-track">${a.map(i=>en(i)).join("")}</div>${ut("next")}</div>`,Cn(E(".hs",n))};if(Fi===t.uid){e(la);return}t.source!=="local"&&e([]);try{la=await ol(t,C.controller.signal),Fi=t.uid,C.book===t&&e(la)}catch{}}function Ri(n,t){return n==="local"?`local:${t}`:n==="ia"?`ia:${t}`:`ol:/works/${t}`}async function ll(n,t){if(n==="local")return _t(t);if(n==="ia"&&!Q(t))return null;let e=Ri(n,t),a=ee(e)||(kn.items().find(r=>r.uid===e)||{}).book;if(a)return a;let i=C.controller.signal;return n==="ia"?_e(t,{signal:i}):Ka("/works/"+t,{signal:i})}async function Di(n,t){C.controller&&C.controller.abort(),C.controller=new AbortController;let e=C.controller.signal,a=Ri(n,t);(!C.book||C.book.uid!==a)&&(C.root.innerHTML=`<div class="container bp"><div class="books">${Fn(1)}</div></div>`);let i;try{i=await ll(n,t)}catch(r){return sn(r)||(C.root.innerHTML=`<div class="container bp">${Kn({icon:"alert",title:o("err.title"),text:hn(r)})}</div>`),!0}return e.aborted?!0:i?(C.book=i,C.details=null,Tt({focus:!0}),Ni(),!0):!1}function _i(){C.controller&&C.controller.abort()}function cl(n){let t=n.target.closest("[data-bp]");if(!(!t||!C.book)){if(t.dataset.bp==="shelf")kn.toggle(C.book),Tt(),E('[data-bp="shelf"]',C.root).focus();else if(t.dataset.bp==="retry")Ni();else if(t.dataset.bp==="toggle"){let e=E("#bpDesc",C.root).classList.toggle("clamped");t.textContent=o(e?"md.more":"md.less")}}}function Ui(){C.root=E("#view-book"),C.root.addEventListener("click",cl),on(()=>{C.book&&!C.root.hidden&&Tt()})}var be=null;function ul(){let n=new Map(V().map(t=>[t.uid,t]));return kn.items().map(t=>n.get(t.uid)||t.book).filter(Boolean)}function dl(){return`<div class="state">
      <p>${s(o("shelf.emptyText"))}</p>
      <div class="state-actions"><a class="btn btn-red" href="#/books">${s(o("shelf.toCatalog"))}</a></div>
    </div>`}function Ki(){let n=ul();be.innerHTML=`<div class="container shelf-page">
      <h1 tabindex="-1" id="shelfTitle">${s(o("shelf.title"))}</h1>
      ${n.length?`<p class="shelf-lead">${s(o("shelf.lead"))}</p>`:""}
      ${n.length?`<div class="books">${n.map(t=>en(t)).join("")}</div>`:dl()}
    </div>`}function Gi(){Ki(),E("#shelfTitle",be).focus({preventScroll:!0})}function Vi(){be=E("#view-shelf"),on(()=>{be.hidden||Ki()})}var jt=[.5,.65,.8,1,1.25,1.5,2],ye=3,Gn={min:15,max:26,fallback:19},u={},m={mode:null,book:null,chapter:0,page:1,iaId:null,returnHash:"#/books",fromApp:!1,lastFocus:null,renderedPdf:null,pageObserver:null,scrollingTo:!1,scrollTimer:null,view:R.get("eb-pdf-view",null),zoom:R.get("eb-pdf-zoom",ye),fit:R.get("eb-pdf-fit",!0),fontSize:R.get("eb-fs",Gn.fallback)};(!Number.isInteger(m.zoom)||m.zoom<0||m.zoom>=jt.length)&&(m.zoom=ye);typeof m.fit!="boolean"&&(m.fit=!0);(!Number.isInteger(m.fontSize)||m.fontSize<Gn.min||m.fontSize>Gn.max)&&(m.fontSize=Gn.fallback);var Vn=(n,t)=>`#/read/local/${encodeURIComponent(n.id)}/${t}`;function ve(n){m.fontSize=Math.min(Gn.max,Math.max(Gn.min,n)),R.set("eb-fs",m.fontSize),u.rdContent.style.setProperty("--rfs",m.fontSize+"px")}function ml(n){let t=rn(),e=n.content[t]&&n.content[t].length?n.content[t]:n.content.ru,a=!0;return e.map(i=>{if(i&&typeof i=="object"&&typeof i.code=="string")return`<pre><code>${s(i.code)}</code></pre>`;let r=a?' class="first"':"";return a=!1,`<p${r}>${s(i)}</p>`}).join("")}function fl(n,t){let e=(K.get(n.id)||{max:-1}).max,a=n.chapters.map((i,r)=>{let l=r<=e&&r!==t,c=[r===t?"active":"",l?"done":""].join(" ").trim(),q=r===t?' aria-current="page"':"";return`<a href="${Vn(n,r)}" class="${c}"${q}><i>${l?"✓":r+1}</i><span>${s(B(i.title))}</span></a>`});return`<h2 class="rd-side-h">${s(o("rd.toc"))}</h2>`+a.join("")}function hl(n,t){let e=n.chapters.length,a=t>0?`<a class="btn btn-outline" href="${Vn(n,t-1)}">${j.arrowL}<span>${s(o("rd.prev"))}</span></a>`:"<span></span>";if(t<e-1){let i=s(B(n.chapters[t+1].title));a+=`<a class="btn btn-red" href="${Vn(n,t+1)}"><span>${s(o("rd.next"))}: ${i}</span>${j.arrow}</a>`}else a+=`<div class="rd-end"><b>${s(o("rd.end"))}</b><button type="button" class="btn btn-red btn-sm" data-rd="back">${s(o("rd.back"))}</button></div>`;return a}function Yi(){let n=m.book,t=m.chapter,e=n.chapters[t],a=In(n);u.rdPdf.hidden=!a,a&&(u.rdPdf.href=a,u.rdPdf.setAttribute("download",""),u.rdPdf.removeAttribute("target")),u.rdProg.style.width=(t+1)/n.chapters.length*100+"%",u.rdKicker.textContent=o("rd.chapter",{i:t+1,n:n.chapters.length}),u.rdChTitle.textContent=B(e.title),u.rdContent.innerHTML=ml(e),u.rdToc.innerHTML=fl(n,t),u.rdNav.innerHTML=hl(n,t)}var ca="#ffffff",ke=(n,t)=>n.x*t.x+n.y*t.y,It=(n,t)=>({x:n.x-t.x,y:n.y-t.y}),Wi=(n,t,e)=>n+(t-n)*e;function Xi(n,t,e,a){let i=[];return n.forEach((r,l)=>{let c=n[(l+1)%n.length],q=ke(It(r,t),e)*a,I=ke(It(c,t),e)*a;if(q>=0&&i.push(r),q*I<0){let M=q/(q-I);i.push({x:Wi(r.x,c.x,M),y:Wi(r.y,c.y,M)})}}),i}function pl(n,t,e,a){let i={x:0,y:t.y},r={x:0,y:a-t.y},l=(c,q,I)=>{let M=It(c,q),S=Math.hypot(M.x,M.y);return S>I?{x:q.x+M.x/S*I,y:q.y+M.y/S*I}:c};return l(l(n,i,e),r,Math.hypot(e,a))}function Qi(n){let t=document.createElement("canvas");t.className="flip-canvas",t.setAttribute("aria-hidden","true"),n.append(t);let e=t.getContext("2d");function a(){let S=Math.min(devicePixelRatio||1,2),p=Math.round(innerWidth*S),b=Math.round(innerHeight*S);return(t.width!==p||t.height!==b)&&(t.width=p,t.height=b,t.style.width=`${innerWidth}px`,t.style.height=`${innerHeight}px`),S}function i(S){e.beginPath(),S.forEach((p,b)=>b?e.lineTo(p.x,p.y):e.moveTo(p.x,p.y)),e.closePath()}function r(S,p,b){let{w:$,h:P}=S.box,T=b==="right"?0:-$,f=p&&S.image(p);if(e.fillStyle=p===null?S.blank:ca,e.fillRect(T,0,$,P),!p)return;if(f){let y=Math.min($/f.naturalWidth,P/f.naturalHeight),k=f.naturalWidth*y,h=f.naturalHeight*y;e.drawImage(f,T+(b==="right"?0:$-k),(P-h)/2,k,h)}let d=e.createLinearGradient(0,0,b==="right"?$*.09:-$*.09,0);d.addColorStop(0,"rgb(0 0 0 / 22%)"),d.addColorStop(.17,"rgb(0 0 0 / 8%)"),d.addColorStop(1,"rgb(0 0 0 / 0%)"),e.fillStyle=d,e.fillRect(T,0,$,P)}function l(S,p,b){let{session:$,box:P}=S;e.save(),i(p),e.clip(),$.reversed||r(S,$.under,$.frontSlot);let T=b(0),f=b(P.w*.28),d=e.createLinearGradient(T.x,T.y,f.x,f.y);d.addColorStop(0,"rgb(0 0 0 / 24%)"),d.addColorStop(1,"rgb(0 0 0 / 0%)"),e.fillStyle=d,e.fillRect($.dir>0?0:-P.w,0,P.w,P.h),e.restore()}function c(S,p,b,$,P,T,f){let{session:d,box:y}=S,{dir:k}=d;e.globalAlpha=T,e.save(),e.shadowColor="rgb(0 0 0 / 28%)",e.shadowBlur=d.peek?14:26,e.shadowOffsetX=d.peek?-3*k*f:0,e.shadowOffsetY=d.peek?-3*f:0,e.fillStyle=ca,i(p),e.fill(),e.restore(),e.save(),i(p),e.clip();let h=2*ke(b,$);e.transform(2*$.x*$.x-1,2*$.x*$.y*k,-2*$.x*$.y*k,1-2*$.y*$.y,k*h*$.x,h*$.y),r(S,d.back,d.backSlot),d.peek&&(e.globalAlpha=T*.82,e.fillStyle=ca,e.fillRect(d.backSlot==="right"?0:-y.w,0,y.w,y.h)),e.restore(),e.save(),i(p),e.clip();let w=P(0),L=P(-y.w*.55),O=e.createLinearGradient(w.x,w.y,L.x,L.y);O.addColorStop(0,"rgb(0 0 0 / 20%)"),O.addColorStop(.07,"rgb(0 0 0 / 6%)"),O.addColorStop(.24,"rgb(255 255 255 / 16%)"),O.addColorStop(.5,"rgb(255 255 255 / 0%)"),O.addColorStop(1,"rgb(0 0 0 / 6%)"),e.fillStyle=O,e.fillRect(-3*y.w,-2*y.h,6*y.w,5*y.h),e.restore(),e.globalAlpha=1}function q(S,p){let{session:b,box:$,wide:P}=S,{spine:T,top:f,w:d,h:y}=$;e.translate(T,f);let k=W=>({x:b.dir*W.x,y:W.y}),h={x:d,y:b.corner*y},w=P?pl(b.point,h,d,y):{...b.point},L=It(h,w),O=Math.hypot(L.x,L.y);if(O<.5){b.reversed&&r(S,b.front,b.frontSlot);return}let H={x:L.x/O,y:L.y/O},D={x:(h.x+w.x)/2,y:(h.y+w.y)/2},G=[{x:0,y:0},{x:d,y:0},{x:d,y},{x:0,y}],Y=Xi(G,D,H,-1),Ln=Xi(G,D,H,1),En=W=>{let bt=2*ke(It(W,D),H);return{x:W.x-bt*H.x,y:W.y-bt*H.y}},qn=Ln.map(En),Xn=k(H),Qn=k(D),Jn=W=>({x:Qn.x+Xn.x*W,y:Qn.y+Xn.y*W});if(Ln.length>2&&l(S,Ln.map(k),Jn),b.reversed&&Y.length>2&&(e.save(),i(Y.map(k)),e.clip(),r(S,b.front,b.frontSlot),e.restore()),qn.length>2){let W=P?1:Math.min(1,Math.max(0,(w.x+d)/(d*.3)));c(S,qn.map(k),D,H,Jn,W,p)}}function I(){e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,t.width,t.height)}function M(S){let p=a();e.setTransform(p,0,0,p,0,0),e.clearRect(0,0,innerWidth,innerHeight),e.save();let{area:b}=S;e.beginPath(),e.rect(b.left,b.top,b.width,b.height),e.clip(),q(S,p),e.restore()}return{draw:M,clear:I,show:S=>t.classList.toggle("on",S),remove:()=>t.remove()}}function Ji(n){let t=new Map;function e(i){if(!i)return Promise.resolve(null);if(!t.has(i)){let r=new Promise((l,c)=>{let q=new Image;q.onload=()=>{r.ready=q,l(q)},q.onerror=()=>{t.delete(i),c(new Error("page"))},q.src=n(i)});t.set(i,r)}return t.get(i)}let a=i=>i.flatMap(r=>[r.left,r.right]).filter(Boolean);return{ready:i=>t.get(i)?.ready,load:(...i)=>Promise.all(a(i).map(e)),has:(...i)=>a(i).every(r=>t.get(r)?.ready)}}var gl=()=>matchMedia("(hover: hover)").matches,Ct=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function Zi(n,t){let e=(p,b)=>n.addEventListener(p,b,{signal:t.signal}),a=null,i=p=>{let{spine:b,w:$}=t.measure();return t.isWide()?p.clientX>=b?1:-1:p.clientX>=b+$*.5?1:-1},r=(p,b)=>{let{spine:$,top:P}=t.measure();return{x:b*(p.clientX-$),y:p.clientY-P}},l=p=>{let{top:b,h:$}=t.measure();return p.clientY-b<$/2?0:1},c=()=>Math.min(180,Math.max(90,t.measure().w*.2)),q=(p,b)=>{let{w:$,h:P}=t.measure(),T=c(),f=r(p,b.dir),d=Math.min($-$*.1,Math.max($-T,f.x)),y=Math.min(T*.8,Math.max($*.08,b.corner?P-f.y:f.y));return{x:d,y:b.corner?P-y:y}};e("pointerdown",p=>{if(p.button||!p.isPrimary)return;a={x:p.clientX,y:p.clientY,side:i(p),dragging:!1,moved:!1,id:p.pointerId},t.canTurn(a.side)&&t.prefetch(a.side);let b=t.session();b?.peek&&(b.peek=!1,b.hovered=!1,a.dragging=!0,n.setPointerCapture(p.pointerId))});function I(p){let b=p.clientX-a.x,$=p.clientY-a.y;if(Math.hypot(b,$)>=8&&(a.moved=!0),!a.dragging){if(!a.moved||Ct())return;if(p.pointerType==="touch"&&Math.abs($)>Math.abs(b)){a=null;return}if(t.session()?.auto||!t.session()&&!t.begin(l(p),a.side,!1))return;a.dragging=!0,n.setPointerCapture(p.pointerId)}let P=t.session();if(P&&!P.auto){let{h:T}=t.measure(),f=r(p,P.dir);P.aim={x:f.x,y:Math.min(T+16,Math.max(-16,f.y))}}}function M(p){let b=t.session();if(p.pointerType!=="mouse"||!gl()||Ct()||b?.auto)return;let $=t.isWide(),{spine:P,top:T,w:f,h:d}=t.measure(),y=$?P-f:P,k=c(),h=p.clientX>P+f-k?1:p.clientX<y+k?-1:0,w=p.clientY-T,L=h&&(w<k||w>d-k);if(b?.peek){let O=L&&b.dir===($?h:1);b.hovered=!!O,b.aim=O?q(p,b):{...b.home}}else L&&!b&&(h>0||$)&&(t.begin(l(p),h,!0)?t.session().aim=q(p,t.session()):t.canTurn(h)&&t.prefetch(h))}e("pointermove",p=>{a&&p.pointerId===a.id?I(p):M(p)}),e("pointerleave",()=>{let p=t.session();p?.peek&&(p.hovered=!1,p.aim={...p.home})});let S=p=>{if(!a||p.pointerId!==a.id)return;let{dragging:b,moved:$,side:P,x:T}=a;a=null;let f=p.type==="pointerup",d=t.session();if(!$){d?.peek||b&&d&&!d.auto?t.play(f):f&&t.turn(P);return}if(Ct()){f&&Math.abs(p.clientX-T)>=8&&t.turn(p.clientX<T?1:-1);return}if(!b||!d||d.auto)return;let{w:y}=t.measure(),k=d.reversed?d.point.x>y*.1:d.point.x<(t.isWide()?0:y*.45);t.play(f&&k)};e("pointerup",S),e("pointercancel",S)}var nr="(min-width: 861px), (min-width: 560px) and (orientation: landscape)",tr=(n,t)=>!!n&&t>1;function ua(n,t){let e=Math.max(1,t|0),a=Math.round(Number(n));return Number.isFinite(a)?Math.min(Math.max(1,a),e):1}var da=(n,t)=>t?Math.floor(n/2):n-1,ma=(n,t)=>da(Math.max(1,n),t);function er(n,t,e){if(!e)return{left:null,right:n+1};let a=n===0?null:n*2,i=n*2+1<=t?n*2+1:null;return{left:a,right:i}}var ar=n=>[n.left,n.right].filter(Boolean),Yn=n=>n.left||n.right,ir=n=>ar(n).join("–"),fa=(n,t)=>ar(n).includes(t);function rr(n,t=Math.SQRT2){let e=(n||[]).filter(i=>Number.isFinite(i)&&i>0).sort((i,r)=>i-r);if(!e.length)return t;let a=Math.floor(e.length/2);return e.length%2?e[a]:(e[a-1]+e[a])/2}var or=n=>Math.round(Math.min(14,Math.max(4,Math.sqrt(Math.max(1,n))*1.6)));function sr(n,t,e,a){let i=e&&!a?-1:1,r={dir:i,frontSlot:i>0?"right":"left",backSlot:i>0?"left":"right"};if(!e){let l=a?n.right:t.right,c=a?t.right:n.right;return{...r,reversed:!a,front:l,back:void 0,under:c}}return a?{...r,reversed:!1,front:n.right,back:t.left,under:t.right}:{...r,reversed:!1,front:n.left,back:t.right,under:t.left}}function lr(n,t,e){let a=ma(t,e);return a?n/a:0}var cr=(n,t,e)=>n+(t-n)*e,bl=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2;function ur({root:n,layer:t,total:e,url:a,label:i,start:r,onChange:l,onPreview:c,signal:q}){n.innerHTML=`
    <div class="flip-stack flip-stack-left"></div>
    <div class="flip-page flip-left"><img alt="" draggable="false"></div>
    <div class="flip-page flip-right"><img alt="" draggable="false"></div>
    <div class="flip-stack flip-stack-right"></div>`;let I=Qi(t),M={left:n.querySelector(".flip-left"),right:n.querySelector(".flip-right")},S=Ji(a),p=matchMedia(nr),b=()=>tr(p.matches,e),$=x=>da(x,b()),P=()=>ma(e,b()),T=x=>er(x,e,b());n.style.setProperty("--edge",`${or(e)}px`);let f=0,d=null,y=0,k=0,h=null,w=0,L=x=>x.catch(()=>{}),O=x=>x>=0&&x<=P(),H=x=>O(x)?S.load(T(x)):Promise.resolve([]),D=x=>S.has(T(x),T(f)),G=x=>S.load(T(x),T(f));function Y(x,z){let F=M[x],_=F.firstElementChild;F.dataset.page!==String(z)&&(F.dataset.page=z,F.classList.toggle("blank",!z),z?(_.src=a(z),_.alt=i(z)):(_.removeAttribute("src"),_.alt=""))}function Ln(x){let z=lr(x,e,b());n.style.setProperty("--stack-left",z.toFixed(3)),n.style.setProperty("--stack-right",(1-z).toFixed(3))}function En(x){x===h&&(h=null);let{left:z,right:F}=T(x);Y("left",z),Y("right",F),Ln(x),L(H(x+1)),L(H(x-1))}function qn(){let x=M.right.getBoundingClientRect(),z=Math.round(x.left),F=Math.round(x.top);return{spine:z,top:F,w:Math.round(x.right)-z,h:Math.round(x.bottom)-F}}let Xn=()=>I.draw({session:d,box:qn(),area:t.getBoundingClientRect(),wide:b(),image:S.ready,blank:getComputedStyle(n.parentElement).backgroundColor});function Qn(){d=null,cancelAnimationFrame(y),y=0,I.clear(),I.show(!1)}function Jn(x){let z=x?d.target:f;d=null,cancelAnimationFrame(y),y=0;let F=z!==f;f=z,En(f),k+=1;let _=k,Zn=Object.values(M).map(un=>un.firstElementChild).filter(un=>un.getAttribute("src")).map(un=>un.decode().catch(()=>{})),Bn=new Promise(un=>setTimeout(un,160));Promise.race([Promise.all(Zn),Bn]).then(()=>{_===k&&!d&&Qn()}),F&&l(Yn(T(f)),T(f))}function W(x){if(!d)return;let z=d;if(z.auto){let F=Math.min(1,(x-z.auto.start)/z.auto.duration),_=bl(F);if(z.point={x:cr(z.auto.from.x,z.auto.to.x,_),y:cr(z.auto.from.y,z.auto.to.y,_)+Math.sin(Math.PI*_)*z.auto.lift},Xn(),F>=1){Jn(z.auto.complete);return}}else{let F=1-Math.exp(-(x-(z.last??x-16))/(z.peek?130:60));if(z.last=x,z.point.x+=(z.aim.x-z.point.x)*F,z.point.y+=(z.aim.y-z.point.y)*F,Xn(),z.peek&&!z.hovered&&Math.hypot(z.point.x-z.aim.x,z.point.y-z.aim.y)<.6){Jn(!1);return}}y=requestAnimationFrame(W)}function bt(x,z){let F=sr(T(f),T(x),b(),x>f),{h:_,w:Zn}=qn(),{reversed:Bn}=F,un={x:Zn,y:z*_},Me={x:-Zn,y:z*_};return d={...F,corner:z,target:x,home:un,away:Me,point:Bn?{...Me}:{...un},aim:Bn?{...Me}:{...un}},k+=1,I.show(!0),Xn(),d}function wa(x){let z=d;Ln(x?z.target:f),x&&c(T(z.target));let _=(z.reversed?!x:x)?z.away:z.home,{h:Zn}=qn(),Bn=Math.hypot(_.x-z.point.x,_.y-z.point.y)/Math.max(1,2*z.home.x);z.peek=!1,z.auto={start:performance.now(),from:{...z.point},to:_,complete:x,duration:Math.max(240,(620+z.home.x*.25)*Math.min(1,Bn+.15)),lift:(z.corner?-1:1)*Zn*.04*Math.min(1,Bn*2)},cancelAnimationFrame(y),y=requestAnimationFrame(W)}function Tr(x){f=x,En(x),l(Yn(T(x)),T(x))}async function Nt(x){if(!O(x)||(h=x,d&&Jn(d.auto?d.auto.complete:!1),x===f))return;w+=1;let z=w;n.classList.add("busy");let F=!0;try{await G(x)}catch{F=!1}finally{z===w&&n.classList.remove("busy")}z!==w||q.aborted||(!F||Ct()||Math.abs(x-f)>1?Tr(x):(bt(x,1),wa(!0)))}function jr(x,z,F){let _=f+z;return!O(_)||!D(_)?!1:(bt(_,x),d.peek=F,d.hovered=F,cancelAnimationFrame(y),y=requestAnimationFrame(W),!0)}Zi(n,{signal:q,measure:qn,isWide:b,session:()=>d,canTurn:x=>O(f+x),prefetch:x=>L(G(f+x)),begin:jr,play:wa,turn:x=>Nt(f+x)});function Ir(){let x=Yn(T(f));d&&Qn(),f=$(x),n.classList.toggle("flip-single",!b()),En(f),l(Yn(T(f)),T(f))}return p.addEventListener("change",Ir,{signal:q}),q.addEventListener("abort",()=>{w+=1,Qn(),I.remove(),n.innerHTML=""}),n.classList.toggle("flip-single",!b()),f=$(ua(r,e)),En(f),L(H(f)),{go:x=>Nt($(ua(x,e))),next:()=>Nt((h??f)+1),previous:()=>Nt((h??f)-1),atStart:()=>f===0,atEnd:()=>f===P(),pages:()=>T(f)}}var xn=null,gt=null,Pt=null;function yl(n,t){let e=n.fragment&&fa(t,n.pageCount);u.rdFlipEnd.classList.toggle("on",e),u.rdFlipEnd.textContent=e?o("rd.flipEnd"):""}function dr(n,t,e){if(gt&&gt.bookId===n.id)return;xe();let a=new AbortController;gt={bookId:n.id,abort:a},u.rdFlipBook.style.setProperty("--ratio",String(rr(n.ratios))),u.rdFlipBook.setAttribute("aria-label",B(n.title)),xn=ur({root:u.rdFlipBook,layer:u.rdPdfView,total:n.pageCount,start:t,url:i=>_n(n,i),label:i=>`${B(n.title)} — ${o("rd.page",{i,n:n.pageCount})}`,signal:a.signal,onPreview(i){Pt=i,e(null)},onChange(i,r){Pt=r,e(i)}}),Pt=xn.pages()}function xe(){gt&&(gt.abort.abort(),gt=null,xn=null,Pt=null,u.rdFlipEnd.classList.remove("on"))}var ha=()=>!!xn;function mr(n){xn&&xn.go(n)}function fr(n){xn&&(n>0?xn.next():xn.previous())}function hr(n){let t=Pt||xn.pages();return yl(n,t),{info:o("rd.page",{i:ir(t),n:n.pageCount}),atStart:Yn(t)===1,atEnd:fa(t,n.pageCount)}}var pr="(min-width: 700px)",vl=["pages","book","pdf"];function gr({saved:n,hasImages:t,hasPdf:e,wide:a}){if(!t)return"pdf";let i=vl.includes(n)?n:a?"book":"pages";return i==="pdf"&&!e?"pages":i}var kl=820,xl=16;function ql(n,t,e){let a=t>2?'loading="lazy"':"";return`<figure class="pg" id="pg-${t}" data-page="${t}" style="--r:${n.ratios[t-1]}">
        <div class="pg-sheet"><img src="${s(_n(n,t))}" alt="${s(B(n.title))} — ${s(ln(n,t))}" ${a} decoding="async"></div>
        <figcaption>${t} / ${e}</figcaption></figure>`}function wl(n,t){return`<button type="button" class="thumb" data-thumb="${t}" aria-label="${s(ln(n,t))}">
        <span style="aspect-ratio:1/${n.ratios[t-1]}"><img src="${s(_n(n,t))}" alt="" loading="lazy" decoding="async"></span><small>${t}</small></button>`}function zl(){let n=new Map;m.pageObserver=new IntersectionObserver(t=>{t.forEach(i=>n.set(Number(i.target.dataset.page),i.intersectionRatio));let e=m.page,a=-1;n.forEach((i,r)=>{i>a&&(a=i,e=r)}),a>0&&e!==m.page&&!m.scrollingTo&&pa(e)},{root:u.rdPages,threshold:[0,.25,.5,.75,1]}),u.rdPagesInner.querySelectorAll(".pg").forEach(t=>m.pageObserver.observe(t))}function Sl(n){m.pageObserver&&m.pageObserver.disconnect();let t=Array.from({length:n.pageCount},(e,a)=>a+1);u.rdPagesInner.innerHTML=t.map(e=>ql(n,e,n.pageCount)).join(""),u.rdThumbs.innerHTML=`<h2 class="rd-side-h">${s(o("rd.thumbs"))}</h2>`+t.map(e=>wl(n,e)).join(""),zl()}function pa(n){m.page=n,ga(),K.save(m.book.id,n,m.book.pageCount),history.replaceState(null,"",`#/read/local/${encodeURIComponent(m.book.id)}/${n}`)}function Ot(n=m.book){return gr({saved:m.view,hasImages:xt(n),hasPdf:!!In(n),wide:matchMedia(pr).matches})}function qe(n){ha()?fr(n):we(m.page+n)}var Ml=n=>n===null?ga():pa(n);function ga(){let n=m.book;if(!n||m.mode!=="pdf")return;let t=ha()?hr(n):null;u.pgInfo.textContent=t?t.info:o("rd.page",{i:m.page,n:n.pageCount}),u.pgPrev.disabled=t?t.atStart:m.page<=1,u.pgNext.disabled=t?t.atEnd:m.page>=n.pageCount,u.rdProg.style.width=m.page/n.pageCount*100+"%",u.rdThumbs.querySelectorAll(".thumb").forEach(a=>{let i=Number(a.dataset.thumb)===m.page;a.classList.toggle("active",i),i?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")});let e=u.rdThumbs.querySelector(".thumb.active");if(e&&!u.rdThumbs.hidden){let a=e.offsetTop-u.rdThumbs.clientHeight/2+e.offsetHeight/2;u.rdThumbs.scrollTo({top:a,behavior:"smooth"})}}function Ht(n,t=!0){let e=document.getElementById("pg-"+n);e&&(m.scrollingTo=!0,u.rdPages.scrollTo({top:e.offsetTop-xl,behavior:t?"smooth":"auto"}),clearTimeout(m.scrollTimer),m.scrollTimer=setTimeout(()=>{m.scrollingTo=!1},t?700:60))}function we(n){let t=m.book;if(!t||m.mode!=="pdf")return;let e=Math.min(Math.max(1,n),t.pageCount),a=Ot(t);if(a==="book"){mr(e);return}pa(e),a==="pdf"?yr(!0):Ht(e)}function ba(n=!0){u.rdPagesInner.classList.toggle("fit",m.fit),u.rdPagesInner.style.setProperty("--pg-max",Math.round(jt[m.zoom]*kl)+"px"),u.zoomFit.setAttribute("aria-pressed",String(m.fit)),u.zoomOut.disabled=!m.fit&&m.zoom<=0,u.zoomIn.disabled=!m.fit&&m.zoom>=jt.length-1,n&&requestAnimationFrame(()=>Ht(m.page,!1))}function $l(n){m.fit=!1,m.zoom=Math.min(jt.length-1,Math.max(0,n)),R.set("eb-pdf-zoom",m.zoom),R.set("eb-pdf-fit",!1),ba()}var Ft=n=>$l(m.fit?ye+n:m.zoom+n);function br(n){m.fit=n,R.set("eb-pdf-fit",n),ba()}function ze(n){m.view=n,R.set("eb-pdf-view",n),ya(),n==="pages"&&requestAnimationFrame(()=>Ht(m.page,!1))}function yr(n=!1){let t=In(m.book);if(!t)return;let e=u.rdNative.querySelector("iframe");e&&!n&&e.dataset.book===m.book.id||(e&&e.remove(),e=document.createElement("iframe"),e.dataset.book=m.book.id,e.title=B(m.book.title),e.src=`${t}#page=${m.page}&view=FitH`,u.rdNative.appendChild(e))}function vr(){let n=u.rdNative.querySelector("iframe");n&&n.remove()}function Ll(n){u.rdPdf.hidden=!n,u.rdExternal.hidden=!n,n&&(u.rdPdf.href=n,u.rdPdf.setAttribute("download",""),u.rdPdf.removeAttribute("target"),u.rdExternal.href=n,u.rdExternal.setAttribute("aria-label",o("act.openPdf")),u.rdExternal.title=o("act.openPdf"))}function ya(){let n=m.book,t=In(n);Ll(t),u.viewSwitch.hidden=!xt(n),u.viewPdf.hidden=!t;let e=Ot(n),a={pages:u.viewPages,book:u.viewBook,pdf:u.viewPdf},i={pages:"rd.viewPages",book:"rd.viewBook",pdf:"rd.viewPdf"};Object.entries(a).forEach(([l,c])=>{c.setAttribute("aria-pressed",String(e===l)),c.lastElementChild.textContent=o(i[l])}),m.renderedPdf!==n.id&&(m.renderedPdf=n.id,Sl(n)),u.rdPages.hidden=e!=="pages",u.rdThumbs.hidden=e!=="pages",u.rdFloat.hidden=e==="pdf",[u.zoomOut,u.zoomIn,u.zoomFit,u.zoomSep].forEach(l=>{l.hidden=e!=="pages"}),u.rdFlip.hidden=e!=="book",e==="book"?dr(n,m.page,Ml):xe(),u.rdNative.hidden=e!=="pdf",e==="pdf"?yr():vr();let r=n.fragment?o("rd.fragmentNote",{n:n.pageCount}):"";u.rdFootText.textContent=e==="pdf"?o("rd.pdfHint"):r,u.rdFoot.hidden=!u.rdFootText.textContent,ba(!1),ga()}function kr(){m.pageObserver&&m.pageObserver.disconnect(),xe(),vr(),m.renderedPdf=null,u.rdPagesInner.innerHTML="",u.rdThumbs.innerHTML=""}var El="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms";function Al(n){return n?J(n)+(n.authors&&n.authors.length?" — "+n.authors[0]:""):o("rd.iaFallback")}function xr(){let n=jn(m.iaId);u.rdSec.textContent="Internet Archive · "+o("badge.full"),u.rdBook.textContent=Al(m.book),u.rdPdf.hidden=!1,u.rdPdf.href=n.pdf,u.rdPdf.removeAttribute("download"),u.rdPdf.setAttribute("target","_blank"),u.rdExternal.href=n.details,u.rdExternal.setAttribute("aria-label",o("act.archive")),u.rdExternal.title=o("act.archive"),u.rdFootText.textContent=o("rd.iaNote"),u.rdFoot.hidden=!1;let t=u.rdFrame.querySelector("iframe");if(t&&t.dataset.ia===m.iaId)return;t&&t.remove(),u.rdFrame.classList.remove("loaded");let e=document.createElement("iframe");e.dataset.ia=m.iaId,e.src=n.embed,e.title=u.rdBook.textContent,e.allow="fullscreen",e.setAttribute("allowfullscreen",""),e.referrerPolicy="no-referrer-when-downgrade",e.setAttribute("sandbox",El),e.addEventListener("load",()=>u.rdFrame.classList.add("loaded")),u.rdFrame.appendChild(e)}function va(){let n=u.rdFrame.querySelector("iframe");n&&n.remove()}var Tl=["reader","rdClose","rdSec","rdBook","fsMinus","fsPlus","rdPdf","rdExternal","tocBtn","rdProgressBar","rdProg","rdBody","rdToc","rdKicker","rdChTitle","rdContent","rdNav","rdFrame","rdFoot","rdFootText","rdPdfView","rdThumbs","rdPages","rdPagesInner","rdNative","rdFloat","pgPrev","pgNext","pgInfo","zoomOut","zoomIn","zoomFit","zoomSep","viewSwitch","viewPages","viewBook","viewPdf","rdFlip","rdFlipBook","rdFlipEnd"];function jl(n){let t=N.find(e=>e.id===n.genre);u.rdSec.textContent=(t?X(t):o("badge.local"))+" · "+o("badge.local"),u.rdBook.textContent=B(n.title)}function Se(){let n=m.mode;if(u.rdBody.hidden=n!=="text",u.rdProgressBar.hidden=n==="ia",u.fsMinus.hidden=n!=="text",u.fsPlus.hidden=n!=="text",u.tocBtn.hidden=n!=="text",u.rdFrame.hidden=n!=="ia",u.rdPdfView.hidden=n!=="pdf",u.viewSwitch.hidden=n!=="pdf",u.rdExternal.hidden=n==="text",u.rdFoot.hidden=n==="text",n!=="ia"&&va(),n==="ia"){xr();return}jl(m.book),n==="text"?Yi():ya()}function xa({returnHash:n,fromApp:t}={}){u.reader.hidden&&(m.lastFocus=document.activeElement,m.returnHash=n||"#/books",m.fromApp=!!t,u.reader.hidden=!1,ft.lock("reader"),u.rdClose.focus({focusVisible:!1}))}function Il(n,t,e){let a=Math.min(Math.max(0,t|0),n.chapters.length-1),i=m.book!==n||m.mode!=="text";Object.assign(m,{mode:"text",book:n,chapter:a,iaId:null}),K.save(n.id,a,n.chapters.length),xa(e),Se(),u.rdBody.scrollTop=0,u.rdToc.classList.remove("open"),i&&ve(m.fontSize)}function Cl(n,t,e){let a=Math.min(Math.max(1,t|0||1),Math.max(1,n.pageCount)),i=m.mode==="pdf"&&m.book===n;Object.assign(m,{mode:"pdf",book:n,iaId:null}),xa(e),i?we(a):(m.page=a,Se(),requestAnimationFrame(()=>Ht(a,!1))),K.save(n.id,a,n.pageCount)}function qr(n,t,e){n.format==="pdf"?Cl(n,t,e):Il(n,t,e)}function wr(n,t){return jn(n)?(Object.assign(m,{mode:"ia",iaId:n,book:ri(n)}),xa(t),Se(),!0):!1}function ka(){u.reader.hidden||(m.fromApp&&history.length>1?history.back():location.replace(m.returnHash))}function zr(){u.reader.hidden||(u.reader.hidden=!0,u.rdToc.classList.remove("open"),va(),kr(),m.mode=null,ft.unlock("reader"),m.lastFocus&&document.contains(m.lastFocus)&&m.lastFocus.focus())}function Pl(n){if(!u.reader.hidden){if(n.key==="Escape"){n.preventDefault(),ka();return}if(!n.target.closest("input, textarea, select")){if(m.mode==="text"){let t=m.book.chapters.length-1;n.key==="ArrowRight"&&m.chapter<t&&location.replace(Vn(m.book,m.chapter+1)),n.key==="ArrowLeft"&&m.chapter>0&&location.replace(Vn(m.book,m.chapter-1))}else if(m.mode==="pdf"&&Ot()!=="pdf"){let t={ArrowRight:1,PageDown:1,ArrowLeft:-1,PageUp:-1};if(t[n.key]&&(n.preventDefault(),qe(t[n.key])),Ot()!=="pages")return;(n.key==="+"||n.key==="=")&&Ft(1),n.key==="-"&&Ft(-1)}}}}function Ol(){u.rdClose.addEventListener("click",ka),u.fsMinus.addEventListener("click",()=>ve(m.fontSize-1)),u.fsPlus.addEventListener("click",()=>ve(m.fontSize+1)),u.tocBtn.addEventListener("click",()=>{let n=u.rdToc.classList.toggle("open");u.tocBtn.setAttribute("aria-expanded",String(n))}),u.rdToc.addEventListener("click",n=>{n.target.closest("a")&&u.rdToc.classList.remove("open")}),u.rdNav.addEventListener("click",n=>{n.target.closest('[data-rd="back"]')&&ka()}),u.pgPrev.addEventListener("click",()=>qe(-1)),u.pgNext.addEventListener("click",()=>qe(1)),u.zoomOut.addEventListener("click",()=>Ft(-1)),u.zoomIn.addEventListener("click",()=>Ft(1)),u.zoomFit.addEventListener("click",()=>br(!m.fit)),u.viewPages.addEventListener("click",()=>ze("pages")),u.viewBook.addEventListener("click",()=>ze("book")),u.viewPdf.addEventListener("click",()=>ze("pdf")),u.rdThumbs.addEventListener("click",n=>{let t=n.target.closest("[data-thumb]");t&&we(Number(t.dataset.thumb))})}function Sr(){Tl.forEach(n=>{u[n]=E("#"+n)}),Ol(),u.reader.addEventListener("click",n=>{let t=n.target.closest('a[href^="#/read/local/"]');!t||n.ctrlKey||n.metaKey||n.shiftKey||(n.preventDefault(),location.replace(t.getAttribute("href")))}),document.addEventListener("keydown",Pl),on(()=>{u.reader.hidden||Se()})}function Mr(n){let t=String(n||"").replace(/^#\/?/,""),[e,a=""]=t.split("?");return{parts:e.split("/").filter(Boolean).map(r=>{try{return decodeURIComponent(r)}catch{return r}}),params:new URLSearchParams(a)}}var Hl={home:{hide:()=>{}},catalog:{hide:qi},book:{hide:_i},shelf:{hide:()=>{}}},Wn=null,$r=!1,Lr="#/";function Bt(n){if(Wn===n)return;let t=Wn==="book"?Bi():null;if(Wn&&Hl[Wn].hide(),Wn=n,dn("main > .view").forEach(e=>{e.hidden=e.id!==`view-${n}`}),E("#contacts").hidden=n!=="home",t){let e=document.querySelector(`#view-${n} .bcard[data-uid="${CSS.escape(t)}"] .volume-box`);wt(e)}}function Fl(n){Wn||(Bt("catalog"),Ze(Pn(nn)),$n("books"));let t={returnHash:Lr,fromApp:$r};if(n[1]==="local"){let e=_t(n[2]);if(e){qr(e,Number.parseInt(n[3],10)||0,t);return}}else if(n[1]==="ia"&&Q(n[2])&&wr(n[2],t))return;location.replace("#/books")}function Bl(n){return Bt("book"),$n("books"),window.scrollTo(0,0),Di(n[1],n[2]||"").then(t=>{t||location.replace("#/books")})}function Nl(n){let t=Wn==="home";Bt("home"),n[0]==="contacts"?($n("contacts"),requestAnimationFrame(ge)):($n("home"),t||window.scrollTo(0,0))}function qa(){let{parts:n,params:t}=Mr(location.hash);if(Et(),n[0]==="read"){Fl(n);return}if(zr(),Lr=location.hash||"#/",n[0]==="books"||n[0]==="genre"){Bt("catalog");let e=ii(n,t);Ze(e),$n(e.genre||"books")}else{if(n[0]==="book"&&["local","ol","ia"].includes(n[1]))return Bl(n);n[0]==="shelf"?(Bt("shelf"),$n("shelf"),window.scrollTo(0,0),Gi()):Nl(n)}}function Er(){window.addEventListener("hashchange",n=>{$r=!0;let t=e=>new URL(e).hash.startsWith("#/read/");t(n.oldURL)||t(n.newURL)?qa():qt(qa)}),qa()}function Rl(n){let{ru:t,uz:e}=An,a=N.find(c=>c.id===n.genre),i=n.subjects.flatMap(c=>[c,t["subj."+c]||"",e["subj."+c]||""]),r=a?[a.ru,a.uz,a.subject]:[],l=[t["type."+n.type]||"",e["type."+n.type]||""];return i.concat(r,l).join(" ")}function Ar(){let n=ja();Z.build(n,Ia(),Rl),ra(),$e(),oa(),ia(),ta(),Oi({onContacts:()=>{document.getElementById("contacts").hidden?location.hash="#/contacts":ge()}}),Ui(),Vi(),kn.onChange(aa),ni(),ei(),Sr(),xi(),Ti(),zi(),Cn(E("#arrivalsScroller")),on(()=>{oa(),ia(),ta(),ra()}),Er()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ar):Ar();})();
