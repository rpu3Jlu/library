(()=>{var E=(t,n=document)=>n.querySelector(t),pt=(t,n=document)=>Array.from(n.querySelectorAll(t));var B=[{id:"economics",subject:"economics",ru:"Экономика",uz:"Iqtisodiyot",icon:"chart",subs:["finance","insurance","management","marketing","economic history","macroeconomics","microeconomics"]},{id:"programming",subject:"computer programming",ru:"Программирование",uz:"Dasturlash",icon:"code",subs:["information technology","management information systems","python","javascript","algorithms","databases"]},{id:"law",subject:"law",ru:"Право",uz:"Huquq",icon:"scale",subs:["constitutional law","civil law","criminal law","international law","conflict of laws","comparative law","maritime law","jurisprudence","political science"]}],on=[{code:"rus",ru:"Русский",uz:"Rus tili"},{code:"uzb",ru:"Узбекский",uz:"O'zbek tili"},{code:"eng",ru:"Английский",uz:"Ingliz tili"},{code:"ger",ru:"Немецкий",uz:"Nemis tili"}],sn=["textbook","lectures","monograph","journal","collection","laws","business","popular","stories","guide"],bt=Object.freeze({pageSize:20,debounceMs:400,minQueryLength:3,defaultFullOnly:!0,minYear:1450});var Da={"about.p1":"Здесь собраны книги фонда института и открытые онлайн-библиотеки: Open Library, Internet Archive, OpenAlex и Викитека. Книги фонда открываются прямо на сайте и ищутся по тексту страниц, в том числе без интернета.","about.p2":"Это учебный проект, а не официальный ресурс СПбГУ. Филиал университета в Ташкенте работает с 2023 года, программы и условия приёма — на сайте филиала:","about.title":"О библиотеке","act.archive":"Открыть на archive.org","act.continue":"Продолжить","act.details":"Подробнее","act.detailsOf":"Подробнее о книге","act.fragment":"Фрагмент на Open Library","act.ol":"Открыть на Open Library","act.openPdf":"Открыть PDF","act.pdf":"Скачать PDF","act.publisher":"Открыть у издателя","act.read":"Читать","act.readFree":"Читать бесплатно","act.wikisource":"Открыть в Викитеке","badge.fragment":"Только фрагмент","badge.full":"Полная книга","badge.local":"Фонд института","badge.none":"Нет эл. версии","badge.oa":"Открытый доступ","badge.pdf":"PDF · {n} стр.","badge.ws":"Текст на сайте","book.similar":"Похожие издания","c.addr":"Адрес","c.mail":"Эл. почта","c.phone":"Телефон","c.site":"Сайт","c.spb.kind":"Университет","c.tas.kind":"Филиал","card.fragment":"Фрагмент · Open Library","card.full":"Полный текст · Internet Archive","card.localPdf":"Фрагмент · {n} стр.","card.localText":"Полный текст · {n} гл.","card.none":"Только описание · Open Library","card.oa":"Открытый доступ · OpenAlex","card.ws":"Полный текст · Викитека","cat.crumb":"Каталог","cat.desc":"Фонд института и открытые онлайн-библиотеки: Open Library, Internet Archive, OpenAlex, Викитека. Поиск по названию, автору и тексту страниц — на русском, узбекском и английском, кириллицей или латиницей.","cat.genres":"Разделы","cat.subs":"Темы","cat.title":"Каталог книг","cont.title":"Продолжить чтение","contact.sub":"Санкт-Петербургский университет и его филиал в Ташкенте.","contact.title":"Контакты","doc.title":"Электронная библиотека СПбГУ","empty.fullOff":"Показать книги с ограниченным доступом","empty.reset":"Сбросить фильтры","empty.text":"Попробуйте изменить запрос:","empty.tip1":"проверьте написание или используйте более общее слово;","empty.tip2":"введите английское название — в Open Library больше всего книг на английском;","empty.tip3":"расширьте диапазон лет или выберите «Все языки».","empty.tipScript":"пишите кириллицей или латиницей — поиск понимает оба варианта;","empty.title":"Ничего не найдено","err.badKey":"Некорректный идентификатор книги.","err.http":"Онлайн-библиотека вернула ошибку. Повторите попытку.","err.network":"Не удалось связаться с онлайн-библиотекой. Проверьте интернет или повторите позже.","err.notFound":"Книга не найдена в онлайн-библиотеке.","err.offline":"Нет подключения к интернету. Проверьте сеть и повторите попытку.","err.parse":"Онлайн-библиотека прислала некорректный ответ.","err.partial":"Онлайн-книги не загрузились. Ниже — результаты из фонда института.","err.rateLimited":"Слишком много запросов к онлайн-библиотеке. Подождите минуту и повторите.","err.retry":"Повторить","err.server":"Онлайн-библиотека временно недоступна. Повторите попытку позже.","err.timeout":"Онлайн-библиотека не ответила за 10 секунд. Попробуйте ещё раз чуть позже.","err.title":"Не удалось загрузить книги","err.unknown":"Что-то пошло не так. Повторите попытку.","f.about":"Учебный проект: книги по экономике, праву и программированию в открытом доступе.","f.disclaimer":"Неофициальный учебный проект, не является ресурсом СПбГУ. Официальный сайт — spbu.ru","f.done":"Показать книги","f.field":"Искать в","f.from":"с","f.full":"Только полные книги","f.fullHint":"Можно читать целиком","f.lang":"Язык книги","f.langAll":"Все языки","f.more":"Ещё фильтры","f.reset":"Сбросить","f.sections":"Разделы","f.sort":"Сортировка","f.source":"Источник","f.sources":"Источники","f.to":"по","f.toggle":"Фильтры","f.type":"Тип издания","f.typeNote":"Тип издания указан только у книг фонда института, поэтому книги онлайн-библиотек скрыты.","f.years":"Годы издания","facts.books":"Изданий в фонде","facts.full":"Читаются целиком","facts.langs":"Языки изданий","facts.sections":"Разделы","field.all":"Везде","field.author":"Авторе","field.subject":"Теме","field.title":"Названии","genre.economics.desc":"Микро- и макроэкономика, финансы, менеджмент и финансовая грамотность.","genre.law.desc":"Теория государства и права, гражданское, уголовное, конституционное и международное право.","genre.programming.desc":"Языки программирования, алгоритмы, структуры данных и базы данных.","genres.all":"Все книги","genres.local":"В фонде: {n}","genres.more":"ещё {n}","genres.ol":"и книги онлайн-библиотек","genres.title":"Разделы","hero.popular":"Темы фонда:","hero.sub":"Учебники, монографии и журналы по экономике, праву и программированию из фонда института, а также книги открытых онлайн-библиотек. Ищите по названию, автору или тексту страниц.","hero.title":"Какая книга вам нужна?","hit.chapter":"гл. {n}","hit.page":"стр. {n}","hs.next":"Прокрутить вперёд","hs.prev":"Прокрутить назад","lang.group":"Язык сайта","level.beg":"Начальный","level.mid":"Средний","logo.home":"Библиотека СПбГУ — на главную","logo.sub":"Электронная библиотека","logo.word":"Библиотека","map.g":"Google Карты","map.y":"Яндекс Карты","md.chapters":"Глав","md.close":"Закрыть","md.desc":"Описание","md.descErr":"Не удалось загрузить описание.","md.editions":"Изданий","md.excerpt":"Фрагмент текста","md.hits":"Найдено по запросу","md.langs":"Язык","md.less":"Свернуть","md.level":"Уровень","md.license":"Лицензия","md.more":"Показать полностью","md.noDesc":"Описания у этой книги пока нет.","md.pages":"Страниц","md.pagesTitle":"Страницы","md.source":"Источник данных: Open Library","md.sourceIa":"Источник данных: Internet Archive","md.sourceOa":"Источник данных: OpenAlex","md.sourceWs":"Источник текста: Викитека","md.subjects":"Темы","md.toc":"Содержание","md.topic":"Тема","md.type":"Тип","md.year":"Первое издание","meta.noAuthor":"Автор не указан","meta.noYear":"Год не указан","nav.catalog":"Каталог","nav.contacts":"Контакты","nav.crumbs":"Навигационная цепочка","nav.home":"Главная","nav.main":"Основное меню","nav.menu":"Меню","nav.shelf":"Полка","nav.tabs":"Разделы сайта","new.all":"Весь фонд","new.sub":"Ознакомительные фрагменты изданий из фонда института: обложка, титульный лист и оглавление. Полные издания — в библиотеке института.","new.title":"Новые поступления","note.fragment":"Только ознакомительный фрагмент. Полную версию Open Library выдаёт по своим правилам, обычно после регистрации.","note.full":"Полный текст в общественном достоянии: читайте прямо на сайте или скачайте PDF из Internet Archive.","note.ia":"Полный текст в Internet Archive: читайте прямо на сайте или откройте запись на archive.org.","note.local":"Книга из фонда института — доступна полностью: читайте на сайте или скачайте PDF.","note.localPdf":"Ознакомительный фрагмент из фонда института ({n} стр.): обложка, титульный лист и содержание. Листайте на сайте или скачайте PDF.","note.none":"Электронной версии нет — доступны только сведения о книге.","note.oa":"Книга в открытом доступе. Её текст хранится у издателя или в репозитории — ссылка ведёт туда.","note.oaPdf":"Книга в открытом доступе: PDF открывается на сайте издателя или репозитория.","note.ws":"Текст из Викитеки, свободной библиотеки: читайте прямо на сайте или откройте оригинал.","rd.back":"Вернуться в каталог","rd.bigger":"Увеличить шрифт","rd.chapter":"Глава {i} из {n}","rd.close":"Закрыть читалку","rd.end":"Конец книги","rd.fit":"Целиком","rd.flipEnd":"Здесь заканчиваются страницы скана: это фрагмент, а не вся книга. Полный текст — в библиотеке института.","rd.fragmentNote":"Ознакомительный фрагмент: {n} стр. Полный текст книги — в библиотеке института.","rd.iaFallback":"Книга Internet Archive","rd.iaNote":"Книга в общественном достоянии. Текст предоставлен Internet Archive.","rd.loading":"Загружаем книгу из Internet Archive…","rd.next":"Следующая глава","rd.nextPage":"Следующая страница","rd.page":"Стр. {i} из {n}","rd.pdfHint":"Если PDF не отображается (так бывает на телефонах), нажмите «Открыть PDF» или переключитесь на «Страницы».","rd.prev":"Предыдущая глава","rd.prevPage":"Предыдущая страница","rd.smaller":"Уменьшить шрифт","rd.thumbs":"Страницы","rd.toc":"Содержание","rd.toolbar":"Листание и масштаб","rd.view":"Режим просмотра","rd.viewBook":"Книга","rd.viewPages":"Страницы","rd.viewPdf":"PDF","rd.wsLoading":"Загружаем текст из Викитеки…","rd.wsNote":"Текст взят из Викитеки (лицензия CC BY-SA). Правки и соседние главы — на сайте Викитеки.","rd.zoomIn":"Увеличить","rd.zoomOut":"Уменьшить","res.found":"Найдено: {n}","res.fullNote":"Показаны только полные книги. Это в основном издания в общественном достоянии, поэтому новых книг среди них мало.","res.loadingMore":"Загружаем…","res.more":"Показать ещё","res.searching":"Ищем книги…","res.showAll":"Показать все книги","res.shown":"Показано {a} из {b}","res.split":"фонд института — {a}, {src} — {b}","res.uzbNote":"Книг на узбекском в Open Library мало: попробуйте искать без фильтра языка. В фонде института на узбекском есть учебные тексты и часть изданий.","search.all":"Все результаты","search.btn":"Найти","search.didYouMean":"Возможно, вы искали:","search.inText":"Найдено в тексте","search.label":"Поиск книг","search.min":"Введите не меньше {n} символов","search.none":"Ничего не нашлось. Попробуйте другое слово или английское название.","search.ph":"Например, «Звеков»","search.ph.short":"Название или автор","shelf.add":"На полку","shelf.count":"{src}: {n}","shelf.empty":"Под выбранные фильтры книг не нашлось.","shelf.emptyText":"Здесь пока пусто. Откройте книгу и нажмите «На полку», чтобы вернуться к ней позже.","shelf.lead":"Книги, которые вы отложили. Полка хранится в этом браузере.","shelf.remove":"На полке","shelf.seeAll":"Смотреть все","shelf.title":"Моя полка","shelf.toCatalog":"Перейти в каталог",skip:"Перейти к содержимому","sort.new":"Сначала новые","sort.old":"Сначала старые","sort.rel":"По релевантности","sort.title":"По названию","spb.addr":"199034, Санкт-Петербург, Университетская наб., д. 7–9","src.all":"Все источники","src.ia":"Internet Archive","src.local":"Фонд института","src.oa":"OpenAlex","src.ol":"Open Library","src.remote":"онлайн-источники","src.ws":"Викитека","sub.all":"Все темы","subj.algorithms":"Алгоритмы","subj.civil law":"Гражданское право","subj.comparative law":"Сравнительное правоведение","subj.computer networks":"Компьютерные сети","subj.conflict of laws":"Международное частное право","subj.constitutional law":"Конституционное право","subj.criminal law":"Уголовное право","subj.databases":"Базы данных","subj.economic history":"История экономики","subj.finance":"Финансы","subj.information technology":"Информационные технологии","subj.insurance":"Страхование","subj.international law":"Международное право","subj.javascript":"JavaScript","subj.jurisprudence":"Теория и философия права","subj.macroeconomics":"Макроэкономика","subj.management":"Менеджмент","subj.management information systems":"Информационные системы","subj.maritime law":"Морское право","subj.marketing":"Маркетинг","subj.microeconomics":"Микроэкономика","subj.notary":"Нотариат","subj.political science":"Политология","subj.python":"Python","subj.society":"Общество","tab.spb":"Санкт-Петербург","tab.tas":"Ташкент","tas.addr":"Ташкент, Мирабадский район, ул. Шахрисабз, 16 (ст. метро «Ойбек»)","theme.toggle":"Сменить тему","type.all":"Любой тип","type.business":"Деловая литература","type.collection":"Сборник трудов","type.guide":"Учебный материал","type.journal":"Научный журнал","type.laws":"Законодательство","type.lectures":"Курс лекций","type.monograph":"Монография","type.popular":"Научно-популярная","type.stories":"Сборник историй","type.textbook":"Учебник"};var Ua={"about.p1":"Bu yerda institut fondi kitoblari va ochiq onlayn kutubxonalar jamlangan: Open Library, Internet Archive, OpenAlex va Vikimanba. Fond kitoblari to'g'ridan-to'g'ri saytda ochiladi va sahifalar matni bo'yicha, jumladan internetsiz ham qidiriladi.","about.p2":"Bu o'quv loyihasi, SPbDUning rasmiy resursi emas. Universitetning Toshkentdagi filiali 2023-yildan beri ishlaydi, dasturlar va qabul shartlari — filial saytida:","about.title":"Kutubxona haqida","act.archive":"archive.org'da ochish","act.continue":"Davom ettirish","act.details":"Batafsil","act.detailsOf":"Kitob haqida batafsil","act.fragment":"Open Library'dagi parcha","act.ol":"Open Library'da ochish","act.openPdf":"PDF ochish","act.pdf":"PDF yuklab olish","act.publisher":"Nashriyot saytida ochish","act.read":"O'qish","act.readFree":"Bepul o'qish","act.wikisource":"Vikimanbada ochish","badge.fragment":"Faqat parcha","badge.full":"To'liq kitob","badge.local":"Institut fondi","badge.none":"Elektron versiyasi yo'q","badge.oa":"Ochiq kirish","badge.pdf":"PDF · {n} bet","badge.ws":"Saytda matn","book.similar":"O'xshash nashrlar","c.addr":"Manzil","c.mail":"Elektron pochta","c.phone":"Telefon","c.site":"Sayt","c.spb.kind":"Universitet","c.tas.kind":"Filial","card.fragment":"Parcha · Open Library","card.full":"To'liq matn · Internet Archive","card.localPdf":"Parcha · {n} bet","card.localText":"To'liq matn · {n} bob","card.none":"Faqat tavsif · Open Library","card.oa":"Ochiq kirish · OpenAlex","card.ws":"To'liq matn · Vikimanba","cat.crumb":"Katalog","cat.desc":"Institut fondi va ochiq onlayn kutubxonalar: Open Library, Internet Archive, OpenAlex, Vikimanba. Nomi, muallifi va sahifalar matni bo'yicha qidiruv — rus, o'zbek va ingliz tillarida, kirill yoki lotin yozuvida.","cat.genres":"Bo'limlar","cat.subs":"Mavzular","cat.title":"Kitoblar katalogi","cont.title":"O'qishni davom ettirish","contact.sub":"Sankt-Peterburg universiteti va uning Toshkentdagi filiali.","contact.title":"Aloqa","doc.title":"SPbDU elektron kutubxonasi","empty.fullOff":"Cheklangan kirishli kitoblarni ham ko'rsatish","empty.reset":"Filtrlarni tozalash","empty.text":"So'rovni o'zgartirib ko'ring:","empty.tip1":"imloni tekshiring yoki umumiyroq so'z ishlating;","empty.tip2":"inglizcha nomini kiriting — Open Library'da eng ko'p kitoblar ingliz tilida;","empty.tip3":"yillar oralig'ini kengaytiring yoki «Barcha tillar»ni tanlang.","empty.tipScript":"kirill yoki lotin yozuvida yozing — qidiruv ikkalasini ham tushunadi;","empty.title":"Hech narsa topilmadi","err.badKey":"Kitob identifikatori noto'g'ri.","err.http":"Onlayn kutubxona xatolik qaytardi. Qayta urinib ko'ring.","err.network":"Onlayn kutubxona bilan bog'lanib bo'lmadi. Internetni tekshiring yoki keyinroq urinib ko'ring.","err.notFound":"Kitob onlayn kutubxonada topilmadi.","err.offline":"Internetga ulanish yo'q. Tarmoqni tekshiring va qayta urinib ko'ring.","err.parse":"Onlayn kutubxona noto'g'ri javob yubordi.","err.partial":"Onlayn kitoblar yuklanmadi. Quyida — institut fondidagi natijalar.","err.rateLimited":"Onlayn kutubxonaga so'rovlar juda ko'p. Bir daqiqa kuting va qayta urinib ko'ring.","err.retry":"Qayta urinish","err.server":"Onlayn kutubxona vaqtincha ishlamayapti. Keyinroq urinib ko'ring.","err.timeout":"Onlayn kutubxona 10 soniya ichida javob bermadi. Birozdan so'ng qayta urinib ko'ring.","err.title":"Kitoblarni yuklab bo'lmadi","err.unknown":"Nimadir xato ketdi. Qayta urinib ko'ring.","f.about":"O'quv loyihasi: iqtisodiyot, huquq va dasturlash bo'yicha ochiq kitoblar.","f.disclaimer":"Norasmiy o'quv loyihasi, SPbDU resursi emas. Rasmiy sayt — spbu.ru","f.done":"Kitoblarni ko'rsatish","f.field":"Qayerdan qidirish","f.from":"dan","f.full":"Faqat to'liq kitoblar","f.fullHint":"To'liq o'qish mumkin","f.lang":"Kitob tili","f.langAll":"Barcha tillar","f.more":"Qo'shimcha filtrlar","f.reset":"Tozalash","f.sections":"Bo'limlar","f.sort":"Saralash","f.source":"Manba","f.sources":"Manbalar","f.to":"gacha","f.toggle":"Filtrlar","f.type":"Nashr turi","f.typeNote":"Nashr turi faqat institut fondidagi kitoblarda ko'rsatilgan, shuning uchun onlayn kutubxonalar kitoblari yashirildi.","f.years":"Nashr yillari","facts.books":"Fonddagi nashrlar","facts.full":"To‘liq o‘qiladi","facts.langs":"Nashrlar tillari","facts.sections":"Bo‘limlar","field.all":"Hamma joyda","field.author":"Muallifida","field.subject":"Mavzusida","field.title":"Nomida","genre.economics.desc":"Mikro- va makroiqtisodiyot, moliya, menejment va moliyaviy savodxonlik.","genre.law.desc":"Davlat va huquq nazariyasi, fuqarolik, jinoyat, konstitutsiyaviy va xalqaro huquq.","genre.programming.desc":"Dasturlash tillari, algoritmlar, ma'lumotlar tuzilmalari va ma'lumotlar bazalari.","genres.all":"Barcha kitoblar","genres.local":"Fondda: {n}","genres.more":"yana {n}","genres.ol":"va onlayn kutubxonalar kitoblari","genres.title":"Bo'limlar","hero.popular":"Fond mavzulari:","hero.sub":"Institut fondidagi iqtisodiyot, huquq va dasturlash bo'yicha darsliklar, monografiyalar va jurnallar hamda ochiq onlayn kutubxonalar kitoblari. Nomi, muallifi yoki sahifalar matni bo'yicha qidiring.","hero.title":"Sizga qaysi kitob kerak?","hit.chapter":"{n}-bob","hit.page":"{n}-bet","hs.next":"Oldinga aylantirish","hs.prev":"Orqaga aylantirish","lang.group":"Sayt tili","level.beg":"Boshlang'ich","level.mid":"O'rta","logo.home":"SPbDU kutubxonasi — bosh sahifa","logo.sub":"Elektron kutubxona","logo.word":"Kutubxona","map.g":"Google Xaritalar","map.y":"Yandex Xaritalar","md.chapters":"Boblar","md.close":"Yopish","md.desc":"Tavsif","md.descErr":"Tavsifni yuklab bo'lmadi.","md.editions":"Nashrlar","md.excerpt":"Matndan parcha","md.hits":"So'rov bo'yicha topildi","md.langs":"Til","md.less":"Qisqartirish","md.level":"Daraja","md.license":"Litsenziya","md.more":"To'liq ko'rsatish","md.noDesc":"Bu kitob uchun hozircha tavsif yo'q.","md.pages":"Sahifalar","md.pagesTitle":"Sahifalar","md.source":"Ma'lumotlar manbai: Open Library","md.sourceIa":"Ma'lumotlar manbai: Internet Archive","md.sourceOa":"Ma'lumotlar manbai: OpenAlex","md.sourceWs":"Matn manbai: Vikimanba","md.subjects":"Mavzular","md.toc":"Mundarija","md.topic":"Mavzu","md.type":"Turi","md.year":"Birinchi nashr","meta.noAuthor":"Muallif ko'rsatilmagan","meta.noYear":"Yili ko'rsatilmagan","nav.catalog":"Katalog","nav.contacts":"Aloqa","nav.crumbs":"Navigatsiya zanjiri","nav.home":"Bosh sahifa","nav.main":"Asosiy menyu","nav.menu":"Menyu","nav.shelf":"Javon","nav.tabs":"Sayt bo'limlari","new.all":"Butun fond","new.sub":"Institut fondidagi nashrlardan tanishuv parchalari: muqova, titul varag'i va mundarija. To'liq nashrlar — institut kutubxonasida.","new.title":"Yangi kelgan kitoblar","note.fragment":"Faqat tanishuv parchasi. To'liq versiyani Open Library o'z qoidalariga ko'ra, odatda ro'yxatdan o'tgandan keyin beradi.","note.full":"To'liq matn ommaviy mulkda: to'g'ridan-to'g'ri saytda o'qing yoki Internet Archive'dan PDF yuklab oling.","note.ia":"To'liq matn Internet Archive'da: to'g'ridan-to'g'ri saytda o'qing yoki archive.org'dagi yozuvni oching.","note.local":"Institut fondidagi kitob — to'liq mavjud: saytda o'qing yoki PDF yuklab oling.","note.localPdf":"Institut fondidan tanishuv parchasi ({n} bet): muqova, titul varag'i va mundarija. Saytda varaqlang yoki PDF yuklab oling.","note.none":"Elektron versiyasi yo'q — faqat kitob haqidagi ma'lumotlar mavjud.","note.oa":"Kitob ochiq kirishda. Uning matni nashriyot yoki repozitoriyda saqlanadi — havola o'sha yerga olib boradi.","note.oaPdf":"Kitob ochiq kirishda: PDF nashriyot yoki repozitoriy saytida ochiladi.","note.ws":"Vikimanba — erkin kutubxonadan olingan matn (rus tilida): to'g'ridan-to'g'ri saytda o'qing yoki asl nusxasini oching.","rd.back":"Katalogga qaytish","rd.bigger":"Shriftni kattalashtirish","rd.chapter":"{i}-bob · jami {n}","rd.close":"O'quvchini yopish","rd.end":"Kitob oxiri","rd.fit":"To‘liq","rd.flipEnd":"Skanerlangan sahifalar shu yerda tugaydi: bu kitobning bir qismi, to'liq emas. To'liq matn — institut kutubxonasida.","rd.fragmentNote":"Tanishuv parchasi: {n} bet. Kitobning to'liq matni — institut kutubxonasida.","rd.iaFallback":"Internet Archive kitobi","rd.iaNote":"Kitob ommaviy mulkda. Matn Internet Archive tomonidan taqdim etilgan.","rd.loading":"Kitob Internet Archive'dan yuklanmoqda…","rd.next":"Keyingi bob","rd.nextPage":"Keyingi sahifa","rd.page":"{i}-bet / {n}","rd.pdfHint":"Agar PDF ko'rinmasa (telefonlarda shunday bo'ladi), «PDF ochish» tugmasini bosing yoki «Sahifalar» rejimiga o'ting.","rd.prev":"Oldingi bob","rd.prevPage":"Oldingi sahifa","rd.smaller":"Shriftni kichraytirish","rd.thumbs":"Sahifalar","rd.toc":"Mundarija","rd.toolbar":"Varaqlash va masshtab","rd.view":"Ko'rish rejimi","rd.viewBook":"Kitob","rd.viewPages":"Sahifalar","rd.viewPdf":"PDF","rd.wsLoading":"Vikimanbadan matn yuklanmoqda…","rd.wsNote":"Matn Vikimanbadan olingan (CC BY-SA litsenziyasi). Tuzatishlar va qo'shni boblar — Vikimanba saytida.","rd.zoomIn":"Kattalashtirish","rd.zoomOut":"Kichraytirish","res.found":"Topildi: {n}","res.fullNote":"Faqat to'liq kitoblar ko'rsatilmoqda. Ular asosan ommaviy mulkka o'tgan nashrlar, shuning uchun yangi kitoblar kam.","res.loadingMore":"Yuklanmoqda…","res.more":"Yana ko'rsatish","res.searching":"Kitoblar qidirilmoqda…","res.showAll":"Barcha kitoblarni ko'rsatish","res.shown":"{b} tadan {a} tasi ko'rsatildi","res.split":"institut fondi — {a}, {src} — {b}","res.uzbNote":"Open Libraryda o'zbek tilidagi kitoblar kam: til filtrisiz qidirib ko'ring. Institut fondida o'zbek tilida o'quv matnlari va nashrlarning bir qismi bor.","search.all":"Barcha natijalar","search.btn":"Qidirish","search.didYouMean":"Balki siz buni qidirgandirsiz:","search.inText":"Matndan topildi","search.label":"Kitob qidirish","search.min":"Kamida {n} ta belgi kiriting","search.none":"Hech narsa topilmadi. Boshqa so'z yoki inglizcha nomni sinab ko'ring.","search.ph":"Masalan, «Zvekov»","search.ph.short":"Nomi yoki muallifi","shelf.add":"Javonga","shelf.count":"{src}: {n}","shelf.empty":"Tanlangan filtrlar bo'yicha kitob topilmadi.","shelf.emptyText":"Hozircha bo'sh. Kitobni oching va keyinroq qaytish uchun «Javonga» tugmasini bosing.","shelf.lead":"Siz ajratib qo'ygan kitoblar. Javon shu brauzerda saqlanadi.","shelf.remove":"Javonda","shelf.seeAll":"Barchasini ko'rish","shelf.title":"Mening javonim","shelf.toCatalog":"Katalogga o'tish",skip:"Asosiy qismga o'tish","sort.new":"Avval yangilari","sort.old":"Avval eskilari","sort.rel":"Mosligi bo'yicha","sort.title":"Nomi bo'yicha","spb.addr":"199034, Sankt-Peterburg, Universitetskaya sohili, 7–9-uy","src.all":"Barcha manbalar","src.ia":"Internet Archive","src.local":"Institut fondi","src.oa":"OpenAlex","src.ol":"Open Library","src.remote":"onlayn manbalar","src.ws":"Vikimanba","sub.all":"Barcha mavzular","subj.algorithms":"Algoritmlar","subj.civil law":"Fuqarolik huquqi","subj.comparative law":"Qiyosiy huquqshunoslik","subj.computer networks":"Kompyuter tarmoqlari","subj.conflict of laws":"Xalqaro xususiy huquq","subj.constitutional law":"Konstitutsiyaviy huquq","subj.criminal law":"Jinoyat huquqi","subj.databases":"Ma'lumotlar bazalari","subj.economic history":"Iqtisodiyot tarixi","subj.finance":"Moliya","subj.information technology":"Axborot texnologiyalari","subj.insurance":"Sug'urta","subj.international law":"Xalqaro huquq","subj.javascript":"JavaScript","subj.jurisprudence":"Huquq nazariyasi va falsafasi","subj.macroeconomics":"Makroiqtisodiyot","subj.management":"Menejment","subj.management information systems":"Axborot tizimlari","subj.maritime law":"Dengiz huquqi","subj.marketing":"Marketing","subj.microeconomics":"Mikroiqtisodiyot","subj.notary":"Notariat","subj.political science":"Siyosatshunoslik","subj.python":"Python","subj.society":"Jamiyat","tab.spb":"Sankt-Peterburg","tab.tas":"Toshkent","tas.addr":"Toshkent, Mirobod tumani, Shahrisabz ko'chasi, 16 («Oybek» metro bekati)","theme.toggle":"Mavzuni almashtirish","type.all":"Har qanday tur","type.business":"Biznes adabiyoti","type.collection":"Asarlar to'plami","type.guide":"O'quv materiali","type.journal":"Ilmiy jurnal","type.laws":"Qonunchilik","type.lectures":"Ma'ruzalar kursi","type.monograph":"Monografiya","type.popular":"Ilmiy-ommabop","type.stories":"Hikoyalar to'plami","type.textbook":"Darslik"};var _={get(t,n){try{let e=localStorage.getItem(t);return e===null?n:JSON.parse(e)}catch{return n}},set(t,n){try{localStorage.setItem(t,JSON.stringify(n))}catch{}}};function lt(t,n,e,a){let r=Number.parseInt(t,10);return Number.isFinite(r)?Math.min(e,Math.max(n,r)):a}var Ka=t=>String(t||"").replace(/^\p{L}/u,n=>n.toUpperCase()),vt=t=>Number(t||0).toLocaleString("ru-RU");var Ct={ru:Da,uz:Ua},ct=_.get("eb-lang","ru");Ct[ct]||(ct="ru");var Ga=new Set,ut=()=>ct;function o(t,n){let e=Ct[ct][t];return e===void 0&&(e=Ct.ru[t]),e===void 0?t:(n&&(e=e.replace(/\{(\w+)\}/g,(a,r)=>n[r]!==void 0?String(n[r]):a)),e)}var An=t=>Ct[ct][t]!==void 0||Ct.ru[t]!==void 0,R=t=>t&&(t[ct]||t.ru)||"",Z=t=>t?t[ct]||t.ru:"",Mt=t=>An("subj."+t)?o("subj."+t):Ka(t);function Wa(t){let n=on.find(e=>e.code===t);return n?n[ct]||n.ru:String(t||"").toUpperCase()}function Re(t=document){document.documentElement.lang=ct,document.title=o("doc.title"),t.querySelectorAll("[data-i18n]").forEach(n=>{n.textContent=o(n.dataset.i18n)}),t.querySelectorAll("[data-i18n-html]").forEach(n=>{n.innerHTML=o(n.dataset.i18nHtml)}),t.querySelectorAll("[data-i18n-ph]").forEach(n=>{n.placeholder=o(n.dataset.i18nPh)}),t.querySelectorAll("[data-i18n-aria]").forEach(n=>{n.setAttribute("aria-label",o(n.dataset.i18nAria))}),t.querySelectorAll("[data-i18n-title]").forEach(n=>{n.title=o(n.dataset.i18nTitle)})}function Va(t){!Ct[t]||t===ct||(ct=t,_.set("eb-lang",t),Re(),Ga.forEach(n=>n(ct)))}var dt=t=>Ga.add(t);var Be=[{id:"eco-basics",genre:"economics",subjects:["microeconomics","macroeconomics"],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Основы экономики",uz:"Iqtisodiyot asoslari"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Ключевые идеи экономики: выбор, спрос и предложение, деньги и инфляция.",uz:"Iqtisodiyotning asosiy g'oyalari: tanlov, talab va taklif, pul va inflyatsiya."},pdf:{ru:"books/eco-basics.ru.pdf",uz:"books/eco-basics.uz.pdf"},chapters:[{title:{ru:"Что изучает экономика",uz:"Iqtisodiyot nimani o'rganadi"},content:{ru:["Экономика — наука о том, как люди, компании и государства распределяют ограниченные ресурсы между безграничными потребностями. Время, деньги, земля, труд и знания всегда в дефиците, поэтому любое решение — это выбор.","Ключевое понятие экономики — альтернативная стоимость: ценность лучшей из упущенных возможностей. Если студент тратит вечер на подработку, его альтернативной стоимостью может быть подготовка к экзамену или отдых.","Экономику принято делить на микроэкономику, изучающую поведение отдельных покупателей и фирм, и макроэкономику, которая рассматривает страну целиком: производство, занятость, цены и экономический рост."],uz:["Iqtisodiyot — odamlar, kompaniyalar va davlatlar cheklangan resurslarni cheksiz ehtiyojlar o'rtasida qanday taqsimlashini o'rganadigan fan. Vaqt, pul, yer, mehnat va bilim doimo yetishmaydi, shuning uchun har bir qaror — bu tanlovdir.","Iqtisodiyotning asosiy tushunchasi — muqobil xarajat, ya'ni qo'ldan boy berilgan eng yaxshi imkoniyatning qiymati. Agar talaba kechqurunni qo'shimcha ishga sarflasa, uning muqobil xarajati imtihonga tayyorgarlik yoki dam olish bo'lishi mumkin.","Iqtisodiyot odatda mikroiqtisodiyot va makroiqtisodiyotga bo'linadi. Mikroiqtisodiyot alohida xaridorlar va firmalarning xulq-atvorini, makroiqtisodiyot esa butun mamlakatni — ishlab chiqarish, bandlik, narxlar va iqtisodiy o'sishni o'rganadi."]}},{title:{ru:"Спрос и предложение",uz:"Talab va taklif"},content:{ru:["Спрос показывает, сколько товара покупатели готовы приобрести по разным ценам. Обычно чем выше цена, тем меньше желающих купить — это закон спроса.","Предложение отражает, сколько товара продавцы готовы продать по разным ценам. Высокая цена делает производство выгоднее, поэтому предложение растёт вместе с ценой.","Точка, где кривые спроса и предложения пересекаются, называется равновесием. Если цена выше равновесной, возникает избыток товара, если ниже — дефицит. Рынок постоянно стремится к равновесию."],uz:["Talab xaridorlar turli narxlarda qancha tovar sotib olishga tayyor ekanini ko'rsatadi. Odatda narx qanchalik yuqori bo'lsa, sotib olishni istovchilar shunchalik kam bo'ladi — bu talab qonunidir.","Taklif sotuvchilar turli narxlarda qancha tovar sotishga tayyor ekanini aks ettiradi. Yuqori narx ishlab chiqarishni foydaliroq qiladi, shuning uchun taklif narx bilan birga o'sadi.","Talab va taklif egri chiziqlari kesishgan nuqta muvozanat deb ataladi. Narx muvozanatdan yuqori bo'lsa, tovar ortiqchaligi, past bo'lsa — taqchillik yuzaga keladi. Bozor doimo muvozanatga intiladi."]}},{title:{ru:"Деньги и инфляция",uz:"Pul va inflyatsiya"},content:{ru:["Деньги выполняют три функции: служат средством обмена, мерой стоимости и средством сбережения. Без денег людям пришлось бы искать партнёра для прямого обмена товарами.","Инфляция — это устойчивый рост общего уровня цен. Когда цены растут, на ту же сумму можно купить меньше товаров, то есть покупательная способность денег снижается.","Умеренная инфляция считается нормальной для растущей экономики, а высокая опасна: она обесценивает сбережения и мешает планировать. Поэтому центральные банки стремятся удерживать её на низком и предсказуемом уровне."],uz:["Pul uchta vazifani bajaradi: ayirboshlash vositasi, qiymat o'lchovi va jamg'arish vositasi. Pul bo'lmaganida odamlar tovarlarni bevosita almashtirish uchun sherik qidirishga majbur bo'lar edi.","Inflyatsiya — narxlar umumiy darajasining barqaror o'sishi. Narxlar oshganda o'sha summaga kamroq tovar sotib olish mumkin, ya'ni pulning xarid qobiliyati pasayadi.","O'rtacha inflyatsiya o'sib borayotgan iqtisodiyot uchun odatiy hisoblanadi, yuqori inflyatsiya esa xavfli: u jamg'armalarni qadrsizlantiradi va rejalashtirishga xalaqit beradi. Shuning uchun markaziy banklar uni past va bashorat qilinadigan darajada ushlab turishga harakat qiladi."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"eco-macro",genre:"economics",subjects:["macroeconomics"],level:"mid",year:2026,languages:["rus","uzb"],title:{ru:"Макроэкономика простыми словами",uz:"Makroiqtisodiyot oddiy tilda"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"ВВП, безработица и роль центрального банка — без сложных формул.",uz:"YaIM, ishsizlik va markaziy bankning roli — murakkab formulalarsiz."},pdf:{ru:"books/eco-macro.ru.pdf",uz:"books/eco-macro.uz.pdf"},chapters:[{title:{ru:"ВВП: мера экономики",uz:"YaIM: iqtisodiyot o'lchovi"},content:{ru:["Валовой внутренний продукт (ВВП) — рыночная стоимость всех конечных товаров и услуг, произведённых в стране за год. Это главный показатель размера экономики.","ВВП можно посчитать тремя способами: по расходам (потребление, инвестиции, государственные расходы и чистый экспорт), по доходам и по добавленной стоимости. При правильном расчёте все три способа дают одинаковый результат.","Чтобы сравнивать уровень жизни, используют ВВП на душу населения, а чтобы убрать влияние роста цен — реальный ВВП, рассчитанный в постоянных ценах."],uz:["Yalpi ichki mahsulot (YaIM) — mamlakatda bir yil davomida ishlab chiqarilgan barcha yakuniy tovar va xizmatlarning bozor qiymati. Bu iqtisodiyot hajmining asosiy ko'rsatkichidir.","YaIMni uch usulda hisoblash mumkin: xarajatlar bo'yicha (iste'mol, investitsiyalar, davlat xarajatlari va sof eksport), daromadlar bo'yicha va qo'shilgan qiymat bo'yicha. To'g'ri hisoblanganda uchala usul bir xil natija beradi.","Turmush darajasini solishtirish uchun aholi jon boshiga YaIM, narxlar o'sishi ta'sirini chiqarib tashlash uchun esa doimiy narxlarda hisoblangan real YaIM qo'llaniladi."]}},{title:{ru:"Занятость и безработица",uz:"Bandlik va ishsizlik"},content:{ru:["Безработным считается человек, который не имеет работы, ищет её и готов приступить. Уровень безработицы — доля безработных среди всей рабочей силы.","Экономисты выделяют фрикционную безработицу (поиск нового места), структурную (несоответствие навыков требованиям рынка) и циклическую, которая растёт во время спадов.","Полное отсутствие безработицы невозможно: людям всегда нужно время, чтобы сменить работу. Поэтому задача экономической политики — не обнулить её, а снизить до естественного уровня."],uz:["Ishsiz deb ishi yo'q, ish qidirayotgan va ishga kirishishga tayyor bo'lgan shaxs hisoblanadi. Ishsizlik darajasi — butun ishchi kuchi ichida ishsizlarning ulushi.","Iqtisodchilar friksion ishsizlik (yangi ish joyini qidirish), tarkibiy ishsizlik (ko'nikmalarning bozor talablariga mos kelmasligi) va tanazzul davrida o'sadigan tsiklik ishsizlikni ajratadi.","Ishsizlikning umuman bo'lmasligi mumkin emas: odamlarga ishni almashtirish uchun doimo vaqt kerak. Shuning uchun iqtisodiy siyosatning vazifasi uni nolga tushirish emas, balki tabiiy darajagacha kamaytirishdir."]}},{title:{ru:"Центральный банк и ставка",uz:"Markaziy bank va foiz stavkasi"},content:{ru:["Центральный банк отвечает за стабильность национальной валюты. Его главный инструмент — ключевая ставка, по которой он кредитует коммерческие банки.","Когда ставка повышается, кредиты дорожают, люди меньше занимают и больше сберегают — спрос и инфляция замедляются. Снижение ставки, наоборот, стимулирует займы, инвестиции и потребление.","Решения центрального банка действуют с задержкой в несколько кварталов, поэтому регулятор ориентируется на прогнозы, а не только на текущие данные."],uz:["Markaziy bank milliy valyutaning barqarorligi uchun javob beradi. Uning asosiy vositasi — tijorat banklariga kredit beriladigan asosiy stavka.","Stavka oshirilganda kreditlar qimmatlashadi, odamlar kamroq qarz olib, ko'proq jamg'aradi — talab va inflyatsiya sekinlashadi. Stavkaning pasaytirilishi esa, aksincha, qarz olish, investitsiya va iste'molni rag'batlantiradi.","Markaziy bank qarorlari bir necha chorak kechikish bilan ta'sir qiladi, shuning uchun regulyator faqat joriy ma'lumotlarga emas, prognozlarga ham tayanadi."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"eco-fin",genre:"economics",subjects:["finance"],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Финансовая грамотность",uz:"Moliyaviy savodxonlik"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Бюджет, сбережения, сложный процент и разумное отношение к кредитам.",uz:"Byudjet, jamg'arma, murakkab foiz va kreditlarga oqilona munosabat."},pdf:{ru:"books/eco-fin.ru.pdf",uz:"books/eco-fin.uz.pdf"},chapters:[{title:{ru:"Личный бюджет",uz:"Shaxsiy byudjet"},content:{ru:["Личный бюджет — план доходов и расходов на месяц. Он помогает понять, куда уходят деньги, и принимать решения осознанно.","Популярное правило «50/30/20»: половина дохода — на обязательные расходы, 30% — на желания, 20% — на сбережения и погашение долгов. Пропорции можно менять, главное — записывать траты.","Начните с простого: в течение месяца фиксируйте все покупки, затем разделите их на категории. Уже через несколько недель станет видно, на чём можно экономить без потери качества жизни."],uz:["Shaxsiy byudjet — bir oylik daromad va xarajatlar rejasi. U pul qayerga ketayotganini tushunishga va ongli qarorlar qabul qilishga yordam beradi.","Mashhur «50/30/20» qoidasi: daromadning yarmi — majburiy xarajatlarga, 30% — istaklarga, 20% — jamg'arma va qarzlarni to'lashga. Nisbatlarni o'zgartirish mumkin, eng muhimi — xarajatlarni yozib borish.","Oddiydan boshlang: bir oy davomida barcha xaridlarni qayd eting, so'ngra ularni toifalarga ajrating. Bir necha haftadan so'ng hayot sifatini yo'qotmasdan nimani tejash mumkinligi ko'rinadi."]}},{title:{ru:"Сбережения и сложный процент",uz:"Jamg'arma va murakkab foiz"},content:{ru:["Сложный процент — это начисление процентов не только на исходную сумму, но и на уже накопленные проценты. Со временем рост ускоряется, как снежный ком.","Пример: 1 000 000 сумов под 10% годовых через год превратятся в 1 100 000, а через десять лет при ежегодной капитализации — примерно в 2 594 000.","Главные союзники сбережений — время и регулярность. Небольшие, но постоянные взносы, начатые рано, часто дают больший результат, чем крупные суммы, отложенные поздно."],uz:["Murakkab foiz — foizlarning nafaqat dastlabki summaga, balki allaqachon to'plangan foizlarga ham hisoblanishi. Vaqt o'tishi bilan o'sish qor uyumi kabi tezlashadi.","Misol: yillik 10% bilan qo'yilgan 1 000 000 so'm bir yildan keyin 1 100 000 so'mga, har yili kapitallashtirilsa, o'n yildan keyin esa taxminan 2 594 000 so'mga aylanadi.","Jamg'armaning asosiy ittifoqchilari — vaqt va muntazamlik. Erta boshlangan kichik, ammo doimiy badallar ko'pincha kech jamg'arilgan katta summalardan ko'ra yaxshiroq natija beradi."]}},{title:{ru:"Кредиты и риски",uz:"Kreditlar va xavflar"},content:{ru:["Кредит позволяет получить вещь сегодня, но заплатить за неё больше в будущем. Перед оформлением важно смотреть на полную стоимость кредита, а не только на размер ежемесячного платежа.","Безопасная долговая нагрузка — когда платежи по всем кредитам не превышают примерно трети дохода. Если больше, любая непредвиденная трата может привести к просрочке.","Остерегайтесь мошенников: банк никогда не просит сообщить код из СМС или пароль. При малейшем сомнении положите трубку и перезвоните в банк по официальному номеру."],uz:["Kredit narsani bugun olish imkonini beradi, ammo kelajakda uning uchun ko'proq to'lashga to'g'ri keladi. Rasmiylashtirishdan oldin faqat oylik to'lov miqdoriga emas, kreditning to'liq qiymatiga qarash muhim.","Xavfsiz qarz yuki — barcha kreditlar bo'yicha to'lovlar daromadning taxminan uchdan biridan oshmaganda. Agar ko'proq bo'lsa, har qanday kutilmagan xarajat to'lovning kechikishiga olib kelishi mumkin.","Firibgarlardan ehtiyot bo'ling: bank hech qachon SMS kodi yoki parolni so'ramaydi. Ozgina shubha tug'ilsa, go'shakni qo'ying va bankka rasmiy raqam orqali qayta qo'ng'iroq qiling."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"inf-prog",genre:"programming",subjects:["python"],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Введение в программирование",uz:"Dasturlashga kirish"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Алгоритмы, переменные, условия и циклы с примерами на Python.",uz:"Python misollarida algoritmlar, o'zgaruvchilar, shartlar va sikllar."},pdf:{ru:"books/inf-prog.ru.pdf",uz:"books/inf-prog.uz.pdf"},chapters:[{title:{ru:"Что такое алгоритм",uz:"Algoritm nima"},content:{ru:["Алгоритм — это точная последовательность шагов, которая приводит к решению задачи. Рецепт блюда, маршрут до университета или инструкция к прибору — тоже алгоритмы.","Хороший алгоритм конечен (завершается), определён (каждый шаг понятен однозначно) и результативен (даёт ответ). Программа — это алгоритм, записанный на языке, понятном компьютеру.","Прежде чем писать код, полезно описать решение словами или блок-схемой. Так проще найти ошибки в логике, пока их исправление ещё ничего не стоит."],uz:["Algoritm — masalani yechishga olib keladigan qadamlarning aniq ketma-ketligi. Taom retsepti, universitetgacha bo'lgan yo'l yoki qurilma yo'riqnomasi ham algoritmdir.","Yaxshi algoritm chekli (tugaydi), aniq (har bir qadam bir ma'noda tushuniladi) va natijali (javob beradi) bo'ladi. Dastur — kompyuter tushunadigan tilda yozilgan algoritm.","Kod yozishdan oldin yechimni so'zlar yoki blok-sxema bilan tasvirlash foydali. Shunda mantiqdagi xatolarni ularni tuzatish hali arzon bo'lgan paytda topish osonroq."]}},{title:{ru:"Переменные и типы данных",uz:"O'zgaruvchilar va ma'lumot turlari"},content:{ru:["Переменная — это именованная ячейка памяти, в которой хранится значение. У каждого значения есть тип: целое число, дробное число, строка текста или логическое значение «истина/ложь».",{code:`name = "Алия"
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
    return -1`},"Xuddi shu «teng ikkiga bo'lish» tamoyilidan odamlar qog'oz lug'atdan so'z qidirganda beixtiyor foydalanadi."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"inf-net",genre:"programming",subjects:["computer networks"],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Компьютерные сети и интернет",uz:"Kompyuter tarmoqlari va internet"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Как устроен интернет: пакеты, IP, DNS, HTTP и безопасность.",uz:"Internet qanday ishlaydi: paketlar, IP, DNS, HTTP va xavfsizlik."},pdf:{ru:"books/inf-net.ru.pdf",uz:"books/inf-net.uz.pdf"},chapters:[{title:{ru:"Как устроен интернет",uz:"Internet qanday tuzilgan"},content:{ru:["Интернет — это сеть сетей: миллионы локальных сетей соединены между собой через провайдеров и магистральные каналы, включая подводные оптические кабели.","Данные передаются небольшими порциями — пакетами. Каждый пакет может пройти своим маршрутом, а на стороне получателя они снова собираются в исходное сообщение.","Правила обмена данными называются протоколами. Базовый набор протоколов интернета — TCP/IP: IP отвечает за адресацию и маршрутизацию, TCP — за надёжную доставку."],uz:["Internet — tarmoqlar tarmog'i: millionlab lokal tarmoqlar provayderlar va magistral kanallar, jumladan suv osti optik kabellari orqali o'zaro bog'langan.","Ma'lumotlar kichik qismlarda — paketlarda uzatiladi. Har bir paket o'z yo'nalishi bo'yicha o'tishi mumkin, qabul qiluvchi tomonda esa ular yana dastlabki xabarga yig'iladi.","Ma'lumot almashish qoidalari protokollar deb ataladi. Internetning asosiy protokollar to'plami — TCP/IP: IP manzillash va marshrutlash uchun, TCP esa ishonchli yetkazib berish uchun javob beradi."]}},{title:{ru:"IP-адреса и DNS",uz:"IP-manzillar va DNS"},content:{ru:["У каждого устройства в сети есть IP-адрес, например 93.184.216.34. Людям трудно запоминать такие числа, поэтому придумали доменные имена.","DNS — «телефонная книга» интернета. Когда вы вводите адрес сайта, браузер спрашивает у DNS-сервера соответствующий IP-адрес и только затем подключается к серверу.","Из-за нехватки адресов старого формата IPv4 (их около 4,3 млрд) постепенно внедряется IPv6, где количество адресов практически неограниченно."],uz:["Tarmoqdagi har bir qurilmaning IP-manzili bor, masalan 93.184.216.34. Odamlar uchun bunday raqamlarni eslab qolish qiyin, shuning uchun domen nomlari o'ylab topilgan.","DNS — internetning «telefon kitobi». Sayt manzilini kiritganingizda brauzer DNS-serverdan tegishli IP-manzilni so'raydi va shundan keyingina serverga ulanadi.","Eski IPv4 formatidagi manzillar (taxminan 4,3 mlrd) yetishmagani sababli manzillar soni amalda cheksiz bo'lgan IPv6 bosqichma-bosqich joriy etilmoqda."]}},{title:{ru:"HTTP и безопасность",uz:"HTTP va xavfsizlik"},content:{ru:["Браузер и сервер общаются по протоколу HTTP: браузер отправляет запрос, сервер возвращает ответ с кодом состояния — например, 200 (успех) или 404 (страница не найдена).","HTTPS — защищённая версия HTTP. Данные шифруются, поэтому посторонний не сможет прочитать пароль или номер карты при передаче. Значок замка в адресной строке говорит о защищённом соединении.","Базовые правила цифровой гигиены: уникальные пароли, двухфакторная аутентификация, своевременное обновление программ и осторожность с подозрительными ссылками."],uz:["Brauzer va server HTTP protokoli orqali muloqot qiladi: brauzer so'rov yuboradi, server esa holat kodi bilan javob qaytaradi — masalan, 200 (muvaffaqiyat) yoki 404 (sahifa topilmadi).","HTTPS — HTTPning himoyalangan versiyasi. Ma'lumotlar shifrlanadi, shuning uchun begona shaxs uzatish paytida parol yoki karta raqamini o'qiy olmaydi. Manzil satridagi qulf belgisi himoyalangan ulanishdan dalolat beradi.","Raqamli gigiyenaning asosiy qoidalari: takrorlanmas parollar, ikki bosqichli autentifikatsiya, dasturlarni o'z vaqtida yangilash va shubhali havolalarga ehtiyotkorlik."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"law-theory",genre:"law",subjects:[],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Теория государства и права",uz:"Davlat va huquq nazariyasi"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Понятие права, нормы, источники и правоотношения.",uz:"Huquq tushunchasi, normalar, manbalar va huquqiy munosabatlar."},pdf:{ru:"books/law-theory.ru.pdf",uz:"books/law-theory.uz.pdf"},chapters:[{title:{ru:"Понятие и признаки права",uz:"Huquq tushunchasi va belgilari"},content:{ru:["Право — система общеобязательных правил поведения, установленных или санкционированных государством и обеспеченных его защитой. Оно регулирует наиболее важные общественные отношения.","Признаки права: нормативность (общие правила для неопределённого круга лиц), формальная определённость (закрепление в официальных источниках), системность и государственная обеспеченность.","Право отличается от морали: моральные нормы держатся на совести и общественном мнении, а правовые — на возможности государственного принуждения."],uz:["Huquq — davlat tomonidan o'rnatilgan yoki ruxsat etilgan va uning himoyasi bilan ta'minlangan umummajburiy xulq-atvor qoidalari tizimi. U eng muhim ijtimoiy munosabatlarni tartibga soladi.","Huquq belgilari: normativlik (noaniq doiradagi shaxslar uchun umumiy qoidalar), rasmiy aniqlik (rasmiy manbalarda mustahkamlanganlik), tizimlilik va davlat tomonidan ta'minlanganlik.","Huquq axloqdan farq qiladi: axloqiy normalar vijdon va jamoatchilik fikriga tayanadi, huquqiy normalar esa davlat majburlovi imkoniyatiga asoslanadi."]}},{title:{ru:"Норма права и источники",uz:"Huquq normasi va manbalari"},content:{ru:["Норма права обычно состоит из трёх элементов: гипотезы (условия применения), диспозиции (самого правила поведения) и санкции (последствий нарушения).","Основные источники права: нормативный правовой акт (закон, указ, постановление), правовой обычай, судебный прецедент и нормативный договор. В странах романо-германской правовой семьи главным источником является закон.","Нормативные акты образуют иерархию: на вершине — конституция, ниже — законы, затем подзаконные акты. Нижестоящий акт не может противоречить вышестоящему."],uz:["Huquq normasi odatda uchta elementdan iborat: gipoteza (qo'llash shartlari), dispozitsiya (xulq-atvor qoidasining o'zi) va sanksiya (buzilish oqibatlari).","Huquqning asosiy manbalari: normativ-huquqiy hujjat (qonun, farmon, qaror), huquqiy odat, sud pretsedenti va normativ shartnoma. Roman-german huquq oilasiga mansub mamlakatlarda asosiy manba qonun hisoblanadi.","Normativ hujjatlar ierarxiyani tashkil etadi: eng yuqorida — konstitutsiya, undan pastda — qonunlar, so'ngra qonunosti hujjatlari. Quyi hujjat yuqori hujjatga zid bo'lishi mumkin emas."]}},{title:{ru:"Правоотношения",uz:"Huquqiy munosabatlar"},content:{ru:["Правоотношение — общественная связь, урегулированная нормой права, в которой стороны обладают взаимными правами и обязанностями.","Его структура: субъекты (физические и юридические лица, государство), объект (то, ради чего возникает отношение, — вещь, услуга, нематериальное благо) и содержание (права и обязанности сторон).","Правоотношения возникают, изменяются и прекращаются на основании юридических фактов — событий (например, рождения человека) и действий (например, заключения договора)."],uz:["Huquqiy munosabat — huquq normasi bilan tartibga solingan, tomonlar o'zaro huquq va majburiyatlarga ega bo'lgan ijtimoiy aloqa.","Uning tuzilishi: subyektlar (jismoniy va yuridik shaxslar, davlat), obyekt (munosabat nima uchun yuzaga kelsa — narsa, xizmat, nomoddiy ne'mat) va mazmun (tomonlarning huquq va majburiyatlari).","Huquqiy munosabatlar yuridik faktlar — hodisalar (masalan, insonning tug'ilishi) va harakatlar (masalan, shartnoma tuzish) asosida vujudga keladi, o'zgaradi va tugaydi."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"law-const",genre:"law",subjects:["constitutional law"],level:"mid",year:2026,languages:["rus","uzb"],title:{ru:"Конституционное право",uz:"Konstitutsiyaviy huquq"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Конституция, права человека и разделение властей.",uz:"Konstitutsiya, inson huquqlari va hokimiyatlar bo'linishi."},pdf:{ru:"books/law-const.ru.pdf",uz:"books/law-const.uz.pdf"},chapters:[{title:{ru:"Конституция — основной закон",uz:"Konstitutsiya — asosiy qonun"},content:{ru:["Конституция — основной закон государства, обладающий высшей юридической силой. Она закрепляет основы конституционного строя, права и свободы человека, устройство государственной власти.","Особенности конституции: верховенство, прямое действие и особый, усложнённый порядок изменения. Все остальные законы должны ей соответствовать.","Соблюдение конституции обеспечивают органы конституционного контроля — конституционные суды, которые проверяют законы на соответствие основному закону."],uz:["Konstitutsiya — eng oliy yuridik kuchga ega bo'lgan davlatning asosiy qonuni. U konstitutsiyaviy tuzum asoslarini, inson huquq va erkinliklarini, davlat hokimiyatining tuzilishini mustahkamlaydi.","Konstitutsiyaning xususiyatlari: ustunlik, to'g'ridan-to'g'ri amal qilish va alohida, murakkablashtirilgan o'zgartirish tartibi. Boshqa barcha qonunlar unga mos bo'lishi kerak.","Konstitutsiyaga rioya etilishini konstitutsiyaviy nazorat organlari — qonunlarning asosiy qonunga muvofiqligini tekshiradigan konstitutsiyaviy sudlar ta'minlaydi."]}},{title:{ru:"Права и свободы человека",uz:"Inson huquqlari va erkinliklari"},content:{ru:["Права человека принято делить на личные (право на жизнь, свободу, неприкосновенность), политические (избирательное право, свобода объединений), социально-экономические (право на труд, образование, охрану здоровья) и культурные.","Основные права неотчуждаемы и принадлежат каждому от рождения. Государство обязано их признавать, соблюдать и защищать.","Осуществление прав одного человека не должно нарушать права и свободы других. Ограничения допускаются только законом и лишь в той мере, в какой это необходимо для защиты конституционно значимых ценностей."],uz:["Inson huquqlari odatda shaxsiy (yashash, erkinlik, daxlsizlik huquqi), siyosiy (saylov huquqi, birlashmalar erkinligi), ijtimoiy-iqtisodiy (mehnat, ta'lim, sog'liqni saqlash huquqi) va madaniy huquqlarga bo'linadi.","Asosiy huquqlar ajralmas bo'lib, tug'ilganidan boshlab har kimga tegishli. Davlat ularni tan olishi, ularga rioya qilishi va ularni himoya qilishi shart.","Bir insonning huquqlarini amalga oshirish boshqalarning huquq va erkinliklarini buzmasligi kerak. Cheklovlarga faqat qonun bilan va konstitutsiyaviy ahamiyatga ega qadriyatlarni himoya qilish uchun zarur bo'lgan darajadagina yo'l qo'yiladi."]}},{title:{ru:"Разделение властей",uz:"Hokimiyatlar bo'linishi"},content:{ru:["Принцип разделения властей предполагает, что государственная власть делится на законодательную, исполнительную и судебную. Эту идею детально обосновал французский мыслитель Шарль Монтескьё в XVIII веке.","Законодательная власть принимает законы, исполнительная организует их исполнение, судебная разрешает споры и защищает права.","Ветви власти самостоятельны, но взаимно контролируют друг друга — это система «сдержек и противовесов», которая препятствует концентрации власти в одних руках."],uz:["Hokimiyatlar bo'linishi tamoyili davlat hokimiyati qonun chiqaruvchi, ijro etuvchi va sud hokimiyatlariga bo'linishini nazarda tutadi. Bu g'oyani XVIII asrda fransuz mutafakkiri Sharl Monteskyo batafsil asoslab bergan.","Qonun chiqaruvchi hokimiyat qonunlar qabul qiladi, ijro etuvchi hokimiyat ularning ijrosini tashkil etadi, sud hokimiyati esa nizolarni hal qiladi va huquqlarni himoya qiladi.","Hokimiyat tarmoqlari mustaqil, ammo bir-birini o'zaro nazorat qiladi — bu hokimiyatning bir qo'lda to'planishiga yo'l qo'ymaydigan «tiyib turish va muvozanatlar» tizimidir."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"law-civil",genre:"law",subjects:["civil law"],level:"mid",year:2026,languages:["rus","uzb"],title:{ru:"Основы гражданского права",uz:"Fuqarolik huquqi asoslari"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Субъекты гражданского права, договор и право собственности.",uz:"Fuqarolik huquqi subyektlari, shartnoma va mulk huquqi."},pdf:{ru:"books/law-civil.ru.pdf",uz:"books/law-civil.uz.pdf"},chapters:[{title:{ru:"Субъекты гражданского права",uz:"Fuqarolik huquqi subyektlari"},content:{ru:["Участниками гражданских отношений являются физические лица (граждане), юридические лица (организации) и публично-правовые образования.","Правоспособность — способность иметь права и обязанности — возникает у гражданина с рождения. Дееспособность — способность своими действиями приобретать и осуществлять права — в полном объёме обычно наступает с 18 лет.","Юридическое лицо имеет обособленное имущество, отвечает им по своим обязательствам и может от своего имени выступать в суде."],uz:["Fuqarolik munosabatlarining ishtirokchilari jismoniy shaxslar (fuqarolar), yuridik shaxslar (tashkilotlar) va ommaviy-huquqiy tuzilmalardir.","Huquq layoqati — huquq va majburiyatlarga ega bo'lish qobiliyati — fuqaroda tug'ilgan paytdan boshlab vujudga keladi. Muomala layoqati — o'z harakatlari bilan huquqlarni egallash va amalga oshirish qobiliyati — to'liq hajmda odatda 18 yoshdan boshlanadi.","Yuridik shaxs alohida mol-mulkka ega bo'ladi, o'z majburiyatlari bo'yicha shu mol-mulk bilan javob beradi va sudda o'z nomidan ishtirok eta oladi."]}},{title:{ru:"Гражданско-правовой договор",uz:"Fuqarolik-huquqiy shartnoma"},content:{ru:["Договор — соглашение двух или более лиц об установлении, изменении или прекращении гражданских прав и обязанностей. Это главный инструмент имущественного оборота.","Договор считается заключённым, когда стороны достигли согласия по всем существенным условиям, прежде всего о предмете. Для некоторых договоров закон требует письменной или нотариальной формы.","Ключевой принцип — свобода договора: стороны сами решают, заключать ли договор, с кем и на каких условиях, но в рамках закона."],uz:["Shartnoma — ikki yoki undan ortiq shaxsning fuqarolik huquq va majburiyatlarini belgilash, o'zgartirish yoki bekor qilish to'g'risidagi kelishuvi. Bu mulkiy muomalaning asosiy vositasidir.","Tomonlar barcha muhim shartlar, eng avvalo shartnoma predmeti bo'yicha kelishuvga erishganda shartnoma tuzilgan hisoblanadi. Ayrim shartnomalar uchun qonun yozma yoki notarial shaklni talab qiladi.","Asosiy tamoyil — shartnoma erkinligi: tomonlar shartnoma tuzish-tuzmaslikni, kim bilan va qanday shartlarda tuzishni o'zlari hal qiladi, biroq qonun doirasida."]}},{title:{ru:"Право собственности",uz:"Mulk huquqi"},content:{ru:["Право собственности включает три правомочия: владение (фактическое обладание вещью), пользование (извлечение её полезных свойств) и распоряжение (определение юридической судьбы вещи — продажа, дарение, завещание).","Собственник может защищать своё право с помощью виндикационного иска (истребование вещи из чужого незаконного владения) и негаторного иска (устранение нарушений, не связанных с лишением владения).","Право собственности не абсолютно: собственник не должен нарушать права других лиц и требования закона, например экологические и градостроительные нормы."],uz:["Mulk huquqi uchta vakolatni o'z ichiga oladi: egalik qilish (narsaga amalda ega bo'lish), foydalanish (uning foydali xususiyatlarini olish) va tasarruf etish (narsaning yuridik taqdirini belgilash — sotish, hadya qilish, vasiyat qilish).","Mulkdor o'z huquqini vindikatsion da'vo (narsani o'zganing g'ayriqonuniy egaligidan talab qilib olish) va negator da'vo (egalikdan mahrum qilish bilan bog'liq bo'lmagan buzilishlarni bartaraf etish) yordamida himoya qilishi mumkin.","Mulk huquqi mutlaq emas: mulkdor boshqa shaxslarning huquqlarini va qonun talablarini, masalan, ekologik va shaharsozlik normalarini buzmasligi kerak."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"insurance-chernova-t1",genre:"economics",type:"textbook",year:2010,languages:["rus"],subjects:["insurance","finance"],title:{ru:"Страхование: экономика, организация, управление. Том 1",uz:"Sug'urta: iqtisodiyot, tashkil etish, boshqaruv. 1-jild"},author:{ru:"Под ред. Г. В. Черновой",uz:"G. V. Chernova tahriri ostida"},publisher:"Экономика · Учебники экономического факультета СПбГУ",description:{ru:"Учебник экономического факультета СПбГУ о сущности страхования, страховании как методе управления риском, классификации страховой деятельности, страховом продукте, договоре страхования и структуре страхового рынка.",uz:"SPbDU iqtisodiyot fakulteti darsligi: sug'urtaning mohiyati, xavfni boshqarish usuli sifatida sug'urta, sug'urta faoliyati tasnifi, sug'urta mahsuloti, sug'urta shartnomasi va sug'urta bozori tuzilmasi."},format:"pdf",pdf:"books/pdf/insurance-chernova-t1.pdf",cover:"books/covers/insurance-chernova-t1.jpg",pagesDir:"books/pages/insurance-chernova-t1",pageCount:11,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"history-economic-thought",genre:"economics",type:"textbook",year:2014,languages:["rus"],subjects:["economic history"],title:{ru:"История экономических учений",uz:"Iqtisodiy ta'limotlar tarixi"},author:{ru:"И. А. Благих, А. Н. Дубянский; под ред. А. Н. Дубянского",uz:"I. A. Blagix, A. N. Dubyanskiy; A. N. Dubyanskiy tahriri ostida"},publisher:"Юрайт, Москва · Учебник для академического бакалавриата",description:{ru:"Учебник СПбГУ, допущенный для студентов экономических направлений: развитие экономической мысли от философов древности до первых научных школ, классическая политэкономия, марксизм и экономические учения XIX–XX веков.",uz:"Iqtisodiy yo'nalish talabalari uchun SPbDU darsligi: qadimgi faylasuflardan birinchi ilmiy maktablargacha iqtisodiy fikr rivoji, klassik siyosiy iqtisod, marksizm va XIX–XX asrlar iqtisodiy ta'limotlari."},format:"pdf",pdf:"books/pdf/history-economic-thought.pdf",cover:"books/covers/history-economic-thought.jpg",pagesDir:"books/pages/history-economic-thought",pageCount:7,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"internationales-marketing",genre:"economics",type:"textbook",year:null,languages:["ger","eng"],subjects:["marketing","management"],title:{ru:"Internationales Marketing in Transformationsländern",uz:"Internationales Marketing in Transformationsländern"},author:{ru:"Kerstin Pezoldt, Alexandra Koval (при участии С. Сутырина, О. Трофименко, Л. Поповой)",uz:"Kerstin Pezoldt, Alexandra Koval (S. Sutyrin, O. Trofimenko, L. Popova ishtirokida)"},publisher:"UVK Verlag, München · utb.",description:{ru:"Немецкоязычный учебник по международному маркетингу в странах с переходной экономикой (часть глав на английском): основы международного маркетинга, цифровизация, теория трансформации, анализ рынков и маркетинговые стратегии.",uz:"O'tish iqtisodiyotidagi mamlakatlarda xalqaro marketing bo'yicha nemis tilidagi darslik (ayrim boblar ingliz tilida): xalqaro marketing asoslari, raqamlashtirish, transformatsiya nazariyasi, bozor tahlili va marketing strategiyalari."},format:"pdf",pdf:"books/pdf/internationales-marketing.pdf",cover:"books/covers/internationales-marketing.jpg",pagesDir:"books/pages/internationales-marketing",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"peregovory-s-monstrami",genre:"economics",type:"business",year:null,languages:["rus"],subjects:["management"],title:{ru:"Переговоры с монстрами. Как договориться с сильными мира сего",uz:"Kuchlilar bilan muzokaralar: dunyoning qudratli kishilari bilan qanday kelishish mumkin"},author:{ru:"Игорь Рызов",uz:"Igor Rizov"},publisher:"Кремлёвская школа переговоров",description:{ru:"Деловая книга эксперта по переговорам о том, как договариваться с теми, кто сильнее: давление, манипуляции и способы сохранить свою позицию. В фрагменте — обложка и список литературы.",uz:"Muzokaralar bo'yicha ekspertning o'zidan kuchliroq tomon bilan kelishish, bosim va manipulyatsiyalarga qarshi turish haqidagi biznes kitobi. Parchada — muqova va adabiyotlar ro'yxati."},format:"pdf",pdf:"books/pdf/peregovory-s-monstrami.pdf",cover:"books/covers/peregovory-s-monstrami.jpg",pagesDir:"books/pages/peregovory-s-monstrami",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"ponyat-uzbekistan",genre:"economics",type:"popular",year:2026,languages:["rus"],subjects:["society"],title:{ru:"Понять Узбекистан. Записки странствующих социологов",uz:"O'zbekistonni tushunish. Sayohatchi sotsiologlar qaydlari"},author:{ru:"Сергей Борисов, Юлия Юшкова-Борисова",uz:"Sergey Borisov, Yuliya Yushkova-Borisova"},publisher:"Москва",description:{ru:"Социологические записки об Узбекистане: история государственности, внутреннее разнообразие страны, ценности, базар и экономика повседневности, ремёсла и традиции. Книга отнесена к разделу «Экономика» как исследование общества и хозяйственной жизни страны.",uz:"O'zbekiston haqida sotsiologik qaydlar: davlatchilik tarixi, mamlakatning ichki xilma-xilligi, qadriyatlar, bozor va kundalik iqtisodiyot, hunarmandchilik va an'analar. Kitob jamiyat va xo'jalik hayoti tadqiqoti sifatida «Iqtisodiyot» bo'limiga kiritilgan."},format:"pdf",pdf:"books/pdf/ponyat-uzbekistan.pdf",cover:"books/covers/ponyat-uzbekistan.jpg",pagesDir:"books/pages/ponyat-uzbekistan",pageCount:6,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"electronic-document-systems",genre:"programming",type:"textbook",year:null,languages:["rus"],subjects:["management information systems","information technology"],title:{ru:"Системы электронного документооборота",uz:"Elektron hujjat aylanishi tizimlari"},author:{ru:"А. А. Мусалиев, Б. А. Бегалов, Е. А. Мохова",uz:"A. A. Musaliyev, B. A. Begalov, Ye. A. Moxova"},publisher:"Ташкентский государственный экономический университет, Ташкент",description:{ru:"Учебное пособие о концепции и технологиях систем электронного документооборота (СЭД): классификация и свойства СЭД, ECM-системы, анализ мирового и российского рынка, выбор и внедрение СЭД, электронный документооборот в государственном управлении.",uz:"Elektron hujjat aylanishi tizimlari (EHAT) konsepsiyasi va texnologiyalari haqida o'quv qo'llanma: EHAT tasnifi va xususiyatlari, ECM-tizimlar, jahon va Rossiya bozori tahlili, EHATni tanlash va joriy etish, davlat boshqaruvida elektron hujjat aylanishi."},format:"pdf",pdf:"books/pdf/electronic-document-systems.pdf",cover:"books/covers/electronic-document-systems.jpg",pagesDir:"books/pages/electronic-document-systems",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"digital-strategy",genre:"programming",type:"textbook",year:2024,languages:["uzb"],subjects:["management information systems","information technology"],title:{ru:"Рақамли стратегия ва ахборот тизимлари (Цифровая стратегия и информационные системы)",uz:"Raqamli strategiya va axborot tizimlari"},author:{ru:"Б. А. Бегалов, Р. А. Дадабаева",uz:"B. A. Begalov, R. A. Dadabayeva"},publisher:"Oltin qalam nashriyoti, Тошкент · ТДИУ",description:{ru:"Учебник на узбекском языке для магистрантов специальности «Цифровая экономика»: бизнес-модели и конкурентные стратегии, информационные системы в организации, электронный бизнес, управление ИТ-проектами и цифровая трансформация.",uz:"«Raqamli iqtisodiyot» mutaxassisligi magistrlari uchun darslik: biznes-modellar va raqobatbardosh strategiyalar, tashkilotda axborot tizimlari, elektron biznes, AT loyihalarini boshqarish va raqamli transformatsiya."},format:"pdf",pdf:"books/pdf/digital-strategy.pdf",cover:"books/covers/digital-strategy.jpg",pagesDir:"books/pages/digital-strategy",pageCount:5,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"pravovedenie-67-4",genre:"law",type:"journal",year:2023,languages:["rus","eng"],subjects:["comparative law","constitutional law","civil law"],title:{ru:"Правоведение. Т. 67, № 4 (2023)",uz:"Pravovedeniye. 67-jild, 4-son (2023)"},author:{ru:"Научно-теоретический журнал СПбГУ",uz:"SPbDU ilmiy-nazariy jurnali"},publisher:"Санкт-Петербургский государственный университет",description:{ru:"Выпуск «Comparemus!» памяти профессора Г. Креспи Регицци: конституционное регулирование интернет-платформ в США, развитие российского административного права, реестры недвижимости Германии и России, санкции и договорные обязательства.",uz:"Professor G. Krespi Regitstsi xotirasiga bag'ishlangan «Comparemus!» soni: AQShda internet-platformalarni konstitutsiyaviy tartibga solish, Rossiya ma'muriy huquqi, Germaniya va Rossiya ko'chmas mulk reyestrlari, sanksiyalar va shartnoma majburiyatlari."},format:"pdf",pdf:"books/pdf/pravovedenie-67-4.pdf",cover:"books/covers/pravovedenie-67-4.jpg",pagesDir:"books/pages/pravovedenie-67-4",pageCount:2,ratios:[1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"pravovedenie-67-1",genre:"law",type:"journal",year:2023,languages:["rus","eng"],subjects:["comparative law","civil law","criminal law"],title:{ru:"Правоведение. Т. 67, № 1 (2023)",uz:"Pravovedeniye. 67-jild, 1-son (2023)"},author:{ru:"Научно-теоретический журнал СПбГУ",uz:"SPbDU ilmiy-nazariy jurnali"},publisher:"Санкт-Петербургский государственный университет",description:{ru:"Тематический выпуск «Смешанные юрисдикции. Часть I»: право Луизианы, Квебека и Шотландии, трасты, доктрина заблуждения, отпадение цели договора.",uz:"«Aralash yurisdiksiyalar. I qism» mavzuli soni: Luiziana, Kvebek va Shotlandiya huquqi, trastlar, adashish doktrinasi, shartnoma maqsadining yo'qolishi."},format:"pdf",pdf:"books/pdf/pravovedenie-67-1.pdf",cover:"books/covers/pravovedenie-67-1.jpg",pagesDir:"books/pages/pravovedenie-67-1",pageCount:2,ratios:[1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"pravovedenie-66-3",genre:"law",type:"journal",year:2022,languages:["rus","eng"],subjects:["comparative law","civil law"],title:{ru:"Правоведение. Т. 66, № 3 (2022)",uz:"Pravovedeniye. 66-jild, 3-son (2022)"},author:{ru:"Научно-теоретический журнал СПбГУ",uz:"SPbDU ilmiy-nazariy jurnali"},publisher:"Санкт-Петербургский государственный университет",description:{ru:"Выпуск о праве Республики Корея: семейное право, общая собственность, аренда «чонсе», наследование, внедоговорная ответственность в двух Кореях, ипотека морских судов.",uz:"Koreya Respublikasi huquqiga bag'ishlangan son: oila huquqi, umumiy mulk, «chonse» ijarasi, meros, ikki Koreyada shartnomadan tashqari javobgarlik, dengiz kemalari ipotekasi."},format:"pdf",pdf:"books/pdf/pravovedenie-66-3.pdf",cover:"books/covers/pravovedenie-66-3.jpg",pagesDir:"books/pages/pravovedenie-66-3",pageCount:2,ratios:[1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"pravovedenie-66-2",genre:"law",type:"journal",year:2022,languages:["rus","eng"],subjects:["comparative law","civil law"],title:{ru:"Правоведение. Т. 66, № 2 (2022)",uz:"Pravovedeniye. 66-jild, 2-son (2022)"},author:{ru:"Научно-теоретический журнал СПбГУ",uz:"SPbDU ilmiy-nazariy jurnali"},publisher:"Санкт-Петербургский государственный университет",description:{ru:"Статьи по сравнительному гражданскому праву: функции регистрационной системы, доктрина заблуждения, купля-продажа в исламской традиции, договор репо, защита добросовестного приобретателя недвижимости в КНР.",uz:"Qiyosiy fuqarolik huquqi bo'yicha maqolalar: ro'yxatga olish tizimining vazifalari, adashish doktrinasi, islom an'anasida oldi-sotdi, repo shartnomasi, XXRda ko'chmas mulkni insofli oluvchini himoya qilish."},format:"pdf",pdf:"books/pdf/pravovedenie-66-2.pdf",cover:"books/covers/pravovedenie-66-2.jpg",pagesDir:"books/pages/pravovedenie-66-2",pageCount:2,ratios:[1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"monitoring-pravoprimeneniya",genre:"law",type:"collection",year:null,languages:["rus"],subjects:["jurisprudence","civil law"],title:{ru:"Мониторинг правоприменения 2022–2023. Труды экспертов СПбГУ",uz:"Huquqni qo'llash monitoringi 2022–2023. SPbDU ekspertlari asarlari"},author:{ru:"Под науч. ред. С. А. Белова, Н. М. Кропачева",uz:"S. A. Belov, N. M. Kropachev ilmiy tahriri ostida"},publisher:"Издательство Санкт-Петербургского университета",description:{ru:"Сборник экспертных исследований правоприменительной практики: трудовое и социальное право, административное право и процесс, гражданское право, цифровые технологии и практика Конституционного суда.",uz:"Huquqni qo'llash amaliyoti bo'yicha ekspert tadqiqotlari to'plami: mehnat va ijtimoiy huquq, ma'muriy huquq va jarayon, fuqarolik huquqi, raqamli texnologiyalar va Konstitutsiyaviy sud amaliyoti."},format:"pdf",pdf:"books/pdf/monitoring-pravoprimeneniya.pdf",cover:"books/covers/monitoring-pravoprimeneniya.jpg",pagesDir:"books/pages/monitoring-pravoprimeneniya",pageCount:5,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"transnational-relations",genre:"law",type:"monograph",year:null,languages:["rus"],subjects:["international law","conflict of laws"],title:{ru:"Правовое регулирование транснациональных отношений",uz:"Transmilliy munosabatlarni huquqiy tartibga solish"},author:{ru:"Л. Н. Галенская",uz:"L. N. Galenskaya"},publisher:"Издательство Санкт-Петербургского университета",description:{ru:"Система правового регулирования международных отношений, принципы и субъекты транснационального права, правовое положение юридических и физических лиц, международных организаций и ТНК, источники и применение транснационального права.",uz:"Xalqaro munosabatlarni huquqiy tartibga solish tizimi, transmilliy huquq tamoyillari va subyektlari, yuridik va jismoniy shaxslar, xalqaro tashkilotlar va TMKlarning huquqiy holati, transmilliy huquq manbalari."},format:"pdf",pdf:"books/pdf/transnational-relations.pdf",cover:"books/covers/transnational-relations.jpg",pagesDir:"books/pages/transnational-relations",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"private-international-law",genre:"law",type:"lectures",year:1999,languages:["rus"],subjects:["conflict of laws","international law"],title:{ru:"Международное частное право. Курс лекций",uz:"Xalqaro xususiy huquq. Ma'ruzalar kursi"},author:{ru:"В. П. Звеков",uz:"V. P. Zvekov"},publisher:"НОРМА — ИНФРА-М, Москва",description:{ru:"Классический курс лекций: предмет и метод международного частного права, коллизионное и материальное право, источники, коллизионные нормы и их применение, международный гражданский процесс.",uz:"Klassik ma'ruzalar kursi: xalqaro xususiy huquq predmeti va usuli, kolliziya va moddiy huquq, manbalar, kolliziya normalari va ularni qo'llash, xalqaro fuqarolik jarayoni."},format:"pdf",pdf:"books/pdf/private-international-law.pdf",cover:"books/covers/private-international-law.jpg",pagesDir:"books/pages/private-international-law",pageCount:10,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"philosophy-of-law",genre:"law",type:"monograph",year:2026,languages:["rus"],subjects:["jurisprudence"],title:{ru:"Коммуникативная философия права. Введение в философскую антропологию права и морали",uz:"Huquqning kommunikativ falsafasi. Huquq va axloq falsafiy antropologiyasiga kirish"},author:{ru:"А. В. Поляков",uz:"A. V. Polyakov"},publisher:"НОРМА, Москва",description:{ru:"Монография о коммуникативной антропологии права: персонализм, взаимное правовое признание, борьба за признание в истории идей, коммуникативные ценности русской философии права и универсальные правовые ценности.",uz:"Huquqning kommunikativ antropologiyasi haqida monografiya: personalizm, o'zaro huquqiy tan olish, g'oyalar tarixida tan olinish uchun kurash, rus huquq falsafasining kommunikativ qadriyatlari."},format:"pdf",pdf:"books/pdf/philosophy-of-law.pdf",cover:"books/covers/philosophy-of-law.jpg",pagesDir:"books/pages/philosophy-of-law",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"morskoe-pravo-2022-4",genre:"law",type:"journal",year:2022,languages:["rus","eng"],subjects:["maritime law","international law"],title:{ru:"Морское право / Maritime Law Journal. Выпуск 4/2022",uz:"Dengiz huquqi / Maritime Law Journal. 4/2022-son"},author:{ru:"Гл. ред. К. И. Краснокутский",uz:"Bosh muharrir K. I. Krasnokutskiy"},publisher:"Ассоциация морского права RUMLA",description:{ru:"Первый в России двуязычный (русско-английский) журнал о морском праве: новости CMI, обзор судебной практики, статьи о перевозке грузов и аресте судов, унификация морского права.",uz:"Rossiyadagi birinchi ikki tilli (rus-ingliz) dengiz huquqi jurnali: CMI yangiliklari, sud amaliyoti sharhi, yuk tashish va kemalarni hibsga olish haqidagi maqolalar, dengiz huquqini unifikatsiya qilish."},format:"pdf",pdf:"books/pdf/morskoe-pravo-2022-4.pdf",cover:"books/covers/morskoe-pravo-2022-4.jpg",pagesDir:"books/pages/morskoe-pravo-2022-4",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"uzbekistan-laws-1992",genre:"law",type:"laws",year:1992,languages:["uzb","rus"],subjects:["civil law","constitutional law"],title:{ru:"Республика Узбекистан. Законы и указы (Ўзбекистон Республикаси. Қонун ва фармонлар)",uz:"O'zbekiston Respublikasi. Qonun va farmonlar"},author:{ru:"Сборник нормативных актов",uz:"Normativ hujjatlar to'plami"},publisher:"Ўзбекистон, Ташкент",description:{ru:"Двуязычный сборник первых законов независимого Узбекистана: о внешнеэкономической деятельности, иностранных инвестициях, собственности, гражданстве, разгосударствлении и приватизации, предприятиях, банках и налогах.",uz:"Mustaqil O'zbekistonning ilk qonunlari ikki tilli to'plami: tashqi iqtisodiy faoliyat, xorijiy investitsiyalar, mulk, fuqarolik, davlat tasarrufidan chiqarish va xususiylashtirish, korxonalar, banklar va soliqlar to'g'risida."},format:"pdf",pdf:"books/pdf/uzbekistan-laws-1992.pdf",cover:"books/covers/uzbekistan-laws-1992.jpg",pagesDir:"books/pages/uzbekistan-laws-1992",pageCount:3,ratios:[1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"notarius-kundaligi",genre:"law",type:"stories",year:2022,languages:["uzb"],subjects:["civil law","notary"],title:{ru:"Нотариус кундалиги (Дневник нотариуса)",uz:"Notarius kundaligi"},author:{ru:"Нотариальная палата Узбекистана",uz:"O'zbekiston Notarial palatasi"},publisher:"«Азмир нашр принт», Тошкент",description:{ru:"Сборник на узбекском языке: истории из практики нотариусов Узбекистана, роль нотариата в формировании имиджа нового Узбекистана, история института нотариата.",uz:"O'zbekiston notariuslari amaliyotidan hayotiy hikoyalar to'plami: Yangi O'zbekiston imijini shakllantirishda notariatning o'rni, notariat instituti tarixi."},format:"pdf",pdf:"books/pdf/notarius-kundaligi.pdf",cover:"books/covers/notarius-kundaligi.jpg",pagesDir:"books/pages/notarius-kundaligi",pageCount:9,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"siyosatshunoslik",genre:"law",type:"textbook",year:2024,languages:["uzb"],subjects:["political science"],title:{ru:"Сиёсатшунослик (Политология)",uz:"Siyosatshunoslik"},author:{ru:"Мукимжон Киргизбоев",uz:"Muqimjon Qirg'izboyev"},publisher:"«Sharq», Тошкент · Университет журналистики и массовых коммуникаций Узбекистана",description:{ru:"Учебник по политологии на узбекском языке для вузов: методология науки, политика и власть, политическая система и институты, политические процессы, политическая культура, мировая политика и политическая система Нового Узбекистана. Отнесён к разделу «Право» как наука о государстве и власти.",uz:"Oliy o'quv yurtlari uchun siyosatshunoslik darsligi: fan metodologiyasi, siyosat va hokimiyat, siyosiy tizim va institutlar, siyosiy jarayonlar, siyosiy madaniyat, jahon siyosati va Yangi O'zbekiston siyosiy tizimi. Davlat va hokimiyat haqidagi fan sifatida «Huquq» bo'limiga kiritilgan."},format:"pdf",pdf:"books/pdf/siyosatshunoslik.pdf",cover:"books/covers/siyosatshunoslik.jpg",pagesDir:"books/pages/siyosatshunoslik",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"}];var Ya={"insurance-chernova-t1":[`ЭКОНОМИКА,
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
Фойдаланилган адабиётлар — 496`]};var Lo=["public","borrowable","printdisabled","unclassified","no_ebook"],Kt=t=>typeof t=="string"&&/^\/works\/OL\d+W$/.test(t),tt=t=>typeof t=="string"&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/.test(t),Pt=(t,n)=>Array.isArray(t)?t.filter(e=>typeof e=="string").slice(0,n):[];function _e(t){return!t||!Kt(t.key)?null:{source:"ol",uid:"ol:"+t.key,key:t.key,title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"—",authors:Pt(t.author_name,4),year:Number.isInteger(t.first_publish_year)?t.first_publish_year:null,coverId:Number.isInteger(t.cover_i)&&t.cover_i>0?t.cover_i:null,subjects:Pt(t.subject,14),languages:Pt(t.language,12).filter(n=>/^[a-z]{3}$/.test(n)),editionCount:Number.isInteger(t.edition_count)?t.edition_count:null,pages:Number.isInteger(t.number_of_pages_median)?t.number_of_pages_median:null,access:Lo.includes(t.ebook_access)?t.ebook_access:"no_ebook",ia:Pt(t.ia,3).filter(tt)}}function To(t){return typeof t=="string"?t:t&&typeof t=="object"&&typeof t.value=="string"?t.value:""}function De(t,n){let e=t&&typeof t=="object"?t:{},a=e.type&&e.type.key==="/type/redirect"&&Kt(e.location);return{key:n,title:typeof e.title=="string"?e.title:"",description:To(e.description).trim(),subjects:Pt(e.subjects,20),covers:Array.isArray(e.covers)?e.covers.filter(r=>Number.isInteger(r)&&r>0):[],firstPublishDate:typeof e.first_publish_date=="string"?e.first_publish_date:"",redirect:a?e.location:null}}var jo=2e3,Io=1.414,te=t=>({ru:String(t&&t.ru||""),uz:String(t&&(t.uz||t.ru)||"")}),Ue=t=>typeof t=="string"&&/^books\/(?:pdf\/)?[A-Za-z0-9._-]+\.pdf$/.test(t),Xa=t=>typeof t=="string"&&(/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(t)||/^books\/(?:covers|pages)\/[a-z0-9-]+(?:\/\d+)?\.(?:jpg|png|webp)$/.test(t)),Co=t=>typeof t=="string"&&/^books\/pages\/[a-z0-9-]+$/.test(t);function Po(t){return{source:"local",uid:"local:"+t.id,id:t.id,genre:String(t.genre||""),type:sn.includes(t.type)?t.type:"guide",subjects:Pt(t.subjects,20),level:t.level==="mid"?"mid":"beg",year:Number.isInteger(t.year)?t.year:null,languages:Pt(t.languages,5),title:te(t.title),author:te(t.author),description:te(t.description),publisher:typeof t.publisher=="string"?t.publisher:"",added:typeof t.added=="string"?t.added:""}}function Oo(t){let n=Number.isInteger(t.pageCount)&&t.pageCount>0?Math.min(t.pageCount,jo):0,e=Array.isArray(t.pageImages)&&t.pageImages.length===n&&t.pageImages.every(Xa)?t.pageImages:null;return{format:"pdf",pdf:Ue(t.pdf)?t.pdf:null,cover:Xa(t.cover)?t.cover:null,pagesDir:Co(t.pagesDir)?t.pagesDir:null,pageImages:e,pageCount:n,ratios:Array.from({length:n},(a,r)=>{let i=Array.isArray(t.ratios)?Number(t.ratios[r]):NaN;return Number.isFinite(i)&&i>.2&&i<5?i:Io}),fragment:!!t.fragment,chapters:[]}}function Ho(t){let n=Array.isArray(t.chapters)?t.chapters:[];return{format:"text",pdf:{ru:Ue(t.pdf&&t.pdf.ru)?t.pdf.ru:null,uz:Ue(t.pdf&&t.pdf.uz)?t.pdf.uz:null},cover:null,chapters:n.map(e=>({title:te(e.title),content:{ru:Array.isArray(e.content&&e.content.ru)?e.content.ru:[],uz:Array.isArray(e.content&&e.content.uz)?e.content.uz:[]}}))}}function Fo(t){return t.format==="pdf"?!!t.pdf||t.pageCount>0&&!!(t.pagesDir||t.pageImages):t.chapters.length>0}function No(t){if(!t||typeof t.id!="string"||!/^[a-z0-9-]+$/.test(t.id))return null;let n=t.format==="pdf"?Oo(t):Ho(t),e={...Po(t),...n};return Fo(e)?e:null}var Ro=(t=Be)=>(Array.isArray(t)?t:[]).map(No).filter(Boolean),ne=[];function Qa(t=Be){return ne=Ro(t),ne}var V=()=>ne,ee=t=>ne.find(n=>n.id===t)||null,Ja=(t=Ya)=>t&&typeof t=="object"?t:{};var Bo={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","`":"&#96;"};function l(t){return t==null?"":String(t).replace(/[&<>"'`]/g,n=>Bo[n])}var _o=t=>t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function ae(t,n){let e=String(t??""),a=String(n||"").toLowerCase().split(/\s+/).filter(i=>i.length>1).map(_o);if(!a.length)return l(e);let r=new RegExp("("+a.join("|")+")","gi");return e.split(r).map((i,s)=>s%2?"<mark>"+l(i)+"</mark>":l(i)).join("")}var Za={а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ё:"yo",ж:"j",з:"z",и:"i",й:"y",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"x",ц:"ts",ч:"ch",ш:"sh",щ:"sh",ъ:"",ы:"i",ь:"",э:"e",ю:"yu",я:"ya",ў:"o",қ:"k",ғ:"g",ҳ:"h",і:"i",ә:"a",ө:"o",ү:"u",ң:"n"},Do=[[/kh/g,"x"],[/zh/g,"j"],[/q/g,"k"],[/w/g,"v"],[/ä/g,"a"],[/ö/g,"o"],[/ü/g,"u"],[/ß/g,"ss"],[/[éèê]/g,"e"]],Uo=["iyami","yami","ami","iyax","yax","ogo","ego","omu","emu","iye","iya","iyu","uyu","aya","yaya","iy","yy","oy","ey","ov","ev","om","em","am","im","ix","ax","ie","ye","ya","yu","oe","ee","a","e","i","o","u","y"],tr=4,re=/[\p{L}\p{N}][\p{L}\p{N}'ʻ’ʼ`]*/gu;function ie(t){let n=t.toLowerCase().replace(/['ʻ’ʼ`‘]/g,""),e="";for(let a of n)e+=Za[a]!==void 0?Za[a]:a;for(let[a,r]of Do)e=e.replace(a,r);return e}function Ko(t){if(t.length<tr+1||/^\d+$/.test(t))return t;for(let n of Uo)if(t.endsWith(n)&&t.length-n.length>=tr)return t.slice(0,-n.length);return t}var ln=t=>Ko(ie(t)),oe=t=>String(t||"").match(re)||[];function Ke(t,n,e){if(Math.abs(t.length-n.length)>e)return e+1;let a=Array.from({length:n.length+1},(r,i)=>i);for(let r=1;r<=t.length;r++){let i=[r],s=r;for(let c=1;c<=n.length;c++){let p=t[r-1]===n[c-1]?0:1;i[c]=Math.min(a[c]+1,i[c-1]+1,a[c-1]+p),i[c]<s&&(s=i[c])}if(s>e)return e+1;a=i}return a[n.length]}var Go=[10,6,4,3,2,1],nr=5,er={all:[0,1,2,3,4,5],title:[0],author:[1],subject:[2]},En={exact:1,prefix:.85,truncated:.8,typo1:.6,typo2:.4},Wo=8;function Vo(){let t=[],n=new Map,e=[],a=new Map,r=new Map,i=new Map;function s(d,v,x,g){if(!d)return;let w=n.get(d);w||n.set(d,w=[]);let A=w[w.length-1];A&&A[0]===v&&A[1]===x&&A[2]===g||w.push([v,x,g])}function c(d,v,x,g=0){for(let w of oe(d)){if(w.length<2)continue;let A=ln(w);s(A,v,x,g),a.has(A)||a.set(A,w.toLowerCase())}}function p(d,v){return d.format==="pdf"?Array.isArray(v[d.id])?v[d.id].map(String):[]:d.chapters.map(x=>[x.title.ru,x.title.uz].concat(x.content.ru,x.content.uz).filter(g=>typeof g=="string").join(`
`))}function T(d,v={},x=()=>""){t=d,n=new Map,a=new Map,i=new Map,d.forEach((g,w)=>{c(`${g.title.ru} ${g.title.uz}`,w,0),c(`${g.author.ru} ${g.author.uz}`,w,1),c(x(g),w,2),c(g.publisher||"",w,3),c(`${g.description.ru} ${g.description.uz}`,w,4);let A=p(g,v);i.set(g.id,A),A.forEach((O,F)=>c(O,w,nr,F+1))}),e=Array.from(n.keys()),r=new Map(e.map(g=>[g,n.get(g).length]))}function M(d){let v=new Map;n.has(d)&&v.set(d,En.exact);let x=d.length>=8?2:d.length>=4?1:0;for(let g of e)if(!v.has(g)){if(d.length>=3&&g.startsWith(d))v.set(g,En.prefix);else if(g.length>=4&&d.startsWith(g)&&d.length-g.length<=2)v.set(g,En.truncated);else if(x&&Math.abs(g.length-d.length)<=x&&g[0]===d[0]){let w=Ke(d,g,x),A=Math.abs(g.length-d.length)<=1&&g.slice(0,2)===d.slice(0,2);w<=x&&(w===1||A)&&v.set(g,w===1?En.typo1:En.typo2)}}return v}function z(d){let v=new Set;return oe(d).map(ln).filter(x=>x.length>=2&&!v.has(x)&&v.add(x))}function h(d,v,x){let g=new Map;for(let[w,A]of M(d)){let O=!1;for(let[F,D,W]of n.get(w)){if(!v.has(D))continue;O=!0;let Q=g.get(F);Q||g.set(F,Q={best:0,pages:new Set,fields:new Set}),Q.best=Math.max(Q.best,Go[D]*A),Q.fields.add(D),D===nr&&Q.pages.add(W)}O&&x.add(w)}return g}function y(d,v){for(let[x,g]of d){let w=v.get(x);if(!w){d.delete(x);continue}g.best+=w.best,w.fields.forEach(O=>g.fields.add(O));let A=new Set([...g.pages].filter(O=>w.pages.has(O)));g.pages=A.size?A:new Set([...g.pages,...w.pages])}}function $(d,{field:v="all"}={}){let x=z(d),g=new Set(er[v]||er.all),w=new Set;if(!x.length)return{results:new Map,matched:w,terms:x};let A=null;for(let D of x){let W=h(D,g,w);A?y(A,W):A=W}let O=new Map,F=ie(d.trim());for(let[D,W]of A){let Q=t[D],jt=ie(`${Q.title.ru} ${Q.title.uz}`).includes(F)?Wo:0;O.set(Q.id,{score:W.best+jt+Math.min(1,W.pages.size*.2),pages:[...W.pages].sort((It,St)=>It-St),fields:W.fields})}return{results:O,matched:w,terms:x}}function P(d,v){let x=String(d??"");if(!v||!v.size)return l(x);let g="",w=0;for(let A of x.matchAll(re))g+=l(x.slice(w,A.index)),g+=v.has(ln(A[0]))?`<mark>${l(A[0])}</mark>`:l(A[0]),w=A.index+A[0].length;return g+l(x.slice(w))}function I(d,v,x,g=170){let w=String((i.get(d)||[])[v-1]||"").replace(/\s*\n\s*/g," · ");if(!w)return"";let A=-1;for(let D of w.matchAll(re))if(x.has(ln(D[0]))){A=D.index;break}if(A===-1)return P(w.slice(0,g),x);let O=Math.max(0,A-50),F=w.slice(O,O+g);return O>0&&(F="…"+F.replace(/^\S*\s/,"")),O+g<w.length&&(F=F.replace(/\s\S*$/,"")+"…"),P(F,x)}function f(d){let v=!1,x=oe(d).map(g=>{let w=ln(g);if(n.has(w)||w.length<3)return g;let A=null,O=1/0;for(let F of e){if(Math.abs(F.length-w.length)>2)continue;let D=Ke(w,F,2);if(D>2)continue;let W=D*1e3-r.get(F);W<O&&(O=W,A=F)}return A?(v=!0,a.get(A)||g):g});return v?x.join(" "):null}return{build:T,search:$,markup:P,snippet:I,suggest:f}}var at=Vo();var Yo=new Set(["offline","timeout","network","rateLimited","server","notFound","http","parse","badKey","aborted","unknown"]),H=class extends Error{constructor(n,e=0){let a=Yo.has(n)?n:"unknown";super(`Open Library: ${a}${e?` (HTTP ${e})`:""}`),this.name="ApiError",this.code=a,this.status=e}},cn=()=>new H("aborted"),nt=t=>!!t&&(t.code==="aborted"||t.name==="AbortError");function ar(t){return t===404?new H("notFound",t):t===429?new H("rateLimited",t):t>=500?new H("server",t):new H("http",t)}var Ln="spbu-ol:v1:";var Gt=new Map;function Ge(t,n){Gt.delete(t),Gt.set(t,n),Gt.size>150&&Gt.delete(Gt.keys().next().value)}function Xo(t,n=Date.now()){if(Gt.has(t)){let e=Gt.get(t);return Ge(t,e),e}try{let e=sessionStorage.getItem(Ln+t);if(e){let a=JSON.parse(e);if(a&&n-a.t<18e5)return Ge(t,a.v),a.v;sessionStorage.removeItem(Ln+t)}}catch{}}function Qo(){try{for(let t=sessionStorage.length-1;t>=0;t--){let n=sessionStorage.key(t);n&&n.startsWith(Ln)&&sessionStorage.removeItem(n)}}catch{}}function Jo(t,n){Ge(t,n);let e=JSON.stringify({t:Date.now(),v:n});try{sessionStorage.setItem(Ln+t,e)}catch{try{Qo(),sessionStorage.setItem(Ln+t,e)}catch{}}}async function Ot(t,n){let e=Xo(t);if(e!==void 0)return e;let a=await n();return Jo(t,a),a}function rr(t){let n=[],e=0,a=null;function r(){if(a||!n.length)return;let s=Math.max(0,e+t-Date.now());a=setTimeout(()=>{a=null;let c=n.shift();c&&(e=Date.now(),c.release()),r()},s)}function i(s){return new Promise((c,p)=>{if(s.aborted){p(cn());return}let T={},M=()=>{let z=n.indexOf(T);z!==-1&&n.splice(z,1),p(cn())};T.release=()=>{s.removeEventListener("abort",M),c()},s.addEventListener("abort",M,{once:!0}),n.push(T),r()})}return{acquire:i,size:()=>n.length}}var Zo=1e4;async function ts(t,n,e){if(await t.acquire(e),navigator.onLine===!1)throw new H("offline");let a=new AbortController,r=!1,i=setTimeout(()=>{r=!0,a.abort()},Zo),s=()=>a.abort();e.addEventListener("abort",s,{once:!0});let c=()=>r?new H("timeout"):e.aborted?cn():null;try{let p=await fetch(n,{signal:a.signal,headers:{Accept:"application/json"},credentials:"omit",mode:"cors"});if(!p.ok)throw ar(p.status);try{return await p.json()}catch{throw c()||new H("parse")}}catch(p){throw p instanceof H?p:c()||new H(navigator.onLine===!1?"offline":"network")}finally{clearTimeout(i),e.removeEventListener("abort",s)}}function ns(t,n,e){let a=new AbortController,r={controller:a,users:0,promise:null};return r.promise=ts(t,e,a.signal).finally(()=>{n.get(e)===r&&n.delete(e)}),r.promise.catch(()=>{}),n.set(e,r),r}function es(t,n,e,a){let r=n.get(e)||ns(t,n,e);return r.users+=1,new Promise((i,s)=>{let c=!1,p=(M,z)=>{c||(c=!0,a&&a.removeEventListener("abort",T),M(z))};function T(){c||(r.users-=1,r.users<=0&&(n.get(e)===r&&n.delete(e),r.controller.abort()),p(s,cn()))}if(a){if(a.aborted){T();return}a.addEventListener("abort",T,{once:!0})}r.promise.then(M=>p(i,M),M=>p(s,M))})}function Wt(t){let n=rr(t),e=new Map;return(a,r)=>es(n,e,a,r)}var ir=Wt(1e3);function Y(t){return String(t||"").replace(/[+\-&|!(){}[\]^"~*?:\\/]/g," ").replace(/\s+/g," ").trim().slice(0,150)}var We=t=>'"'+Y(t)+'"';function or(t){let n=[],e=Y(t.q);e&&n.push(e),Y(t.title)&&n.push("title:"+We(t.title)),Y(t.author)&&n.push("author:"+We(t.author)),[].concat(t.subject||[]).filter(i=>Y(i)).forEach(i=>n.push("subject:"+We(i))),/^[a-z]{3}$/.test(t.language||"")&&n.push("language:"+t.language),t.fullOnly&&n.push("ebook_access:public");let a=Number.isInteger(t.yearFrom)?t.yearFrom:null,r=Number.isInteger(t.yearTo)?t.yearTo:null;return(a!==null||r!==null)&&n.push(`first_publish_year:[${a??"*"} TO ${r??"*"}]`),n.join(" ")}var un="https://openlibrary.org",as="https://covers.openlibrary.org/b/id/",Ve="https://archive.org",rs=new Set(["new","old","title"]),sr=["key","title","author_name","first_publish_year","cover_i","subject","language","edition_count","ebook_access","ia","number_of_pages_median"].join(","),se=(t,n,e)=>Ot(t,async()=>e(await ir(t,n)));async function lr(t={},{signal:n}={}){let e=or(t),a=lt(t.page,1,500,1),r=lt(t.limit,1,100,20);if(!e)return{numFound:0,page:a,limit:r,docs:[]};let i=new URL("/search.json",un);return i.searchParams.set("q",e),i.searchParams.set("fields",sr),i.searchParams.set("limit",String(r)),i.searchParams.set("page",String(a)),rs.has(t.sort)&&i.searchParams.set("sort",t.sort),/^[a-z]{2}$/.test(t.uiLang||"")&&i.searchParams.set("lang",t.uiLang),se(i.toString(),n||new AbortController().signal,s=>{if(!s||!Array.isArray(s.docs))throw new H("parse");let c=Number(s.numFound??s.num_found??0);return{numFound:Number.isFinite(c)?c:0,page:a,limit:r,docs:s.docs.map(_e).filter(Boolean)}})}async function cr(t,{signal:n}={}){if(!Kt(t))throw new H("badKey");let e=n||new AbortController().signal,a=await se(`${un}${t}.json`,e,r=>De(r,t));return a.redirect&&a.redirect!==t?{...await se(`${un}${a.redirect}.json`,e,i=>De(i,a.redirect)),key:t}:a}function ur(t,n="M"){let e=["S","M","L"].includes(n)?n:"M";return Number.isInteger(t)&&t>0?`${as}${t}-${e}.jpg`:null}function Ht(t){if(!tt(t))return null;let n=encodeURIComponent(t);return{embed:`${Ve}/embed/${n}`,pdf:`${Ve}/download/${n}/${n}.pdf`,details:`${Ve}/details/${n}`}}var le=t=>Kt(t)?un+t:un;async function dr(t,{signal:n}={}){if(!Kt(t))throw new H("badKey");let e=new URL("/search.json",un);return e.searchParams.set("q",`key:"${t}"`),e.searchParams.set("fields",sr),e.searchParams.set("limit","1"),se(e.toString(),n||new AbortController().signal,a=>{let r=a&&Array.isArray(a.docs)?a.docs.map(_e).find(Boolean):null;return r&&r.key===t?r:null})}var Xe={rus:"Russian",uzb:"Uzbek",eng:"English",ger:"German"},is="mediatype:texts AND NOT collection:(inlibrary OR printdisabled OR lendinglibrary)",os={new:"year desc",old:"year asc",title:"titleSorter asc"},ss="downloads desc",Ye=t=>'"'+Y(t)+'"';function ls(t){if(!/^[a-z]{3}$/.test(t||""))return"";let n=Xe[t];return n?`language:(${t} OR ${n})`:`language:${t}`}function cs(t){let n=[],e=Y(t.q);e&&n.push(`(title:(${e}) OR creator:(${e}) OR subject:(${e}))`),Y(t.title)&&n.push("title:"+Ye(t.title)),Y(t.author)&&n.push("creator:"+Ye(t.author)),[].concat(t.subject||[]).filter(s=>Y(s)).forEach(s=>n.push("subject:"+Ye(s)));let a=ls(t.language);a&&n.push(a);let r=Number.isInteger(t.yearFrom)?t.yearFrom:null,i=Number.isInteger(t.yearTo)?t.yearTo:null;return(r!==null||i!==null)&&n.push(`year:[${r??"*"} TO ${i??"*"}]`),n}function mr(t={}){let n=cs(t);return n.length?n.concat(is).join(" AND "):""}var fr=t=>os[t]||ss;var us=4,ds=14,ms=12,fs=1e3,ps=2100,hs=Object.fromEntries(Object.entries(Xe).map(([t,n])=>[n.toLowerCase(),t]));function dn(t){return[].concat(t??[]).filter(n=>typeof n=="string").map(n=>n.trim()).filter(Boolean)}var ce=t=>dn(t)[0]||"",gs=t=>[...new Set(dn(t).flatMap(n=>n.split(";").map(e=>e.trim())))].filter(Boolean).slice(0,ds);function ys(t){let n=dn(t).map(e=>{let a=e.toLowerCase();return hs[a]||(/^[a-z]{3}$/.test(a)?a:null)});return[...new Set(n.filter(Boolean))].slice(0,ms)}function bs(t,n){let e=typeof t=="number"?String(t):ce(t)||ce(n),a=/^\s*(\d{4})/.exec(e),r=a?Number(a[1]):NaN;return r>=fs&&r<=ps?r:null}function vs(t){let n=typeof t=="number"?t:Number.parseInt(ce(t),10);return Number.isInteger(n)&&n>0?n:null}var ks={amp:"&",lt:"<",gt:">",quot:'"',"#39":"'",apos:"'",nbsp:" "};function mn(t){return String(t||"").replace(/<br\s*\/?>/gi,`
`).replace(/<\/(p|div|li|h\d)>/gi,`

`).replace(/<[^>]*>/g,"").replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g,(n,e)=>ks[e]).replace(/\n{3,}/g,`

`).trim()}function Qe(t){if(!t||!tt(t.identifier))return null;let n=t.identifier;return{source:"ia",uid:"ia:"+n,id:n,title:ce(t.title)||"—",authors:dn(t.creator).slice(0,us),year:bs(t.year,t.date),subjects:gs(t.subject),languages:ys(t.language),pages:vs(t.imagecount),access:"public",ia:[n]}}var xs=["inlibrary","printdisabled","lendinglibrary"];function pr(t,n){let e=t&&typeof t=="object"&&t.metadata;if(!e||typeof e!="object"||!tt(n)||e.mediatype&&e.mediatype!=="texts"||dn(e.collection).some(i=>xs.includes(i)))return null;let a=Qe({...e,identifier:n});if(!a)return null;let r=mn(dn(e.description).join(`

`));return{...a,description:/\p{L}/u.test(r)?r:""}}var Je="https://archive.org",qs=Wt(250),ws=["identifier","title","creator","year","language","subject","imagecount"],hr=(t,n,e)=>Ot(t,async()=>e(await qs(t,n||new AbortController().signal)));async function gr(t={},{signal:n}={}){let e=mr(t),a=lt(t.page,1,500,1),r=lt(t.limit,1,100,20);if(!e)return{numFound:0,page:a,limit:r,docs:[]};let i=new URL("/advancedsearch.php",Je);return i.searchParams.set("q",e),ws.forEach(s=>i.searchParams.append("fl[]",s)),i.searchParams.set("sort[]",fr(t.sort)),i.searchParams.set("rows",String(r)),i.searchParams.set("page",String(a)),i.searchParams.set("output","json"),hr(i.toString(),n,s=>{let c=s&&s.response;if(!c||!Array.isArray(c.docs))throw new H("parse");let p=Number(c.numFound);return{numFound:Number.isFinite(p)?p:0,page:a,limit:r,docs:c.docs.map(Qe).filter(Boolean)}})}async function Ze(t,{signal:n}={}){if(!tt(t))throw new H("badKey");let e=`${Je}/metadata/${encodeURIComponent(t)}`;return hr(e,n,a=>pr(a,t))}var yr=t=>tt(t)?`${Je}/services/img/${encodeURIComponent(t)}`:null;var br="eb-progress",G={all(){let t=_.get(br,{});return t&&typeof t=="object"?t:{}},get(t){return this.all()[t]||null},save(t,n,e){let a=this.all(),r=a[t]||{max:-1,last:0};a[t]={max:Math.max(r.max,n),last:n,total:e,at:Date.now()},_.set(br,a)},percent(t){let n=this.get(t.id);if(!n)return 0;let e=t.format==="pdf"?n.max/Math.max(1,t.pageCount):(n.max+1)/Math.max(1,t.chapters.length);return Math.min(100,Math.max(0,Math.round(e*100)))}};var Vt=t=>t.source==="local"&&t.format==="pdf";function et(t){return t.source==="local"?R(t.title):t.source==="ws"&&t.part?`${t.title}. ${t.part}`:t.title}var fn=t=>(t.source==="local"?R(t.author):t.authors.join(", "))||o("meta.noAuthor"),ta=t=>t.ia&&t.ia[0]||null;function $t(t){return t.source==="local"||t.source==="ws"||t.source==="oa"?t.source:t.access==="public"&&ta(t)?"full":t.access==="borrowable"||t.access==="printdisabled"?"fragment":"none"}function vr(t,n){let e=r=>B.findIndex(i=>i.id===r);if(t.source==="local")return e(t.genre);if(n){let r=e(n);if(r!==-1)return r}let a=(t.subjects||[]).map(r=>r.toLowerCase());return B.findIndex(r=>[r.subject].concat(r.subs).some(i=>a.includes(i)))}function Ft(t){return t.pdf?typeof t.pdf=="string"?t.pdf:t.pdf[ut()]||t.pdf.ru:null}function At(t,n){let e=G.get(t.id),a=t.format==="pdf"?1:0,r=n!==void 0?n:e?e.last:a;return`#/read/local/${encodeURIComponent(t.id)}/${r}`}var Yt=(t,n)=>t.pageImages?t.pageImages[n-1]:t.pagesDir?`${t.pagesDir}/${n}.jpg`:null,Tn=t=>!!(t.pageImages||t.pagesDir),mt=(t,n)=>o(t.format==="pdf"?"hit.page":"hit.chapter",{n}),ue=(t,n)=>t.format==="pdf"?n:n-1,zs=["local","ia","oa","ws"];function pn(t){return t.source==="ol"?`#/book/ol/${encodeURIComponent(t.key.replace("/works/",""))}`:`#/book/${zs.includes(t.source)?t.source:"local"}/${encodeURIComponent(t.id)}`}var Ms=["#5b4322","#25405c","#2f4f45"],$s="#4a4038",As=300,kr=1800;function Es(t){let n=Number.isInteger(t)&&t>0?Math.min(t,kr):As;return Number((.05+.33*Math.sqrt(n/kr)).toFixed(3))}function Ls(t){let n=String(t||"").split(":")[0].trim(),e=n.split(/\s+/);return e.length>7?`${e.slice(0,7).join(" ")}…`:n}function Ts(t){let n=Math.max(...t.split(/\s+/).map(e=>e.length),1);return Math.min(t.length>44?8.8:10.4,98/n).toFixed(1)}function js(t){return t.source!=="local"?t.pages:t.format==="pdf"?null:t.chapters.length*40}function Is(t,n){return t.source==="ol"?ur(t.coverId,n):t.source==="ia"?yr(t.id):t.source==="local"&&t.cover||null}function kt(t,{size:n="M",hint:e=""}={}){let a=vr(t,e),r=Ms[a]||$s,i=Ls(et(t)),s=t.source==="local"?R(t.author):t.authors[0]||"",c=Is(t,n),p=c?`<img class="cv-img" src="${l(c)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`:"";return`<span class="volume-box" aria-hidden="true">
      <span class="volume" style="--depth:${Es(js(t))};--c:${r}">
        <span class="cover${c?" cover-scan":""}">
          <span class="cv-label"><span class="cv-title" style="font-size:${Ts(i)}cqw">${l(i)}</span><span class="cv-author">${l(s)}</span></span>
          ${p}
        </span>
        <span class="edge edge-pages"></span><span class="edge edge-top"></span><span class="edge edge-spine"></span>
      </span>
    </span>`}function xr(){let t=n=>n instanceof HTMLImageElement&&n.classList.contains("cv-img");document.addEventListener("error",n=>{t(n.target)&&n.target.remove()},!0),document.addEventListener("load",n=>{t(n.target)&&n.target.naturalWidth<10&&n.target.remove()},!0)}var qr=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null,na=()=>!!(qr&&qr.matches);function de(t){if(!document.startViewTransition||na()){t();return}document.startViewTransition(t)}var Cs="book-cover",hn=null;function jn(t){hn&&hn!==t&&(hn.style.viewTransitionName=""),hn=t||null,hn&&(hn.style.viewTransitionName=Cs)}function wr(){document.addEventListener("click",t=>{let n=t.target.closest(".bcard-title a");n&&jn(n.closest(".bcard").querySelector(".volume-box"))},!0)}var j=(t,n="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${n}>${t}</svg>`,L={search:j('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),chart:j('<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-7"/><path d="M15 7h5v5"/>'),code:j('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>'),scale:j('<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>'),file:j('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5"/>'),book:j('<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>'),flask:j('<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>'),globe:j('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),brain:j('<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h0a3 3 0 0 1-3-3"/>'),palette:j('<path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A4.6 4.6 0 0 0 21 9.8C21 6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>'),heart:j('<path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>'),cpu:j('<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/>'),grid:j('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),home:j('<path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),phone:j('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>'),pin:j('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),mail:j('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),clock:j('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),layers:j('<path d="M12 2l10 6-10 6L2 8z"/><path d="M2 16l10 6 10-6"/>'),calendar:j('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>'),download:j('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>'),external:j('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),arrow:j('<path d="M5 12h14M13 6l6 6-6 6"/>'),arrowL:j('<path d="M19 12H5M11 6l-6 6 6 6"/>'),chevL:j('<path d="M15 18l-6-6 6-6"/>'),chevR:j('<path d="M9 18l6-6-6-6"/>'),close:j('<path d="M18 6L6 18M6 6l12 12"/>'),filter:j('<path d="M4 6h16M7 12h10M10 18h4"/>'),check:j('<path d="M5 12l5 5L20 7"/>'),bookmark:j('<path d="M7 4.5h10v15l-5-3.6-5 3.6z"/>'),lock:j('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),info:j('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),alert:j('<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'),wifiOff:j('<path d="M2 2l20 20M8.5 16.4a5 5 0 0 1 7 0M5 12.9a10 10 0 0 1 5.2-2.7M19 12.9a10 10 0 0 0-2.2-1.6M1.4 9a15 15 0 0 1 4.3-2.6M22.6 9A15 15 0 0 0 11 5M12 20h.01"/>'),refresh:j('<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>'),list:j('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),medal:j('<circle cx="12" cy="15" r="6"/><path d="M8.5 10L6 2h4l2 5 2-5h4l-2.5 8"/>'),target:j('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),diploma:j('<path d="M22 10L12 5 2 10l10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>'),portico:j('<path d="M3 9l9-5 9 5M4 9h16M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 21h18M4 18h16"/>'),dome:j('<path d="M5 21V12a7 7 0 0 1 14 0v9M3 21h18M12 3v2M9.5 21v-4a2.5 2.5 0 0 1 5 0v4M5 12h14"/>'),city:j('<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6M9 11h.01M15 11h.01"/>'),swipe:j('<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>'),minus:j('<path d="M5 12h14"/>'),plus:j('<path d="M12 5v14M5 12h14"/>'),expand:j('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),camera:j('<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>')};function Nt(t){let n=t&&t.querySelector(".hs-track");if(!n||n.dataset.hsReady)return;n.dataset.hsReady="1";let e=t.querySelector('[data-hs="prev"]'),a=t.querySelector('[data-hs="next"]'),r=()=>{let M=n.scrollWidth-n.clientWidth,z=n.scrollLeft<=2,h=n.scrollLeft>=M-2;t.classList.toggle("can-left",M>2&&!z),t.classList.toggle("can-right",M>2&&!h),e&&(e.disabled=z),a&&(a.disabled=h||M<=2)};n.addEventListener("scroll",r,{passive:!0}),"ResizeObserver"in window&&new ResizeObserver(r).observe(n),window.addEventListener("load",r),r();let i=null,s=()=>{n.style.scrollSnapType="none",clearTimeout(i),i=setTimeout(()=>{n.style.scrollSnapType=""},220)};n.addEventListener("wheel",M=>{if(M.ctrlKey||Math.abs(M.deltaX)>=Math.abs(M.deltaY))return;let z=n.scrollWidth-n.clientWidth;if(z<=2)return;let h=M.deltaY>0;if(h&&n.scrollLeft>=z-1||!h&&n.scrollLeft<=1)return;M.preventDefault(),s();let y=M.deltaMode===1?M.deltaY*40:M.deltaY;n.scrollLeft+=y*1.15},{passive:!1});let c=null;n.addEventListener("pointerdown",M=>{M.pointerType!=="mouse"||M.button!==0||(c={x:M.clientX,left:n.scrollLeft,moved:!1,id:M.pointerId})}),n.addEventListener("pointermove",M=>{if(!c)return;let z=M.clientX-c.x;if(!c.moved&&Math.abs(z)>6){c.moved=!0;try{n.setPointerCapture(c.id)}catch{}n.classList.add("dragging"),n.style.scrollSnapType="none"}c.moved&&(n.scrollLeft=c.left-z)});let p=()=>{if(!c)return;let M=c.moved;c=null,n.classList.remove("dragging"),n.style.scrollSnapType="",M&&(n.dataset.justDragged="1",setTimeout(()=>{delete n.dataset.justDragged},60))};n.addEventListener("pointerup",p),n.addEventListener("pointercancel",p),n.addEventListener("click",M=>{n.dataset.justDragged&&(M.preventDefault(),M.stopPropagation())},!0),n.addEventListener("dragstart",M=>M.preventDefault());let T=M=>n.scrollBy({left:M*Math.max(240,n.clientWidth*.8),behavior:"smooth"});e&&e.addEventListener("click",()=>T(-1)),a&&a.addEventListener("click",()=>T(1))}var gn=t=>`<button type="button" class="hs-btn" data-hs="${t}" aria-label="${l(o("hs."+t))}">${t==="prev"?L.chevL:L.chevR}</button>`;function me(t,n){let e=null,a=[];function r(...i){a=i,clearTimeout(e),e=setTimeout(()=>{e=null,t(...a)},n)}return r.cancel=()=>{clearTimeout(e),e=null},r}var Ps=["all","title","author","subject"],Os=["","new","old","title"],pe=["","local","ol","ia","oa","ws"],ea=t=>pe.includes(t)&&t!==""&&t!=="local",rt=Object.freeze({genre:"",sub:"",q:"",field:"all",lang:"",from:null,to:null,full:bt.defaultFullOnly,sort:"",src:"",type:""});function fe(t,n=new Date().getFullYear()){let e=Number.parseInt(t,10);return Number.isInteger(e)&&e>=bt.minYear&&e<=n+1?e:null}var Hs=(t,n)=>t==null?n:!(t===!1||t==="0"||t==="false");function Rt(t={}){let n=B.find(a=>a.id===t.genre),e={genre:n?n.id:"",sub:n&&n.subs.includes(t.sub)?t.sub:"",q:String(t.q||"").replace(/\s+/g," ").trim().slice(0,120),field:Ps.includes(t.field)?t.field:"all",lang:on.some(a=>a.code===t.lang)?t.lang:"",from:fe(t.from),to:fe(t.to),full:Hs(t.full,rt.full),sort:Os.includes(t.sort)?t.sort:"",src:pe.includes(t.src)?t.src:"",type:sn.includes(t.type)?t.type:""};return e.from&&e.to&&e.from>e.to&&([e.from,e.to]=[e.to,e.from]),ea(e.src)&&(e.type=""),e}var In=t=>JSON.stringify(t),ht=t=>t.q.length>=bt.minQueryLength?t.q:"",Bt=t=>t.src!=="local"&&!t.type,xt=t=>Bt(t)&&(t.src===""||t.src==="ol"),zr=t=>t.src===""||t.src==="local";function it(t={}){let n=Rt({...rt,...t}),e=new URLSearchParams;n.q&&e.set("q",n.q),n.field!=="all"&&e.set("field",n.field),n.sub&&e.set("sub",n.sub),n.src&&e.set("src",n.src),n.type&&e.set("type",n.type),n.lang&&e.set("lang",n.lang),n.from&&e.set("from",String(n.from)),n.to&&e.set("to",String(n.to)),n.full!==rt.full&&e.set("full",n.full?"1":"0"),n.sort&&e.set("sort",n.sort);let a=e.toString();return(n.genre?`#/genre/${n.genre}`:"#/books")+(a?"?"+a:"")}function Sr(t,n){return Rt({genre:t[0]==="genre"?t[1]:"",q:n.get("q"),field:n.get("field"),sub:n.get("sub"),lang:n.get("lang"),from:n.get("from"),to:n.get("to"),sort:n.get("sort"),src:n.get("src"),type:n.get("type"),full:n.has("full")?n.get("full"):void 0})}function yn(t,n=1,e=bt.pageSize){let a=B.find(c=>c.id===t.genre),r=a?[t.sub||a.subject]:[],i={page:n,limit:e,language:t.lang,fullOnly:t.full,yearFrom:t.from,yearTo:t.to,sort:t.sort,subject:r},s=ht(t);return s&&(t.field==="title"?i.title=s:t.field==="author"?i.author=s:t.field==="subject"?i.subject=r.concat(s):i.q=s),i}var aa=new Map;function he(t){return aa.set(t.uid,t),t.uid}var ge=t=>aa.get(t);function Mr(t){for(let n of aa.values())if(n.ia&&n.ia.includes(t))return n;return null}var ra={rus:"ru",uzb:"uz",eng:"en",ger:"de",fre:"fr",spa:"es",ita:"it",chi:"zh",jpn:"ja",por:"pt"},Fs={new:"publication_year:desc",old:"publication_year:asc",title:"display_name:asc"},Ns=["type:book","is_oa:true"],Rs=t=>Y(t).replace(/,/g," ").replace(/\s+/g," ").trim();function Bs(t){return[t.q,t.title,t.author].concat(t.subject||[]).map(Rs).filter(Boolean).join(" ")}function _s(t){let n=[];return Number.isInteger(t.yearFrom)&&n.push(`from_publication_date:${t.yearFrom}-01-01`),Number.isInteger(t.yearTo)&&n.push(`to_publication_date:${t.yearTo}-12-31`),n}function $r(t={}){let n=Bs(t);if(!n)return null;let e=Ns.slice(),a=ra[t.language];return t.language&&!a?null:(a&&e.push("language:"+a),e.push(..._s(t)),{search:n,filter:e.join(","),sort:Fs[t.sort]||""})}var Ds=4,Us=4e3,Ks=3e3,Gs=1e3,Ws=2100,Vs=Object.fromEntries(Object.entries(ra).map(([t,n])=>[n,t])),vn=t=>typeof t=="string"&&/^W\d{1,12}$/.test(t);function Ys(t){let n=/^https:\/\/openalex\.org\/(W\d{1,12})$/.exec(String(t||""));return n?n[1]:null}function bn(t){if(typeof t!="string"||t.length>2e3)return null;try{let n=new URL(t);return n.protocol==="https:"||n.protocol==="http:"?n.href:null}catch{return null}}var ia=t=>typeof t=="string"?mn(t).replace(/\s+/g," ").trim():"";function Xs(t){if(!t||typeof t!="object")return"";let n=[];for(let[a,r]of Object.entries(t))if(Array.isArray(r))for(let i of r)Number.isInteger(i)&&i>=0&&i<Ks&&(n[i]=a);let e=n.filter(Boolean).join(" ");return mn(e).slice(0,Us)}function Qs(t){return Number.isInteger(t)&&t>=Gs&&t<=Ws?t:null}function Js(t){if(!Array.isArray(t))return[];let n=t.map(e=>ia(e&&e.author&&e.author.display_name)).filter(Boolean);return[...new Set(n)].slice(0,Ds)}function Zs(t){if(!t||typeof t!="object")return{topic:"",subjects:[]};let n=r=>ia(r&&typeof r=="object"?r.display_name:r),e=n(t),a=[...new Set([e,n(t.subfield),n(t.field)].filter(Boolean))];return{topic:e,subjects:a}}function tl(t){let n=t.best_oa_location&&typeof t.best_oa_location=="object"?t.best_oa_location:{},e=t.open_access&&typeof t.open_access=="object"?t.open_access:{};return{pdfUrl:bn(n.pdf_url),landingUrl:bn(n.landing_page_url)||bn(e.oa_url),license:typeof n.license=="string"?n.license.slice(0,40):""}}function oa(t){let n=t&&typeof t=="object"?Ys(t.id):null;if(!n)return null;let e=Vs[t.language],a={source:"oa",uid:"oa:"+n,id:n,title:ia(t.title||t.display_name)||"—",authors:Js(t.authorships),year:Qs(t.publication_year),languages:e?[e]:[],...Zs(t.primary_topic),...tl(t),access:"public"};return"abstract_inverted_index"in t&&(a.description=Xs(t.abstract_inverted_index)),a}function nl(t){return t.language&&t.language!=="rus"?!1:!Number.isInteger(t.yearFrom)&&!Number.isInteger(t.yearTo)}var sa=(t={})=>[t.q,t.title,t.author].some(n=>Y(n));function Ar(t={}){if(!nl(t))return"";let n=[],e=Y(t.q);e&&n.push(e);let a=Y(t.title);a&&n.push(`intitle:"${a}"`);let r=Y(t.author);return r&&n.push(r),n.join(" ")}var kn="https://ru.wikisource.org",el=new Set(["p","h2","h3","h4","ul","ol","li","blockquote","b","strong","i","em","br","table","thead","tbody","tr","td","th","sup","sub"]),al={h1:"h2",h5:"h4",h6:"h4",dd:"blockquote"},rl=new Set(["script","style","noscript","template","iframe","object","embed","img","svg","math","video","audio","source","picture","canvas","form","input","button","select","textarea","link","meta","base","head","title"]),il=[".ws-noexport",".noprint",".mw-editsection","#headertemplate",".headertemplate",".metadata",".navbox",".mw-empty-elt","#toc",".toc",".mw-toc",'[style*="display:none"]','[style*="display: none"]'].join(","),ol=5e4;function sl(t){if(typeof t!="string"||!t.startsWith("/wiki/"))return null;try{let n=new URL(t,kn);return n.origin===kn&&n.pathname.startsWith("/wiki/")?n.href:null}catch{return null}}function ll(t,n,e,a){let r=sl(t.getAttribute("href"));if(!r)return Cn(t,n,e,a);let i=e.createElement("a");i.setAttribute("href",r),i.setAttribute("target","_blank"),i.setAttribute("rel","noopener noreferrer"),n.appendChild(i),Cn(t,i,e,a)}function cl(t,n,e,a){if(a.left--<=0)return;if(t.nodeType===3){n.appendChild(e.createTextNode(t.nodeValue));return}if(t.nodeType!==1)return;let r=t.localName;if(rl.has(r)||t.matches(il))return;if(r==="a"){ll(t,n,e,a);return}let i=al[r]||r;if(!el.has(i)){Cn(t,n,e,a);return}let s=e.createElement(i);n.appendChild(s),Cn(t,s,e,a)}function Cn(t,n,e,a){for(let r of t.childNodes)cl(r,n,e,a)}function ul(t){t.querySelectorAll("p, li, h2, h3, h4, blockquote, b, strong, i, em, sup, sub").forEach(n=>{!n.textContent.trim()&&!n.querySelector("br, table")&&n.remove()})}function Er(t){let n=new DOMParser().parseFromString(String(t||""),"text/html"),e=document.implementation.createHTMLDocument(""),a=e.createElement("div");return Cn(n.body,a,e,{left:ol}),ul(a),a.innerHTML.trim()}var dl=300,ml=600,qt=t=>typeof t=="string"&&/^[1-9]\d{0,9}$/.test(t);function la(t){let n=String(t||"").replace(/\s+/g," ").trim().slice(0,dl),[e,...a]=n.split("/").map(r=>r.trim());return{title:e||"—",part:a.filter(Boolean).join(" / ")}}function Xt(t){return qt(t)?`${kn}/w/index.php?curid=${t}`:null}function fl(t){let n=mn(t).replace(/\s+/g," ").trim().slice(0,ml);return n?`…${n}…`:""}function Lr(t,n,e=""){let a=String(t??"");return!qt(a)||typeof n!="string"?null:{source:"ws",uid:"ws:"+a,id:a,...la(n),authors:[],year:null,subjects:[],languages:["rus"],snippet:fl(e),access:"public"}}var Tr=t=>t&&typeof t=="object"?Lr(t.pageid,t.title,t.snippet):null;function jr(t,n){let e=t&&t.query&&t.query.pages,a=Array.isArray(e)?e[0]:null;return!a||a.missing||a.invalid||a.ns!==0||String(a.pageid)!==n?null:Lr(a.pageid,a.title)}var pl=kn+"/w/api.php",hl=Wt(200),Ir=1e4,ca=(t,n,e)=>Ot(t,async()=>e(await hl(t,n||new AbortController().signal)));function ua(t){let n=new URL(pl);return Object.entries({...t,format:"json",formatversion:"2",origin:"*"}).forEach(([e,a])=>n.searchParams.set(e,String(a))),n.toString()}function da(t){if(!t||typeof t!="object")throw new H("parse");if(t.error)throw new H(t.error.code==="nosuchpageid"?"notFound":"http");return t}async function Cr(t={},{signal:n}={}){let e=lt(t.limit,1,100,20),a=lt(t.page,1,Math.floor(Ir/e),1),r=Ar(t);if(!r)return{numFound:0,page:a,limit:e,docs:[]};let i=ua({action:"query",list:"search",srsearch:r,srnamespace:0,srlimit:e,sroffset:(a-1)*e,srprop:"snippet"});return ca(i,n,s=>{let c=da(s).query;if(!c||!Array.isArray(c.search))throw new H("parse");let p=Number(c.searchinfo&&c.searchinfo.totalhits);return{numFound:Number.isFinite(p)?Math.min(p,Ir):0,page:a,limit:e,docs:c.search.map(Tr).filter(Boolean)}})}async function Pr(t,{signal:n}={}){if(!qt(t))throw new H("badKey");let e=ua({action:"query",pageids:t});return ca(e,n,a=>jr(da(a),t))}async function Or(t,{signal:n}={}){if(!qt(t))throw new H("badKey");let e=ua({action:"parse",pageid:t,prop:"text",disableeditsection:1});return ca(e,n,a=>{let r=da(a).parse;if(!r||typeof r.text!="string"||typeof r.title!="string")throw new H("parse");return{id:t,...la(r.title),html:Er(r.text)}})}var Hr={local:{cls:"b-local",icon:"book",key:"badge.local"},full:{cls:"b-full",icon:"check",key:"badge.full"},fragment:{cls:"b-fragment",icon:"lock",key:"badge.fragment"},none:{cls:"b-none",icon:"",key:"badge.none"},oa:{cls:"b-full",icon:"check",key:"badge.oa"},ws:{cls:"b-full",icon:"book",key:"badge.ws"}};function Fr(t){let n=Hr[t]||Hr.none;return`<span class="badge ${n.cls}">${n.icon?L[n.icon]:""}${l(o(n.key))}</span>`}var xn='target="_blank" rel="noopener noreferrer"',gt=(t,n,e,a,r)=>`<a class="btn ${t}" href="${l(n)}" ${e}>${a}<span>${l(r)}</span></a>`;function gl(t){let e=G.get(t.id)&&G.percent(t)<100?o("act.continue"):o("act.read"),a=gt("btn-red",At(t),"",L.book,e),r=Ft(t);return r&&(a+=gt("btn-outline",r,"download",L.download,o("act.pdf")),Vt(t)&&(a+=gt("btn-ghost",r,'target="_blank" rel="noopener"',L.external,o("act.openPdf")))),a}function yl(t){let n=ta(t),e=gt("btn-red",`#/read/ia/${encodeURIComponent(n)}`,"",L.book,o("act.readFree")),a=Ht(n);return a?t.source==="ia"?e+gt("btn-outline",a.details,xn,L.external,o("act.archive")):e+gt("btn-outline",a.pdf,xn,L.download,o("act.pdf")):e}function bl(t){let n=bn(t.pdfUrl);if(n)return gt("btn-red",n,xn,L.external,o("act.openPdf"));let e=bn(t.landingUrl);return e?gt("btn-red",e,xn,L.external,o("act.publisher")):""}function vl(t){let n=gt("btn-red",`#/read/ws/${encodeURIComponent(t.id)}`,"",L.book,o("act.read")),e=Xt(t.id);return e?n+gt("btn-outline",e,xn,L.external,o("act.wikisource")):n}function Nr(t){let n=$t(t);if(n==="local")return gl(t);if(n==="full")return yl(t);if(n==="oa")return bl(t);if(n==="ws")return vl(t);let e=o(n==="fragment"?"act.fragment":"act.ol");return gt("btn-outline",le(t.key),xn,L.external,e)}var qn=bt.minQueryLength;function Rr(t){let n=ge(t);n&&(location.hash=pn(n))}function kl(t,n,e,a,r){let i=r&&r.context.get(t.uid),s=[fn(t),t.year,i&&i.pages.length?mt(t,i.pages[0]):""].filter(Boolean).join(" · "),c=t.source==="local"&&r?at.markup(et(t),r.matched):ae(et(t),a);return`<div class="sug" role="option" id="${e}-o${n}" data-uid="${l(t.uid)}" aria-selected="false">
      <span class="sug-cover">${kt(t,{size:"S"})}</span>
      <span class="sug-txt"><b>${c}</b><small>${l(s)}</small></span>
      ${Fr($t(t))}
    </div>`}function ye(t,n){let e=t.querySelector(".sbox-input"),a=t.querySelector(".sbox-pop"),r=[],i=-1,s=null,c=null,p=()=>e.value.replace(/\s+/g," ").trim(),T=()=>document.activeElement===e;function M(){a.innerHTML&&(a.hidden=!1,e.setAttribute("aria-expanded","true"))}function z(){a.hidden=!0,e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-activedescendant"),i=-1}function h(f){let d=a.querySelectorAll(".sug");d.forEach((v,x)=>v.setAttribute("aria-selected",String(x===f))),i=f,f>=0&&d[f]?(e.setAttribute("aria-activedescendant",d[f].id),d[f].scrollIntoView({block:"nearest"})):e.removeAttribute("aria-activedescendant")}function y(f,d="info"){r=[],a.innerHTML=`<div class="sug-hint" role="status">${L[d]||L.info}<span>${l(f)}</span></div>`,T()&&M()}function $(f,d,v,x=null){if(v===p()){if(c=v,!f.length){let g=x&&x.suggestion;y(g?`${o("search.none")} ${o("search.didYouMean")} «${g}»`:o("search.none"),"search");return}r=f.map(he),a.innerHTML=f.map((g,w)=>kl(g,w,a.id,v,x)).join("")+`<button type="button" class="sug-all" data-sug="all"><span>${l(o("search.all"))}: ${l(vt(d))}</span>${L.arrow}</button>`,i=-1,T()&&M()}}let I=me(()=>{let f=p(),d=f.length>=qn?f:"";d!==s&&(s=d,n.onQuery(d))},bt.debounceMs);return e.addEventListener("input",()=>{let f=p();f?f.length<qn&&y(o("search.min",{n:qn}),"info"):(z(),r=[],c=null),I()}),e.addEventListener("keydown",f=>{if(f.key==="ArrowDown"||f.key==="ArrowUp"){if(!r.length)return;f.preventDefault(),M();let d=f.key==="ArrowDown"?1:-1;h((i+d+r.length)%r.length)}else if(f.key==="Escape"&&!a.hidden)f.preventDefault(),z();else if(f.key==="Enter"&&i>=0&&!a.hidden){f.preventDefault();let d=r[i];z(),Rr(d)}}),t.addEventListener("submit",f=>{f.preventDefault(),I.cancel();let d=p();if(d&&d.length<qn){y(o("search.min",{n:qn}),"info"),e.focus();return}z(),s=d,n.onSubmit(d)}),a.addEventListener("mousedown",f=>f.preventDefault()),a.addEventListener("click",f=>{let d=f.target.closest(".sug");d?(z(),Rr(d.dataset.uid)):f.target.closest('[data-sug="all"]')&&(z(),s=p(),n.onSubmit(p()))}),t.addEventListener("focusout",()=>{setTimeout(()=>{t.contains(document.activeElement)||z()},0)}),e.addEventListener("focus",()=>{c&&c===p()&&r.length&&M()}),{input:e,showResults:$,showHint:y,showError:f=>y(f,"alert"),hide:z,setLoading:f=>t.classList.toggle("loading",!!f),setValue(f){T()||(e.value=f),s=f.length>=qn?f:""},isFocused:T}}var ma=new Set,wn={lock(t){ma.add(t),document.body.style.overflow="hidden"},unlock(t){ma.delete(t),ma.size||(document.body.style.overflow="")}};var xl=Object.freeze({books:[],context:new Map,matched:new Set,suggestion:null});function ql(t,n){return!(n.genre&&t.genre!==n.genre||n.sub&&!t.subjects.includes(n.sub)||n.type&&t.type!==n.type||n.lang&&!t.languages.includes(n.lang)||n.from&&(!t.year||t.year<n.from)||n.to&&(!t.year||t.year>n.to))}function wl(t,n,e,a,r){let i=s=>e.results.get(s.id).score;n.sort==="title"?t.sort((s,c)=>a(s).localeCompare(a(c),r)):n.sort==="new"?t.sort((s,c)=>(c.year||0)-(s.year||0)):n.sort==="old"?t.sort((s,c)=>(s.year||9999)-(c.year||9999)):e?t.sort((s,c)=>i(c)-i(s)):t.sort((s,c)=>(c.format==="pdf")-(s.format==="pdf"))}function be(t,n,e,{titleOf:a=i=>i.title.ru,locale:r="ru"}={}){if(!zr(t))return xl;let i=ht(t),s=i?e.search(i,{field:t.field}):null,c=n.filter(T=>ql(T,t)&&(!s||s.results.has(T.id)));wl(c,t,s,a,r);let p=new Map;return s&&c.forEach(T=>p.set(T.uid,{pages:s.results.get(T.id).pages})),{books:c,context:p,matched:s?s.matched:new Set,suggestion:i&&!c.length?e.suggest(i):null}}var k={},b={state:{...rt},visible:!1,box:null,controller:null,shelvesController:null,shelfObserver:null,shelfData:{},mode:null,results:fa()};function fa(t={}){return{local:[],ctx:null,docs:[],numFound:0,page:0,exhausted:!1,loading:!1,error:null,loadingMore:!1,moreError:null,remoteUsed:!0,...t}}var ve=t=>be(t,V(),at,{titleOf:n=>R(n.title),locale:ut()}),Pn=t=>o(t.src?"src."+t.src:"src.remote");var Br=null;function pa(t){return[t.lang,t.field!=="all",t.from,t.to,t.full!==rt.full,t.sort,t.sub,t.src,t.type].filter(Boolean).length}var _r=t=>V().filter(n=>!t||n.genre===t).length;function ke(t,n,e){t.querySelector(".pick-list").innerHTML=e.map(({value:a,label:r,count:i})=>`<label class="pick-item">
        <input type="radio" name="${n}" value="${l(a)}">
        <span>${l(r)}</span>${i!==void 0?`<span class="pick-n">${i}</span>`:""}
      </label>`).join("")}function zl(){let t=ut();if(Br===t)return;Br=t,ke(k.fGenre,"genre",[{value:"",label:o("genres.all"),count:_r("")},...B.map(e=>({value:e.id,label:Z(e),count:_r(e.id)}))]),ke(k.fSrc,"src",pe.map(e=>({value:e,label:o("src."+(e||"all"))})));let n=sn.filter(e=>V().some(a=>a.type===e));ke(k.fType,"type",[{value:"",label:o("type.all")},...n.map(e=>({value:e,label:o("type."+e)}))]),ke(k.fLang,"lang",[{value:"",label:o("f.langAll")},...on.map(e=>({value:e.code,label:e[t]||e.ru}))])}var xe=(t,n)=>t.querySelectorAll('input[type="radio"]').forEach(e=>{e.checked=e.value===n});function qe(){let t=b.state;zl(),xe(k.fGenre,t.genre),xe(k.fSrc,t.src),xe(k.fType,t.type),xe(k.fLang,t.lang),k.fType.disabled=ea(t.src),k.fField.value=t.field,k.fSort.value=t.sort,k.fFull.checked=t.full,k.fFull.disabled=!xt(t),k.fFull.closest(".switch").classList.toggle("is-disabled",!xt(t)),document.activeElement!==k.fFrom&&(k.fFrom.value=t.from||""),document.activeElement!==k.fTo&&(k.fTo.value=t.to||""),[k.fFrom,k.fTo].forEach(e=>e.setAttribute("aria-invalid","false")),k.fFrom.max=k.fTo.max=String(new Date().getFullYear()+1),(t.field!=="all"||t.from||t.to)&&(k.moreFilters.open=!0);let n=pa(t);k.fReset.hidden=n===0,k.filtersCount.hidden=n===0,k.filtersCount.textContent=String(n),b.box.setValue(t.q)}function Sl(t){if(!t){k.catTitle.textContent=o("cat.title"),k.catDesc.textContent=o("cat.desc"),k.catCrumb.textContent=o("cat.crumb");return}let n=l(Z(t));k.catTitle.textContent=Z(t),k.catDesc.textContent=An(`genre.${t.id}.desc`)?o(`genre.${t.id}.desc`):t.subs.map(Mt).join(", "),k.catCrumb.innerHTML=`<a href="#/books">${l(o("cat.crumb"))}</a><span aria-hidden="true">/</span><span>${n}</span>`}function Ml(t,n){if(k.subsRow.hidden=!n,!n)return;let e=(a,r)=>{let i=a?V().filter(s=>s.genre===n.id&&s.subjects.includes(a)).length:0;return`<button type="button" class="chip" data-sub="${l(a)}" aria-pressed="${t.sub===a}">${l(r)}${i?`<span class="chip-n">${i}</span>`:""}</button>`};k.subsStrip.innerHTML=e("",o("sub.all"))+n.subs.map(a=>e(a,Mt(a))).join("")}function we(){let t=b.state,n=B.find(e=>e.id===t.genre);Sl(n),Ml(t,n)}function Dr(t,n,e,a){let r=new Set(a?t.docs.map(s=>s.uid):[]),i=n.docs.filter(s=>!r.has(s.uid));return{docs:a?t.docs.concat(i):i,fresh:i,numFound:n.numFound,page:e,exhausted:!i.length}}var Ur=t=>!t.exhausted&&t.docs.length<t.numFound&&t.page<500;var Gr="https://api.openalex.org",$l=Wt(200),Wr=["id","title","authorships","publication_year","open_access","best_oa_location","language","primary_topic","abstract_inverted_index"].join(","),Kr=1e4,Vr=(t,n,e)=>Ot(t,async()=>e(await $l(t,n||new AbortController().signal)));async function Yr(t={},{signal:n}={}){let e=lt(t.limit,1,100,20),a=lt(t.page,1,Math.floor(Kr/e),1),r=$r(t);if(!r)return{numFound:0,page:a,limit:e,docs:[]};let i=new URL("/works",Gr);return i.searchParams.set("search",r.search),i.searchParams.set("filter",r.filter),r.sort&&i.searchParams.set("sort",r.sort),i.searchParams.set("per-page",String(e)),i.searchParams.set("page",String(a)),i.searchParams.set("select",Wr),Vr(i.toString(),n,s=>{if(!s||!Array.isArray(s.results))throw new H("parse");let c=Number(s.meta&&s.meta.count);return{numFound:Number.isFinite(c)?Math.min(c,Kr):0,page:a,limit:e,docs:s.results.map(oa).filter(Boolean)}})}async function ha(t,{signal:n}={}){if(!vn(t))throw new H("badKey");let e=`${Gr}/works/${t}?select=${Wr}`;return Vr(e,n,a=>oa(a))}var Xr=t=>vn(t)?"https://openalex.org/"+t:null;var ga={ol:lr,ia:gr,oa:Yr,ws:Cr};function Al(t){let n=["ol","ia","oa"];return sa(t)?n.concat("ws"):n}function El(t){let n=new Set(t.flatMap(c=>c.docs.filter(p=>p.source==="ol").flatMap(p=>p.ia||[]))),e=new Set,a=t.map(c=>c.docs.filter(p=>p.source==="ia"&&n.has(p.id)||e.has(p.uid)?!1:(e.add(p.uid),!0))),r=[],i=Math.max(0,...a.map(c=>c.length));for(let c=0;c<i;c++)a.forEach(p=>c<p.length&&r.push(p[c]));return{numFound:t.reduce((c,p)=>c+p.numFound,0),page:t[0].page,limit:t[0].limit,docs:r}}var Ll=t=>({numFound:0,page:t.page||1,limit:t.limit||20,docs:[]});async function _t(t,n,{signal:e}={}){if(Object.hasOwn(ga,n))return ga[n](t,{signal:e});if(n)return Ll(t);let a=await Promise.allSettled(Al(t).map(s=>ga[s](t,{signal:e}))),r=a.filter(s=>s.status==="rejected").map(s=>s.reason),i=r.find(nt);if(i)throw i;if(r.length===a.length)throw r[0];return El(a.filter(s=>s.status==="fulfilled").map(s=>s.value))}var Qr=new Map,Jr=new Set;function zn(t,n){Qr=t||new Map,Jr=n||new Set}var On=t=>Qr.get(t)||null,Hn=()=>Jr;function Zr(t,n,e){return t.source==="local"&&On(t.uid)?at.markup(n,Hn()):ae(n,e)}function Tl(t){let n=On(t.uid);if(!n||!n.pages.length)return"";let e=n.pages[0],a=at.snippet(t.id,e,Hn(),120);return a?`<a class="bcard-hit" href="${l(At(t,ue(t,e)))}"><b>${l(mt(t,e))}</b> ${a}</a>`:""}function jl(t){let n=$t(t);return n==="local"?t.format==="pdf"?o("card.localPdf",{n:t.pageCount}):o("card.localText",{n:t.chapters.length}):o("card."+n)}function ot(t,{query:n="",hint:e=""}={}){he(t);let a=$t(t)==="local"?G.percent(t):0,r=et(t),i=[fn(t),t.year].filter(Boolean).join(", ");return`<article class="bcard" data-uid="${l(t.uid)}">
      <div class="bcard-cover">${kt(t,{hint:e})}</div>
      <h3 class="bcard-title"><a href="${l(pn(t))}">${Zr(t,r,n)}</a></h3>
      <p class="bcard-author">${Zr(t,i,n)}</p>
      <p class="bcard-access">${l(jl(t))}</p>
      ${Tl(t)}
      ${a?`<div class="bcard-progress" title="${a}%"><span style="width:${a}%"></span></div>`:""}
    </article>`}function Dt(t){return`<div class="bcard sk-card" aria-hidden="true"><span class="sk sk-cover"></span>
      <span class="sk sk-line w90"></span><span class="sk sk-line w50"></span><span class="sk sk-line w40"></span></div>`.repeat(t)}var Il=t=>`<button type="button" class="btn ${t.primary?"btn-red":"btn-outline"}" ${t.attrs}>${t.icon?L[t.icon]:""}<span>${l(t.label)}</span></button>`;function Et({icon:t="search",title:n="",text:e="",list:a=[],actions:r=[],extraHtml:i=""}){return`<div class="state" role="status">
      <div class="state-ico">${L[t]||L.info}</div>
      <h3>${l(n)}</h3>
      ${e?`<p>${l(e)}</p>`:""}
      ${i}
      ${a.length?`<ul>${a.map(s=>`<li>${l(s)}</li>`).join("")}</ul>`:""}
      ${r.length?`<div class="state-actions">${r.map(Il).join("")}</div>`:""}
    </div>`}function Lt(t,n,e=""){let a=t==="error";return`<div class="alert${a?" alert-error":""}" role="${a?"alert":"note"}">
      ${a?L.alert:L.info}<div class="alert-body"><span>${l(n)}</span>${e}</div></div>`}var st=t=>o("err."+(t&&t.code||"unknown"));var Cl=6,Pl=()=>`<button type="button" class="btn btn-outline btn-sm" data-cat="retry">${L.refresh}<span>${l(o("err.retry"))}</span></button>`;function ya(t,n,e,a){b.box.showResults(n.slice(0,Cl),e,t,a)}function Ol(t,n){let e=ht(t),a=ve(t);zn(a.context,a.matched);let r=Bt(t);b.mode="grid",b.results=fa({local:a.books,ctx:a,loading:r,remoteUsed:r}),Sn(),n&&((!r||b.results.local.length)&&ya(e,a.books,a.books.length,a),r&&b.box.setLoading(!0))}function Hl(t,n,e){let a=b.results;if(n){a.loadingMore=!1,a.moreError=t,Se();return}a.loading=!1,a.error=t,Sn(),e&&(a.local.length?ya(ht(b.state),a.local,a.local.length,a.ctx):b.box.showError(st(t)))}async function ze({append:t=!1,fromTyping:n=!1}={}){b.shelvesController&&b.shelvesController.abort(),b.controller&&b.controller.abort();let e=new AbortController;b.controller=e;let a=b.state,r=t?b.results.page+1:1;if(t)b.results.loadingMore=!0,b.results.moreError=null,Se();else if(Ol(a,n),!Bt(a))return;try{let i=await _t(yn(a,r),a.src,{signal:e.signal});if(e!==b.controller)return;let s=b.results,c=Dr(s,i,r,t);Object.assign(s,c,{loading:!1,loadingMore:!1}),t?Rl(c.fresh):Sn(),n&&ya(ht(a),s.local.concat(s.docs),s.local.length+s.numFound,s.ctx)}catch(i){if(nt(i)||e!==b.controller)return;Hl(i,t,n)}finally{e===b.controller&&b.box.setLoading(!1)}}function Fl(t,n){let e=[];t.full&&xt(t)&&e.push({label:o("empty.fullOff"),attrs:'data-cat="full-off"',primary:!0,icon:"lock"}),pa(t)&&e.push({label:o("empty.reset"),attrs:'data-cat="reset"',icon:"refresh"});let a=n.ctx&&n.ctx.suggestion,r=a?`<p class="did-you-mean">${l(o("search.didYouMean"))} <button type="button" class="link-btn" data-cat="suggest" data-q="${l(a)}">${l(a)}</button></p>`:"",i=[o("empty.tip1"),o("empty.tipScript"),o("empty.tip2"),o("empty.tip3")];return Et({icon:"search",title:o("empty.title"),text:o("empty.text"),extraHtml:r,list:i,actions:e})}function Nl(t,n,e,a){let r="";if(n.error&&(r+=Lt("error",o("err.partial")+" "+st(n.error),Pl())),xt(t)&&t.full&&n.numFound<bt.pageSize&&!n.error){let c=`<button type="button" class="btn btn-outline btn-sm" data-cat="full-off">${l(o("res.showAll"))}</button>`;r+=Lt("info",o("res.fullNote"),c)}let i=n.remoteUsed?o("res.split",{a:vt(n.local.length),src:Pn(t),b:vt(n.numFound)}):o("src.local")+(e&&n.local.length?" · "+o("search.inText"):""),s=n.local.concat(n.docs).map(c=>ot(c,{query:e,hint:t.genre})).join("");return r+`<div class="res-head"><h2>${l(o("res.found",{n:vt(a)}))}</h2><small>${l(i)}</small></div><div class="books" id="resultsGrid" data-hint="${l(t.genre)}">${s}</div><div class="more" id="moreBox"></div>`}function Sn(){b.mode="grid";let t=b.state,n=b.results,e=ht(t),a=n.local.length+n.numFound;k.catBody.setAttribute("aria-busy",String(n.loading));let r="";t.lang==="uzb"&&xt(t)&&(r+=Lt("info",o("res.uzbNote"))),t.type&&t.src!=="local"&&(r+=Lt("info",o("f.typeNote")));let i=n.error&&!n.local.length;if(n.loading){let s=n.local.map(c=>ot(c,{query:e,hint:t.genre})).join("");r+=`<div class="res-head"><h2>${l(o("res.searching"))}</h2></div>`,r+=`<div class="books" data-hint="${l(t.genre)}">${s}${Dt(n.local.length?6:10)}</div>`}else i?r+=Et({icon:n.error.code==="offline"?"wifiOff":"alert",title:o("err.title"),text:st(n.error),actions:[{label:o("err.retry"),attrs:'data-cat="retry"',primary:!0,icon:"refresh"}]}):a===0?r+=Fl(t,n):r+=Nl(t,n,e,a);k.catBody.innerHTML=r,!n.loading&&a>0&&!i&&Se()}function Rl(t){let n=E("#resultsGrid");if(!n){Sn();return}let e=n.children.length,a=ht(b.state);n.insertAdjacentHTML("beforeend",t.map(s=>ot(s,{query:a,hint:b.state.genre})).join("")),Se();let r=n.children[e],i=r&&r.querySelector(".bcard-title button");i&&i.focus({preventScroll:!0})}function Se(){let t=E("#moreBox");if(!t)return;let n=b.results,e=n.local.length+n.docs.length,a=n.local.length+n.numFound,r=Ur(n),i=a?Math.round(e/a*100):100,s=`<small>${l(o("res.shown",{a:vt(e),b:vt(a)}))}</small>
        <div class="more-bar" aria-hidden="true"><span style="width:${i}%"></span></div>`;if(n.moreError){let p=`<button type="button" class="btn btn-outline btn-sm" data-cat="more">${L.refresh}<span>${l(o("err.retry"))}</span></button>`;s+=Lt("error",st(n.moreError),p)}else if(r){let p=n.loadingMore?o("res.loadingMore"):o("res.more");s+=`<button type="button" class="btn btn-red" data-cat="more"${n.loadingMore?" disabled":""}>${l(p)}</button>`}t.innerHTML=s;let c=E("#resultsGrid");n.loadingMore?c&&!c.querySelector(".sk-card")&&c.insertAdjacentHTML("beforeend",Dt(4)):c&&c.querySelectorAll(".sk-card").forEach(p=>p.remove())}var Bl=4;function _l(t){let n=G.get(t.id),e=G.percent(t),a=t.format==="pdf"?mt(t,n.last||1):R((t.chapters[n.last]||t.chapters[0]).title);return`<a class="cont-item" href="${l(At(t))}">${kt(t)}
      <span class="cont-text"><b>${l(R(t.title))}</b><small>${l(a)} · ${e}%</small>
      <span class="bcard-progress"><span style="width:${e}%"></span></span></span></a>`}function Me(){let t=V().filter(n=>G.get(n.id)&&G.percent(n)<100).sort((n,e)=>(G.get(e.id).at||0)-(G.get(n.id).at||0)).slice(0,Bl);return t.length?`<section class="shelf"><div class="shelf-head"><div class="shelf-title"><h2 id="contTitle">${l(o("cont.title"))}</h2></div></div>
      <div class="cont-row">${t.map(_l).join("")}</div></section>`:""}function Dl(t,n,e){let a=ve({...n,genre:t.id,sub:""}).books;if(!e&&!a.length)return"";let r=a.length?o("genres.local",{n:a.length}):"",i=a.map(s=>ot(s,{hint:t.id})).join("");return`<section class="shelf" data-shelf="${l(t.id)}" data-hint="${l(t.id)}">
          <div class="shelf-head">
            <div class="shelf-title">
              <div><h2>${l(Z(t))}</h2><small data-shelf-count>${l(r)}</small></div></div>
            <a class="shelf-link" href="${l(it({...n,genre:t.id,sub:""}))}">${l(o("shelf.seeAll"))}${L.arrow}</a>
          </div>
          <div class="hs">${gn("prev")}<div class="hs-track" data-shelf-track>${i}<span class="ol-slot">${e?Dt(a.length?3:6):""}</span></div>${gn("next")}</div>
        </section>`}function ba({fromMemory:t=!1}={}){b.mode="shelves",b.controller&&b.controller.abort(),b.shelvesController&&b.shelvesController.abort(),t||(b.shelfData={}),b.shelvesController=new AbortController,b.shelfObserver&&b.shelfObserver.disconnect(),k.catBody.setAttribute("aria-busy","false"),zn(new Map,new Set);let n=b.state,e=Bt(n),a=Me();n.lang==="uzb"&&xt(n)&&(a+=Lt("info",o("res.uzbNote"))),n.type&&n.src!=="local"&&(a+=Lt("info",o("f.typeNote")));let r=B.map(i=>Dl(i,n,e)).filter(Boolean);if(a+=r.join(""),!r.length){let i={label:o("empty.reset"),attrs:'data-cat="reset"',icon:"refresh"};a+=Et({icon:"search",title:o("empty.title"),text:o("shelf.empty"),actions:[i]})}k.catBody.innerHTML=a,k.catBody.querySelectorAll(".hs").forEach(Nt),e&&Ul()}function Ul(){let t=Array.from(k.catBody.querySelectorAll("[data-shelf]"));if(!("IntersectionObserver"in window)){t.forEach($e);return}b.shelfObserver=new IntersectionObserver(n=>{n.forEach(e=>{e.isIntersecting&&(b.shelfObserver.unobserve(e.target),$e(e.target))})},{rootMargin:"600px 0px"}),t.forEach(n=>b.shelfObserver.observe(n))}async function Kl(t,n,e){let a=b.shelvesController.signal;e.innerHTML=Dt(n?3:6);let r={...b.state,genre:t,sub:"",q:""};try{let i=await _t(yn(r,1),r.src,{signal:a});return{docs:i.docs,numFound:i.numFound}}catch(i){return nt(i)?null:{error:i}}}async function $e(t){let n=B.find(c=>c.id===t.dataset.shelf);if(!n)return;let e=t.querySelector(".ol-slot"),a=t.querySelectorAll('.bcard[data-uid^="local:"]').length,r=b.shelvesController.signal,i=b.shelfData[n.id];if(!i||i.error){if(i=await Kl(n.id,a,e),!i||r.aborted)return;b.shelfData[n.id]=i}let s=a?[o("genres.local",{n:a})]:[];if(i.error)e.innerHTML=`<div class="shelf-msg"><span>${l(st(i.error))}</span>
          <button type="button" class="btn btn-outline btn-sm" data-cat="retry-shelf">${L.refresh}<span>${l(o("err.retry"))}</span></button></div>`;else if(i.docs.length)s.push(o("shelf.count",{src:Pn(b.state),n:vt(i.numFound)})),e.innerHTML=i.docs.map(c=>ot(c,{hint:n.id})).join("");else{s.push(o("shelf.count",{src:Pn(b.state),n:0}));let c=xt(b.state)&&b.state.full?`<button type="button" class="btn btn-outline btn-sm" data-cat="full-off">${l(o("empty.fullOff"))}</button>`:"";e.innerHTML=a?"":`<div class="shelf-msg"><span>${l(o("shelf.empty"))}</span>${c}</div>`}t.querySelector("[data-shelf-count]").textContent=s.join(" · ")}var Gl=["catTitle","catDesc","catCrumb","subsRow","subsStrip","subsScroller","filters","filtersToggle","filtersCount","filtersClose","filtersDone","filtersBackdrop","moreFilters","fGenre","fLang","fField","fFrom","fTo","fSort","fFull","fReset","fSrc","fType","catBody"],ni="(max-width: 999px)",Wl=700,Vl=()=>!b.state.genre&&!ht(b.state);function ei({fromTyping:t=!1}={}){Vl()?(t&&b.box.hide(),ba()):ze({fromTyping:t})}function yt(t,{fromTyping:n=!1}={}){let e=Rt({...b.state,...t});In(e)!==In(b.state)&&(b.state=e,history.replaceState(null,"",it(e)),qe(),we(),ei({fromTyping:n}))}var ai=()=>yt({field:"all",lang:"",from:null,to:null,full:rt.full,sort:"",sub:"",src:"",type:""});function Yl(t){let n=t.target.closest("[data-cat]");if(!n)return;let e=n.dataset.cat;if(e==="retry")ze();else if(e==="more")ze({append:!0});else if(e==="full-off")yt({full:!1});else if(e==="reset")ai();else if(e==="suggest")yt({q:n.dataset.q||""});else if(e==="retry-shelf"){let a=n.closest("[data-shelf]");a&&(delete b.shelfData[a.dataset.shelf],$e(a))}}function Xl(){let t=()=>{[k.fFrom,k.fTo].every(a=>{let r=a.value===""||fe(a.value)!==null;return a.setAttribute("aria-invalid",String(!r)),r})&&yt({from:k.fFrom.value,to:k.fTo.value})},n=me(t,Wl);[k.fFrom,k.fTo].forEach(e=>{e.addEventListener("input",n),e.addEventListener("change",()=>{n.cancel(),t()})})}function Ae(t){k.filters.classList.toggle("open",t),k.filtersBackdrop.hidden=!t,k.filtersToggle.setAttribute("aria-expanded",String(t)),t?(wn.lock("filters"),k.filtersClose.focus()):wn.unlock("filters")}function ti(){k.filters.classList.contains("open")&&(Ae(!1),k.filtersToggle.focus())}function Ql(t){location.hash=it({...b.state,genre:t,sub:""})}function Jl(){let t={src:"src",type:"type",lang:"lang"};k.filters.addEventListener("change",n=>{let e=n.target;e.name==="genre"?Ql(e.value):t[e.name]&&yt({[t[e.name]]:e.value})}),k.fField.addEventListener("change",()=>yt({field:k.fField.value})),k.fSort.addEventListener("change",()=>yt({sort:k.fSort.value})),k.fFull.addEventListener("change",()=>yt({full:k.fFull.checked})),k.fReset.addEventListener("click",ai),Xl(),k.filtersToggle.addEventListener("click",()=>Ae(!0)),[k.filtersClose,k.filtersDone,k.filtersBackdrop].forEach(n=>n.addEventListener("click",ti)),k.filters.addEventListener("keydown",n=>{n.key==="Escape"&&ti()}),window.matchMedia(ni).addEventListener("change",n=>{n.matches||Ae(!1)}),k.subsStrip.addEventListener("click",n=>{let e=n.target.closest("[data-sub]");e&&yt({sub:e.dataset.sub})})}function ri(){Gl.forEach(t=>{k[t]=E("#"+t)}),b.box=ye(E("#catSearch"),{onQuery:t=>yt({q:t},{fromTyping:!0}),onSubmit:t=>{yt({q:t}),window.matchMedia(ni).matches&&(b.box.input.blur(),k.catBody.scrollIntoView({behavior:"smooth",block:"start"}))}}),Jl(),k.catBody.addEventListener("click",Yl),Nt(k.subsScroller),dt(()=>{b.visible&&(qe(),we(),b.mode==="grid"?Sn():b.mode==="shelves"&&ba({fromMemory:!0}))})}function va(t){let n=b.visible,e=In(b.state);b.visible=!0,b.state=t,qe(),we();let a=In(t)!==e;(!n||a||!b.mode)&&ei(),(!n||a)&&window.scrollTo(0,0)}function ii(){b.visible=!1,k.filters&&Ae(!1),b.controller&&b.controller.abort(),b.shelvesController&&b.shelvesController.abort(),b.box&&b.box.hide()}var Zl={spb:"Санкт-Петербург, Университетская набережная, 7-9",tas:"Ташкент, улица Шахрисабз, 16"},tc=4e3;function oi(){pt("[data-map]").forEach(t=>{let n=encodeURIComponent(Zl[t.dataset.map]);t.innerHTML=`<a class="map-link" href="https://yandex.ru/maps/?text=${n}" target="_blank" rel="noopener noreferrer">${l(o("map.y"))}${L.external}</a><a class="map-link" href="https://www.google.com/maps/search/?api=1&amp;query=${n}" target="_blank" rel="noopener noreferrer">${l(o("map.g"))}${L.external}</a>`})}var Ee=null;function Le(){let t=E("#contacts");t.scrollIntoView({behavior:"smooth",block:"start"}),Ee&&Ee.stop();let n=()=>{let s=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;Math.abs(t.getBoundingClientRect().top-s)>8&&t.scrollIntoView({behavior:"auto",block:"start"})},e="ResizeObserver"in window?new ResizeObserver(n):null,a=["wheel","touchstart","keydown"],r=()=>{e&&e.disconnect(),clearTimeout(i),a.forEach(s=>window.removeEventListener(s,r)),Ee=null},i=setTimeout(r,tc);e&&e.observe(E("#main")),a.forEach(s=>window.addEventListener(s,r,{passive:!0})),"onscrollend"in window&&window.addEventListener("scrollend",n,{once:!0}),Ee={stop:r},t.focus({preventScroll:!0}),t.classList.remove("contacts-flash"),t.offsetWidth,t.classList.add("contacts-flash")}function si(){oi(),dt(oi)}var li=t=>t.id.replace(/(-\d+)+$/,""),ci=t=>(t.id.match(/(-\d+)+$/)?.[0]??"").split("-").filter(Boolean).map(Number);function nc(t,n){let e=ci(t),a=ci(n);for(let r=0;r<Math.max(e.length,a.length);r++){let i=(e[r]??0)-(a[r]??0);if(i)return i}return 0}function ui(t){let n=new Map;for(let a of t){if(a.type!=="journal")continue;let r=li(a),i=n.get(r);(!i||nc(a,i)>0)&&n.set(r,a)}let e=new Set;return t.flatMap(a=>{if(a.type!=="journal")return[a];let r=li(a);return e.has(r)?[]:(e.add(r),[n.get(r)])})}var ka=6,ec=[{genre:"economics",sub:"insurance",src:"local"},{genre:"law",sub:"conflict of laws",src:"local"},{genre:"law",sub:"maritime law",src:"local"},{genre:"programming",sub:"management information systems",src:"local"},{genre:"law",sub:"political science",src:"local"}],ac=t=>V().filter(n=>n.genre===t).length,di=4;function rc(t,n){let e=An(`genre.${t.id}.desc`)?`<p>${l(o(`genre.${t.id}.desc`))}</p>`:"",a=t.subs.length-di,r=t.subs.slice(0,di).map(s=>`<a href="${l(it({genre:t.id,sub:s}))}">${l(Mt(s))}</a>`).join("")+(a>0?`<a class="sec-more" href="#/genre/${l(t.id)}">${l(o("genres.more",{n:a}))}</a>`:""),i=ac(t.id);return`<li class="sec-item" style="--cv-bg: var(--cv-${n}-bg); --cv-ink: var(--cv-${n}-ink)">
      <span class="sec-ico" aria-hidden="true">${L[t.icon]||""}</span>
      <h3><a href="#/genre/${l(t.id)}">${l(Z(t))}</a></h3>
      <span class="sec-count">${l(o("genres.local",{n:i}))} · ${l(o("genres.ol"))}</span>
      ${e}
      <div class="sec-subs">${r}</div>
    </li>`}function mi(){return ui(V().filter(t=>t.format==="pdf").sort((t,n)=>(n.added||"").localeCompare(t.added||"")||(n.year||0)-(t.year||0)))}function ic(){let t=Me(),n=E("#homeContinue");n.hidden=!t,n.innerHTML=t?`<div class="container">${t}</div>`:""}var oc=3,sc=["morskoe-pravo-2022-4","insurance-chernova-t1","philosophy-of-law"];function lc(t){let n=sc.map(a=>V().find(r=>r.id===a)).filter(Boolean),e=t.filter(a=>!n.includes(a));return n.concat(e).slice(0,oc)}function cc(t){E("#heroShelf").innerHTML=lc(t).map((n,e)=>`<li style="--i:${e}"><a href="${l(pn(n))}" aria-label="${l(et(n))}">${kt(n)}</a></li>`).join("")}var fi={rus:"RU",uzb:"UZ",eng:"EN"};function uc(){let t=V(),n=new Map;t.flatMap(r=>r.languages||[]).filter(r=>fi[r]).forEach(r=>n.set(r,(n.get(r)||0)+1));let e=[...n.entries()].sort((r,i)=>i[1]-r[1]).map(([r])=>fi[r]),a=[["facts.books",String(t.length)],["facts.full",String(t.filter(r=>r.format==="text").length)],["facts.langs",e.join(" · ")],["facts.sections",String(B.length)]];E("#aboutFacts").innerHTML=a.map(([r,i])=>`<div><dt>${l(o(r))}</dt><dd>${l(i)}</dd></div>`).join("")}function xa(){ic(),uc(),cc(mi()),E("#genreList").innerHTML=B.map((t,n)=>rc(t,n)).join(""),E("#arrivalsTrack").innerHTML=mi().map(t=>ot(t)).join(""),E("#heroTags").innerHTML=`<span>${l(o("hero.popular"))}</span>`+ec.map(t=>`<a class="tag" href="${l(it(t))}">${l(Mt(t.sub))}</a>`).join("")}function pi(){let t=null,n=ye(E("#heroSearch"),{async onQuery(e){if(t&&t.abort(),!e){n.setLoading(!1);return}t=new AbortController;let a=t,r=Rt({...rt,q:e}),i=be(r,V(),at,{titleOf:c=>R(c.title),locale:ut()}),s=i.books;if(zn(i.context,i.matched),s.length&&n.showResults(s.slice(0,ka),s.length,e,i),!!Bt(r)){n.setLoading(!0);try{let c=await _t(yn(r,1),r.src,{signal:a.signal});n.showResults(s.concat(c.docs).slice(0,ka),s.length+c.numFound,e,i)}catch(c){if(nt(c))return;s.length?n.showResults(s.slice(0,ka),s.length,e,i):n.showError(st(c))}finally{a===t&&n.setLoading(!1)}}},onSubmit(e){t&&t.abort(),location.hash=it({q:e})}})}var gi="eb-shelf",dc=200,yi=new Set,mc={ol:["source","uid","key","title","authors","year","coverId","subjects","languages","editionCount","pages","access","ia"],ia:["source","uid","id","title","authors","year","subjects","languages","pages","access","ia"],oa:["source","uid","id","title","authors","year","languages","topic","subjects","pdfUrl","landingUrl","license","access"],ws:["source","uid","id","title","part","authors","year","subjects","languages","snippet","access"]};function fc(t){let n=mc[t.source];return n?Object.fromEntries(n.map(e=>[e,t[e]])):null}function Fn(){let t=_.get(gi,[]);return Array.isArray(t)?t.filter(n=>n&&typeof n.uid=="string"):[]}function hi(t){_.set(gi,t.slice(0,dc)),yi.forEach(n=>n(t.length))}var wt={items:()=>Fn(),has:t=>Fn().some(n=>n.uid===t),count:()=>Fn().length,add(t){this.has(t.uid)||hi([{uid:t.uid,book:fc(t),at:Date.now()},...Fn()])},remove(t){hi(Fn().filter(n=>n.uid!==t))},toggle(t){return this.has(t.uid)?(this.remove(t.uid),!1):(this.add(t),!0)},onChange:t=>yi.add(t)};var pc=34,hc=46,gc=1300,bi=.6,yc=1-bi,bc=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;function vc(t,n,e=pc,a=hc){let r=Math.ceil(n/e),i=[];for(let s=0;s<=a;s++){let c=s/a,p=[];for(let T=0;T<r;T++){let M=Math.min(1,Math.max(0,(c-T/r*bi)/yc)),z=(bc(M)*(t+2)).toFixed(1),h=T*e,y=(T+1)*e+1;p.push(`0px ${h}px`,`${z}px ${h}px`,`${z}px ${y}px`,`0px ${y}px`)}i.push({clipPath:`polygon(${p.join(",")})`})}return i}function vi(t){if(!document.startViewTransition||na()){t();return}let n=document.documentElement;n.classList.add("theme-reveal");let e=document.startViewTransition(t),a=null;e.ready.then(()=>{a=n.animate(vc(innerWidth,innerHeight),{duration:gc,easing:"linear",fill:"forwards",pseudoElement:"::view-transition-new(root)"})}).catch(()=>{}),e.finished.finally(()=>{a&&a.cancel(),n.classList.remove("theme-reveal")})}var ki="home",kc=new Set(["home","books","shelf"]);function Tt(t){ki=t;let n=B.some(r=>r.id===t),e=kc.has(t)?t:n?"books":"",a=(r,i)=>{r.classList.toggle("active",i),i?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")};pt("#nav a").forEach(r=>a(r,r.dataset.nav===(n?"books":t))),pt(".tabbar a").forEach(r=>a(r,r.dataset.nav===e)),qa()}function qa(){let t=E("#nav .nav-ind");if(!t)return;let n=E("#nav a.active"),e=!!(n&&n.offsetWidth);t.classList.toggle("on",e),e&&(t.style.setProperty("--x",`${n.offsetLeft}px`),t.style.setProperty("--w",`${n.offsetWidth}px`),t.classList.contains("ready")||requestAnimationFrame(()=>t.classList.add("ready")))}function wa(t=wt.count()){pt("[data-shelf-count]").forEach(n=>{n.hidden=!t,n.textContent=String(t)})}function Nn(){E("#nav").classList.remove("open"),E("#burger").setAttribute("aria-expanded","false")}function za(){let t=(n,e,a,r)=>`<a href="${l(n)}" data-nav="${l(e)}">${L[r]||""}<span>${l(a)}</span></a>`;E("#nav").innerHTML='<span class="nav-ind" aria-hidden="true"></span>'+t("#/books","books",o("nav.catalog"),"grid")+`<a href="#/shelf" data-nav="shelf">${L.bookmark}<span>${l(o("nav.shelf"))}</span><span class="count" data-shelf-count hidden></span></a><a href="#/contacts" data-action="contacts" data-nav="contacts">${L.phone}<span>${l(o("nav.contacts"))}</span></a>`,Tt(ki),wa(),E("#footerGenres").innerHTML=B.map(n=>`<li><a href="#/genre/${l(n.id)}">${l(Z(n))}</a></li>`).join("")+`<li><a href="#/books">${l(o("genres.all"))}</a></li>`}function Sa(t=document){pt("[data-icon]",t).forEach(n=>{let e=L[n.dataset.icon];e&&!n.firstElementChild&&n.insertAdjacentHTML("afterbegin",e)})}function Ma(){pt(".lang button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.lang===ut())))}function xc(){let t=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",t),_.set("eb-theme",t)}function xi({onContacts:t}){document.addEventListener("click",e=>{if(e.target.closest('[data-action="theme"]')){vi(xc);return}if(e.target.closest('[data-action="contacts"]')){e.preventDefault(),Nn(),t(),Tt("contacts");return}let a=e.target.closest("[data-scroll]");if(a){let r=document.getElementById(a.dataset.scroll);r&&r.scrollIntoView({behavior:"smooth"});return}!e.target.closest("#nav")&&!e.target.closest("#burger")&&Nn()}),pt(".lang button").forEach(e=>e.addEventListener("click",()=>de(()=>Va(e.dataset.lang)))),E("#burger").addEventListener("click",()=>{let e=E("#nav").classList.toggle("open");E("#burger").setAttribute("aria-expanded",String(e))}),document.addEventListener("keydown",e=>{e.key==="Escape"&&E("#nav").classList.contains("open")&&(Nn(),E("#burger").focus())});let n=E("#hdr");window.addEventListener("scroll",()=>n.classList.toggle("scrolled",window.scrollY>10),{passive:!0}),window.addEventListener("resize",qa,{passive:!0}),document.fonts&&document.fonts.ready.then(qa),E("#year").textContent=String(new Date().getFullYear())}var qc=12,wc=10;function zc(t){return String(t).replace(/\r/g,"").replace(/^\s*\[\d+\]:.*$/gm,"").replace(/\[([^\]]+)\]\((?:[^)]+)\)/g,"$1").replace(/\[([^\]]+)\]\[\d+\]/g,"$1").replace(/^[-*_]{3,}\s*$/gm,"").replace(/[*_]{2}([^*_]+)[*_]{2}/g,"$1").trim().split(/\n\s*\n/).map(e=>e.trim()).filter(Boolean).slice(0,qc).map(e=>`<p>${l(e).replace(/\n/g,"<br>")}</p>`).join("")}var X=(t,n)=>n==null||n===""?"":`<div><small>${l(t)}</small><b title="${l(n)}">${l(n)}</b></div>`;function Sc(t){let n=(t.languages||[]).slice(0,3).map(Wa).join(", ");return Vt(t)?X(o("md.year"),t.year||o("meta.noYear"))+X(o("md.langs"),n)+X(o("md.pages"),t.pageCount)+X(o("md.type"),o("type."+t.type)):t.source==="local"?X(o("md.year"),t.year)+X(o("md.langs"),n)+X(o("md.chapters"),t.chapters.length)+X(o("md.level"),o("level."+t.level)):t.source==="oa"?X(o("md.year"),t.year||o("meta.noYear"))+X(o("md.langs"),n||"—")+X(o("md.topic"),t.topic)+X(o("md.license"),t.license?t.license.toUpperCase():""):t.source==="ws"?X(o("md.langs"),n):X(o("md.year"),t.year||o("meta.noYear"))+X(o("md.langs"),n||"—")+X(o("md.editions"),t.editionCount)+X(o("md.pages"),t.pages)}function Mc(t,n){return t.source==="local"?`<p>${l(R(t.description))}</p>`:n==="loading"?'<span class="sk sk-line w90"></span><span class="sk sk-line w90 sk-gap"></span><span class="sk sk-line w70 sk-gap"></span>':n&&n.error?`<p>${l(o("md.descErr"))} <button type="button" class="bp-toggle" data-bp="retry">${l(o("err.retry"))}</button></p>`:(n&&n.description?zc(n.description):"")||`<p class="bp-empty">${l(o("md.noDesc"))}</p>`}function $c(t,n){if(t.source==="ws"&&!t.snippet)return"";let e=`<div class="bp-desc" id="bpDesc">${Mc(t,n)}</div><button type="button" class="bp-toggle" data-bp="toggle" hidden></button>`;return Rn(o(t.source==="ws"?"md.excerpt":"md.desc"),e)}var Rn=(t,n)=>`<div class="bp-section"><h3>${l(t)}</h3>${n}</div>`;function Ac(t){let n=On(t.uid);if(!n||!n.pages.length)return"";let e=n.pages.slice(0,6).map(a=>{let r=at.snippet(t.id,a,Hn(),150);return`<li><a href="${l(At(t,ue(t,a)))}"><b>${l(mt(t,a))}</b><span>${r}</span></a></li>`});return Rn(o("md.hits"),`<ul class="bp-hits">${e.join("")}</ul>`)}function Ec(t){if(!Vt(t)||!Tn(t))return"";let n=Array.from({length:t.pageCount},(e,a)=>{let r=a+1;return`<a href="${l(At(t,r))}" aria-label="${l(mt(t,r))}">
        <span class="bp-thumb" style="aspect-ratio:1/${t.ratios[a]}"><img src="${l(Yt(t,r))}" alt="" loading="lazy" decoding="async"></span>
        <small>${r}</small></a>`});return Rn(o("md.pagesTitle"),`<div class="bp-pages">${n.join("")}</div>`)}function Lc(t,n){let e=B.find(a=>a.id===t.genre);return e&&e.subs.includes(n)?it({genre:e.id,sub:n,src:"local"}):it({q:Mt(n),field:"subject"})}function Tc(t){let n=t.subjects.filter(a=>a&&a.length<60).slice(0,wc);if(!n.length)return"";let e=n.map(a=>t.source==="local"?`<a href="${l(Lc(t,a))}">${l(Mt(a))}</a>`:`<a href="${l(it({q:a,field:"subject"}))}">${l(a)}</a>`);return Rn(o("md.subjects"),`<div class="bp-subjects">${e.join("")}</div>`)}function jc(t){if(t.source!=="local"||Vt(t))return"";let n=t.chapters.map((e,a)=>`<li><a href="#/read/local/${encodeURIComponent(t.id)}/${a}"><i>${a+1}</i>${l(R(e.title))}</a></li>`);return Rn(o("md.toc"),`<ol class="bp-toc">${n.join("")}</ol>`)}function Ic(t){return Vt(t)?o("note.localPdf",{n:t.pageCount}):t.source==="ia"?o("note.ia"):t.source==="oa"?o(t.pdfUrl?"note.oaPdf":"note.oa"):o("note."+$t(t))}function Cc(t,n){let e=o(n?"shelf.remove":"shelf.add");return`<button type="button" class="btn btn-outline" data-bp="shelf" aria-pressed="${n}">${L.bookmark}<span>${l(e)}</span></button>`}var qi={ol:t=>le(t.key),ia:t=>(Ht(t.id)||{}).details,oa:t=>Xr(t.id),ws:t=>Xt(t.id)},Pc={ol:"md.source",ia:"md.sourceIa",oa:"md.sourceOa",ws:"md.sourceWs"};function Oc(t){let n=qi[t.source]?qi[t.source](t):null;if(!n)return"";let e=o(Pc[t.source]);return`<p class="bp-source"><a href="${l(n)}" target="_blank" rel="noopener noreferrer">${l(e)}</a></p>`}function Hc(t){let n=B.find(a=>a.id===t.genre),e=n?`<a href="#/genre/${l(n.id)}">${l(Z(n))}</a><span aria-hidden="true">/</span>`:"";return`<nav class="crumbs" aria-label="${l(o("nav.crumbs"))}"><a href="#/books">${l(o("cat.crumb"))}</a><span aria-hidden="true">/</span>${e}<span>${l(et(t))}</span></nav>`}function wi(t,{hint:n="",details:e=null,onShelf:a=!1}={}){let r=fn(t),i=(T,M)=>T.trim().toLowerCase()===M.trim().toLowerCase(),s=t.publisher&&!i(t.publisher,r)?t.publisher:"",c=t.source==="ws"?t.part:s,p=Oc(t);return`<div class="container bp">
      ${Hc(t)}
      <div class="bp-grid">
        <div class="bp-cover">${kt(t,{size:"L",hint:n})}</div>
        <div class="bp-info">
          <p class="bp-authors">${l(r)}</p>
          <h1 class="bp-title" id="bpTitle" tabindex="-1">${l(t.source==="ws"?t.title:et(t))}</h1>
          ${c?`<p class="bp-publisher">${l(c)}</p>`:""}
          <div class="bp-meta">${Sc(t)}</div>
          <p class="bp-note">${l(Ic(t))}</p>
          <div class="bp-actions">${Nr(t)}${Cc(t,a)}</div>
          ${Ac(t)}
          ${$c(t,e)}
          ${Ec(t)}
          ${jc(t)}
          ${Tc(t)}
          ${p}
        </div>
      </div>
      <section class="bp-similar" id="bpSimilar" aria-labelledby="bpSimilarTitle" hidden></section>
    </div>`}var Fc=260,$a=10,C={root:null,book:null,details:null,controller:null};function Bn({focus:t=!1}={}){let n=C.book;C.root.innerHTML=wi(n,{details:C.details,onShelf:wt.has(n.uid)});let e=E("#bpDesc",C.root),a=E('[data-bp="toggle"]',C.root);e&&a&&e.scrollHeight>Fc&&(e.classList.add("clamped"),a.hidden=!1,a.textContent=o("md.more")),jn(E(".bp-cover .volume-box",C.root)),t&&E("#bpTitle",C.root).focus({preventScroll:!0}),Bc()}var Si=()=>C.book?C.book.uid:null;async function Nc(t,n){if(t.source==="ol")return cr(t.key,{signal:n});if(t.source==="ws")return{description:t.snippet||""};if(t.source==="oa"){if(typeof t.description=="string")return{description:t.description};let a=await ha(t.id,{signal:n});return{description:a?a.description:""}}let e=await Ze(t.id,{signal:n});return{description:e?e.description:""}}async function Mi(){let t=C.book;if(t.source!=="local"){C.details="loading",Bn();try{C.details=await Nc(t,C.controller.signal)}catch(n){if(nt(n))return;C.details={error:n}}C.book===t&&Bn()}}async function Rc(t,n){if(t.source==="oa")return[];if(t.source==="local")return V().filter(r=>r.genre===t.genre&&r.id!==t.id).slice(0,$a);if(!t.subjects.length)return[];let e={subject:t.subjects[0],limit:$a+1};return(await _t(e,t.source,{signal:n})).docs.filter(r=>r.uid!==t.uid).slice(0,$a)}var zi=null,Aa=[];async function Bc(){let t=E("#bpSimilar",C.root),n=C.book,e=a=>{t.hidden=!a.length,t.innerHTML=`<h2 id="bpSimilarTitle">${l(o("book.similar"))}</h2>
      <div class="hs hs-grid">${gn("prev")}<div class="hs-track">${a.map(r=>ot(r)).join("")}</div>${gn("next")}</div>`,Nt(E(".hs",t))};if(zi===n.uid){e(Aa);return}n.source!=="local"&&e([]);try{Aa=await Rc(n,C.controller.signal),zi=n.uid,C.book===n&&e(Aa)}catch{}}var $i=(t,n)=>t==="ol"?`ol:/works/${n}`:`${t}:${n}`,_c={ol:{valid:()=>!0,load:(t,n)=>dr("/works/"+t,{signal:n})},ia:{valid:tt,load:(t,n)=>Ze(t,{signal:n})},oa:{valid:vn,load:(t,n)=>ha(t,{signal:n})},ws:{valid:qt,load:(t,n)=>Pr(t,{signal:n})}};async function Dc(t,n){if(t==="local")return ee(n);let e=_c[t];if(!e||!e.valid(n))return null;let a=$i(t,n),r=ge(a)||(wt.items().find(i=>i.uid===a)||{}).book;if(r)return r;try{return await e.load(n,C.controller.signal)}catch(i){if(i&&i.code==="notFound")return null;throw i}}async function Ai(t,n){C.controller&&C.controller.abort(),C.controller=new AbortController;let e=C.controller.signal,a=$i(t,n);(!C.book||C.book.uid!==a)&&(C.root.innerHTML=`<div class="container bp"><div class="books">${Dt(1)}</div></div>`);let r;try{r=await Dc(t,n)}catch(i){return nt(i)||(C.root.innerHTML=`<div class="container bp">${Et({icon:"alert",title:o("err.title"),text:st(i)})}</div>`),!0}return e.aborted?!0:r?(C.book=r,C.details=null,Bn({focus:!0}),Mi(),!0):!1}function Ei(){C.controller&&C.controller.abort()}function Uc(t){let n=t.target.closest("[data-bp]");if(!(!n||!C.book)){if(n.dataset.bp==="shelf")wt.toggle(C.book),Bn(),E('[data-bp="shelf"]',C.root).focus();else if(n.dataset.bp==="retry")Mi();else if(n.dataset.bp==="toggle"){let e=E("#bpDesc",C.root).classList.toggle("clamped");n.textContent=o(e?"md.more":"md.less")}}}function Li(){C.root=E("#view-book"),C.root.addEventListener("click",Uc),dt(()=>{C.book&&!C.root.hidden&&Bn()})}var Te=null;function Kc(){let t=new Map(V().map(n=>[n.uid,n]));return wt.items().map(n=>t.get(n.uid)||n.book).filter(Boolean)}function Gc(){return`<div class="state">
      <p>${l(o("shelf.emptyText"))}</p>
      <div class="state-actions"><a class="btn btn-red" href="#/books">${l(o("shelf.toCatalog"))}</a></div>
    </div>`}function Ti(){let t=Kc();Te.innerHTML=`<div class="container shelf-page">
      <h1 tabindex="-1" id="shelfTitle">${l(o("shelf.title"))}</h1>
      ${t.length?`<p class="shelf-lead">${l(o("shelf.lead"))}</p>`:""}
      ${t.length?`<div class="books">${t.map(n=>ot(n)).join("")}</div>`:Gc()}
    </div>`}function ji(){Ti(),E("#shelfTitle",Te).focus({preventScroll:!0})}function Ii(){Te=E("#view-shelf"),dt(()=>{Te.hidden||Ti()})}var _n=[.5,.65,.8,1,1.25,1.5,2],je=3,Qt={min:15,max:26,fallback:19},u={},m={mode:null,book:null,chapter:0,page:1,iaId:null,wsId:null,returnHash:"#/books",fromApp:!1,lastFocus:null,renderedPdf:null,pageObserver:null,scrollingTo:!1,scrollTimer:null,view:_.get("eb-pdf-view",null),zoom:_.get("eb-pdf-zoom",je),fit:_.get("eb-pdf-fit",!0),fontSize:_.get("eb-fs",Qt.fallback)};(!Number.isInteger(m.zoom)||m.zoom<0||m.zoom>=_n.length)&&(m.zoom=je);typeof m.fit!="boolean"&&(m.fit=!0);(!Number.isInteger(m.fontSize)||m.fontSize<Qt.min||m.fontSize>Qt.max)&&(m.fontSize=Qt.fallback);var Jt=(t,n)=>`#/read/local/${encodeURIComponent(t.id)}/${n}`;function Dn(t){m.fontSize=Math.min(Qt.max,Math.max(Qt.min,t)),_.set("eb-fs",m.fontSize),u.rdContent.style.setProperty("--rfs",m.fontSize+"px")}function Wc(t){let n=ut(),e=t.content[n]&&t.content[n].length?t.content[n]:t.content.ru,a=!0;return e.map(r=>{if(r&&typeof r=="object"&&typeof r.code=="string")return`<pre><code>${l(r.code)}</code></pre>`;let i=a?' class="first"':"";return a=!1,`<p${i}>${l(r)}</p>`}).join("")}function Vc(t,n){let e=(G.get(t.id)||{max:-1}).max,a=t.chapters.map((r,i)=>{let s=i<=e&&i!==n,c=[i===n?"active":"",s?"done":""].join(" ").trim(),p=i===n?' aria-current="page"':"";return`<a href="${Jt(t,i)}" class="${c}"${p}><i>${s?"✓":i+1}</i><span>${l(R(r.title))}</span></a>`});return`<h2 class="rd-side-h">${l(o("rd.toc"))}</h2>`+a.join("")}function Yc(t,n){let e=t.chapters.length,a=n>0?`<a class="btn btn-outline" href="${Jt(t,n-1)}">${L.arrowL}<span>${l(o("rd.prev"))}</span></a>`:"<span></span>";if(n<e-1){let r=l(R(t.chapters[n+1].title));a+=`<a class="btn btn-red" href="${Jt(t,n+1)}"><span>${l(o("rd.next"))}: ${r}</span>${L.arrow}</a>`}else a+=`<div class="rd-end"><b>${l(o("rd.end"))}</b><button type="button" class="btn btn-red btn-sm" data-rd="back">${l(o("rd.back"))}</button></div>`;return a}function Ci(){let t=m.book,n=m.chapter,e=t.chapters[n],a=Ft(t);u.rdPdf.hidden=!a,a&&(u.rdPdf.href=a,u.rdPdf.setAttribute("download",""),u.rdPdf.removeAttribute("target")),u.rdProg.style.width=(n+1)/t.chapters.length*100+"%",u.rdKicker.textContent=o("rd.chapter",{i:n+1,n:t.chapters.length}),u.rdChTitle.textContent=R(e.title),u.rdContent.innerHTML=Wc(e),u.rdToc.innerHTML=Vc(t,n),u.rdNav.innerHTML=Yc(t,n)}var Ea="#ffffff",Ie=(t,n)=>t.x*n.x+t.y*n.y,Un=(t,n)=>({x:t.x-n.x,y:t.y-n.y}),Pi=(t,n,e)=>t+(n-t)*e;function Oi(t,n,e,a){let r=[];return t.forEach((i,s)=>{let c=t[(s+1)%t.length],p=Ie(Un(i,n),e)*a,T=Ie(Un(c,n),e)*a;if(p>=0&&r.push(i),p*T<0){let M=p/(p-T);r.push({x:Pi(i.x,c.x,M),y:Pi(i.y,c.y,M)})}}),r}function Xc(t,n,e,a){let r={x:0,y:n.y},i={x:0,y:a-n.y},s=(c,p,T)=>{let M=Un(c,p),z=Math.hypot(M.x,M.y);return z>T?{x:p.x+M.x/z*T,y:p.y+M.y/z*T}:c};return s(s(t,r,e),i,Math.hypot(e,a))}function Hi(t){let n=document.createElement("canvas");n.className="flip-canvas",n.setAttribute("aria-hidden","true"),t.append(n);let e=n.getContext("2d");function a(){let z=Math.min(devicePixelRatio||1,2),h=Math.round(innerWidth*z),y=Math.round(innerHeight*z);return(n.width!==h||n.height!==y)&&(n.width=h,n.height=y,n.style.width=`${innerWidth}px`,n.style.height=`${innerHeight}px`),z}function r(z){e.beginPath(),z.forEach((h,y)=>y?e.lineTo(h.x,h.y):e.moveTo(h.x,h.y)),e.closePath()}function i(z,h,y){let{w:$,h:P}=z.box,I=y==="right"?0:-$,f=h&&z.image(h);if(e.fillStyle=h===null?z.blank:Ea,e.fillRect(I,0,$,P),!h)return;if(f){let v=Math.min($/f.naturalWidth,P/f.naturalHeight),x=f.naturalWidth*v,g=f.naturalHeight*v;e.drawImage(f,I+(y==="right"?0:$-x),(P-g)/2,x,g)}let d=e.createLinearGradient(0,0,y==="right"?$*.09:-$*.09,0);d.addColorStop(0,"rgb(0 0 0 / 22%)"),d.addColorStop(.17,"rgb(0 0 0 / 8%)"),d.addColorStop(1,"rgb(0 0 0 / 0%)"),e.fillStyle=d,e.fillRect(I,0,$,P)}function s(z,h,y){let{session:$,box:P}=z;e.save(),r(h),e.clip(),$.reversed||i(z,$.under,$.frontSlot);let I=y(0),f=y(P.w*.28),d=e.createLinearGradient(I.x,I.y,f.x,f.y);d.addColorStop(0,"rgb(0 0 0 / 24%)"),d.addColorStop(1,"rgb(0 0 0 / 0%)"),e.fillStyle=d,e.fillRect($.dir>0?0:-P.w,0,P.w,P.h),e.restore()}function c(z,h,y,$,P,I,f){let{session:d,box:v}=z,{dir:x}=d;e.globalAlpha=I,e.save(),e.shadowColor="rgb(0 0 0 / 28%)",e.shadowBlur=d.peek?14:26,e.shadowOffsetX=d.peek?-3*x*f:0,e.shadowOffsetY=d.peek?-3*f:0,e.fillStyle=Ea,r(h),e.fill(),e.restore(),e.save(),r(h),e.clip();let g=2*Ie(y,$);e.transform(2*$.x*$.x-1,2*$.x*$.y*x,-2*$.x*$.y*x,1-2*$.y*$.y,x*g*$.x,g*$.y),i(z,d.back,d.backSlot),d.peek&&(e.globalAlpha=I*.82,e.fillStyle=Ea,e.fillRect(d.backSlot==="right"?0:-v.w,0,v.w,v.h)),e.restore(),e.save(),r(h),e.clip();let w=P(0),A=P(-v.w*.55),O=e.createLinearGradient(w.x,w.y,A.x,A.y);O.addColorStop(0,"rgb(0 0 0 / 20%)"),O.addColorStop(.07,"rgb(0 0 0 / 6%)"),O.addColorStop(.24,"rgb(255 255 255 / 16%)"),O.addColorStop(.5,"rgb(255 255 255 / 0%)"),O.addColorStop(1,"rgb(0 0 0 / 6%)"),e.fillStyle=O,e.fillRect(-3*v.w,-2*v.h,6*v.w,5*v.h),e.restore(),e.globalAlpha=1}function p(z,h){let{session:y,box:$,wide:P}=z,{spine:I,top:f,w:d,h:v}=$;e.translate(I,f);let x=J=>({x:y.dir*J.x,y:J.y}),g={x:d,y:y.corner*v},w=P?Xc(y.point,g,d,v):{...y.point},A=Un(g,w),O=Math.hypot(A.x,A.y);if(O<.5){y.reversed&&i(z,y.front,y.frontSlot);return}let F={x:A.x/O,y:A.y/O},D={x:(g.x+w.x)/2,y:(g.y+w.y)/2},W=[{x:0,y:0},{x:d,y:0},{x:d,y:v},{x:0,y:v}],Q=Oi(W,D,F,-1),jt=Oi(W,D,F,1),It=J=>{let $n=2*Ie(Un(J,D),F);return{x:J.x-$n*F.x,y:J.y-$n*F.y}},St=jt.map(It),nn=x(F),en=x(D),an=J=>({x:en.x+nn.x*J,y:en.y+nn.y*J});if(jt.length>2&&s(z,jt.map(x),an),y.reversed&&Q.length>2&&(e.save(),r(Q.map(x)),e.clip(),i(z,y.front,y.frontSlot),e.restore()),St.length>2){let J=P?1:Math.min(1,Math.max(0,(w.x+d)/(d*.3)));c(z,St.map(x),D,F,an,J,h)}}function T(){e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,n.width,n.height)}function M(z){let h=a();e.setTransform(h,0,0,h,0,0),e.clearRect(0,0,innerWidth,innerHeight),e.save();let{area:y}=z;e.beginPath(),e.rect(y.left,y.top,y.width,y.height),e.clip(),p(z,h),e.restore()}return{draw:M,clear:T,show:z=>n.classList.toggle("on",z),remove:()=>n.remove()}}function Fi(t){let n=new Map;function e(r){if(!r)return Promise.resolve(null);if(!n.has(r)){let i=new Promise((s,c)=>{let p=new Image;p.onload=()=>{i.ready=p,s(p)},p.onerror=()=>{n.delete(r),c(new Error("page"))},p.src=t(r)});n.set(r,i)}return n.get(r)}let a=r=>r.flatMap(i=>[i.left,i.right]).filter(Boolean);return{ready:r=>n.get(r)?.ready,load:(...r)=>Promise.all(a(r).map(e)),has:(...r)=>a(r).every(i=>n.get(i)?.ready)}}var Qc=()=>matchMedia("(hover: hover)").matches,Kn=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function Ni(t,n){let e=(h,y)=>t.addEventListener(h,y,{signal:n.signal}),a=null,r=h=>{let{spine:y,w:$}=n.measure();return n.isWide()?h.clientX>=y?1:-1:h.clientX>=y+$*.5?1:-1},i=(h,y)=>{let{spine:$,top:P}=n.measure();return{x:y*(h.clientX-$),y:h.clientY-P}},s=h=>{let{top:y,h:$}=n.measure();return h.clientY-y<$/2?0:1},c=()=>Math.min(180,Math.max(90,n.measure().w*.2)),p=(h,y)=>{let{w:$,h:P}=n.measure(),I=c(),f=i(h,y.dir),d=Math.min($-$*.1,Math.max($-I,f.x)),v=Math.min(I*.8,Math.max($*.08,y.corner?P-f.y:f.y));return{x:d,y:y.corner?P-v:v}};e("pointerdown",h=>{if(h.button||!h.isPrimary)return;a={x:h.clientX,y:h.clientY,side:r(h),dragging:!1,moved:!1,id:h.pointerId},n.canTurn(a.side)&&n.prefetch(a.side);let y=n.session();y?.peek&&(y.peek=!1,y.hovered=!1,a.dragging=!0,t.setPointerCapture(h.pointerId))});function T(h){let y=h.clientX-a.x,$=h.clientY-a.y;if(Math.hypot(y,$)>=8&&(a.moved=!0),!a.dragging){if(!a.moved||Kn())return;if(h.pointerType==="touch"&&Math.abs($)>Math.abs(y)){a=null;return}if(n.session()?.auto||!n.session()&&!n.begin(s(h),a.side,!1))return;a.dragging=!0,t.setPointerCapture(h.pointerId)}let P=n.session();if(P&&!P.auto){let{h:I}=n.measure(),f=i(h,P.dir);P.aim={x:f.x,y:Math.min(I+16,Math.max(-16,f.y))}}}function M(h){let y=n.session();if(h.pointerType!=="mouse"||!Qc()||Kn()||y?.auto)return;let $=n.isWide(),{spine:P,top:I,w:f,h:d}=n.measure(),v=$?P-f:P,x=c(),g=h.clientX>P+f-x?1:h.clientX<v+x?-1:0,w=h.clientY-I,A=g&&(w<x||w>d-x);if(y?.peek){let O=A&&y.dir===($?g:1);y.hovered=!!O,y.aim=O?p(h,y):{...y.home}}else A&&!y&&(g>0||$)&&(n.begin(s(h),g,!0)?n.session().aim=p(h,n.session()):n.canTurn(g)&&n.prefetch(g))}e("pointermove",h=>{a&&h.pointerId===a.id?T(h):M(h)}),e("pointerleave",()=>{let h=n.session();h?.peek&&(h.hovered=!1,h.aim={...h.home})});let z=h=>{if(!a||h.pointerId!==a.id)return;let{dragging:y,moved:$,side:P,x:I}=a;a=null;let f=h.type==="pointerup",d=n.session();if(!$){d?.peek||y&&d&&!d.auto?n.play(f):f&&n.turn(P);return}if(Kn()){f&&Math.abs(h.clientX-I)>=8&&n.turn(h.clientX<I?1:-1);return}if(!y||!d||d.auto)return;let{w:v}=n.measure(),x=d.reversed?d.point.x>v*.1:d.point.x<(n.isWide()?0:v*.45);n.play(f&&x)};e("pointerup",z),e("pointercancel",z)}var Ri="(min-width: 861px), (min-width: 560px) and (orientation: landscape)",Bi=(t,n)=>!!t&&n>1;function La(t,n){let e=Math.max(1,n|0),a=Math.round(Number(t));return Number.isFinite(a)?Math.min(Math.max(1,a),e):1}var Ta=(t,n)=>n?Math.floor(t/2):t-1,ja=(t,n)=>Ta(Math.max(1,t),n);function _i(t,n,e){if(!e)return{left:null,right:t+1};let a=t===0?null:t*2,r=t*2+1<=n?t*2+1:null;return{left:a,right:r}}var Di=t=>[t.left,t.right].filter(Boolean),Zt=t=>t.left||t.right,Ui=t=>Di(t).join("–"),Ia=(t,n)=>Di(t).includes(n);function Ki(t,n=Math.SQRT2){let e=(t||[]).filter(r=>Number.isFinite(r)&&r>0).sort((r,i)=>r-i);if(!e.length)return n;let a=Math.floor(e.length/2);return e.length%2?e[a]:(e[a-1]+e[a])/2}var Gi=t=>Math.round(Math.min(14,Math.max(4,Math.sqrt(Math.max(1,t))*1.6)));function Wi(t,n,e,a){let r=e&&!a?-1:1,i={dir:r,frontSlot:r>0?"right":"left",backSlot:r>0?"left":"right"};if(!e){let s=a?t.right:n.right,c=a?n.right:t.right;return{...i,reversed:!a,front:s,back:void 0,under:c}}return a?{...i,reversed:!1,front:t.right,back:n.left,under:n.right}:{...i,reversed:!1,front:t.left,back:n.right,under:n.left}}function Vi(t,n,e){let a=ja(n,e);return a?t/a:0}var Yi=(t,n,e)=>t+(n-t)*e,Jc=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;function Xi({root:t,layer:n,total:e,url:a,label:r,start:i,onChange:s,onPreview:c,signal:p}){t.innerHTML=`
    <div class="flip-stack flip-stack-left"></div>
    <div class="flip-page flip-left"><img alt="" draggable="false"></div>
    <div class="flip-page flip-right"><img alt="" draggable="false"></div>
    <div class="flip-stack flip-stack-right"></div>`;let T=Hi(n),M={left:t.querySelector(".flip-left"),right:t.querySelector(".flip-right")},z=Fi(a),h=matchMedia(Ri),y=()=>Bi(h.matches,e),$=q=>Ta(q,y()),P=()=>ja(e,y()),I=q=>_i(q,e,y());t.style.setProperty("--edge",`${Gi(e)}px`);let f=0,d=null,v=0,x=0,g=null,w=0,A=q=>q.catch(()=>{}),O=q=>q>=0&&q<=P(),F=q=>O(q)?z.load(I(q)):Promise.resolve([]),D=q=>z.has(I(q),I(f)),W=q=>z.load(I(q),I(f));function Q(q,S){let N=M[q],K=N.firstElementChild;N.dataset.page!==String(S)&&(N.dataset.page=S,N.classList.toggle("blank",!S),S?(K.src=a(S),K.alt=r(S)):(K.removeAttribute("src"),K.alt=""))}function jt(q){let S=Vi(q,e,y());t.style.setProperty("--stack-left",S.toFixed(3)),t.style.setProperty("--stack-right",(1-S).toFixed(3))}function It(q){q===g&&(g=null);let{left:S,right:N}=I(q);Q("left",S),Q("right",N),jt(q),A(F(q+1)),A(F(q-1))}function St(){let q=M.right.getBoundingClientRect(),S=Math.round(q.left),N=Math.round(q.top);return{spine:S,top:N,w:Math.round(q.right)-S,h:Math.round(q.bottom)-N}}let nn=()=>T.draw({session:d,box:St(),area:n.getBoundingClientRect(),wide:y(),image:z.ready,blank:getComputedStyle(t.parentElement).backgroundColor});function en(){d=null,cancelAnimationFrame(v),v=0,T.clear(),T.show(!1)}function an(q){let S=q?d.target:f;d=null,cancelAnimationFrame(v),v=0;let N=S!==f;f=S,It(f),x+=1;let K=x,rn=Object.values(M).map(ft=>ft.firstElementChild).filter(ft=>ft.getAttribute("src")).map(ft=>ft.decode().catch(()=>{})),Ut=new Promise(ft=>setTimeout(ft,160));Promise.race([Promise.all(rn),Ut]).then(()=>{K===x&&!d&&en()}),N&&s(Zt(I(f)),I(f))}function J(q){if(!d)return;let S=d;if(S.auto){let N=Math.min(1,(q-S.auto.start)/S.auto.duration),K=Jc(N);if(S.point={x:Yi(S.auto.from.x,S.auto.to.x,K),y:Yi(S.auto.from.y,S.auto.to.y,K)+Math.sin(Math.PI*K)*S.auto.lift},nn(),N>=1){an(S.auto.complete);return}}else{let N=1-Math.exp(-(q-(S.last??q-16))/(S.peek?130:60));if(S.last=q,S.point.x+=(S.aim.x-S.point.x)*N,S.point.y+=(S.aim.y-S.point.y)*N,nn(),S.peek&&!S.hovered&&Math.hypot(S.point.x-S.aim.x,S.point.y-S.aim.y)<.6){an(!1);return}}v=requestAnimationFrame(J)}function $n(q,S){let N=Wi(I(f),I(q),y(),q>f),{h:K,w:rn}=St(),{reversed:Ut}=N,ft={x:rn,y:S*K},Ne={x:-rn,y:S*K};return d={...N,corner:S,target:q,home:ft,away:Ne,point:Ut?{...Ne}:{...ft},aim:Ut?{...Ne}:{...ft}},x+=1,T.show(!0),nn(),d}function _a(q){let S=d;jt(q?S.target:f),q&&c(I(S.target));let K=(S.reversed?!q:q)?S.away:S.home,{h:rn}=St(),Ut=Math.hypot(K.x-S.point.x,K.y-S.point.y)/Math.max(1,2*S.home.x);S.peek=!1,S.auto={start:performance.now(),from:{...S.point},to:K,complete:q,duration:Math.max(240,(620+S.home.x*.25)*Math.min(1,Ut+.15)),lift:(S.corner?-1:1)*rn*.04*Math.min(1,Ut*2)},cancelAnimationFrame(v),v=requestAnimationFrame(J)}function wo(q){f=q,It(q),s(Zt(I(q)),I(q))}async function Zn(q){if(!O(q)||(g=q,d&&an(d.auto?d.auto.complete:!1),q===f))return;w+=1;let S=w;t.classList.add("busy");let N=!0;try{await W(q)}catch{N=!1}finally{S===w&&t.classList.remove("busy")}S!==w||p.aborted||(!N||Kn()||Math.abs(q-f)>1?wo(q):($n(q,1),_a(!0)))}function zo(q,S,N){let K=f+S;return!O(K)||!D(K)?!1:($n(K,q),d.peek=N,d.hovered=N,cancelAnimationFrame(v),v=requestAnimationFrame(J),!0)}Ni(t,{signal:p,measure:St,isWide:y,session:()=>d,canTurn:q=>O(f+q),prefetch:q=>A(W(f+q)),begin:zo,play:_a,turn:q=>Zn(f+q)});function So(){let q=Zt(I(f));d&&en(),f=$(q),t.classList.toggle("flip-single",!y()),It(f),s(Zt(I(f)),I(f))}return h.addEventListener("change",So,{signal:p}),p.addEventListener("abort",()=>{w+=1,en(),T.remove(),t.innerHTML=""}),t.classList.toggle("flip-single",!y()),f=$(La(i,e)),It(f),A(F(f)),{go:q=>Zn($(La(q,e))),next:()=>Zn((g??f)+1),previous:()=>Zn((g??f)-1),atStart:()=>f===0,atEnd:()=>f===P(),pages:()=>I(f)}}var zt=null,Mn=null,Gn=null;function Zc(t,n){let e=t.fragment&&Ia(n,t.pageCount);u.rdFlipEnd.classList.toggle("on",e),u.rdFlipEnd.textContent=e?o("rd.flipEnd"):""}function Qi(t,n,e){if(Mn&&Mn.bookId===t.id)return;Ce();let a=new AbortController;Mn={bookId:t.id,abort:a},u.rdFlipBook.style.setProperty("--ratio",String(Ki(t.ratios))),u.rdFlipBook.setAttribute("aria-label",R(t.title)),zt=Xi({root:u.rdFlipBook,layer:u.rdPdfView,total:t.pageCount,start:n,url:r=>Yt(t,r),label:r=>`${R(t.title)} — ${o("rd.page",{i:r,n:t.pageCount})}`,signal:a.signal,onPreview(r){Gn=r,e(null)},onChange(r,i){Gn=i,e(r)}}),Gn=zt.pages()}function Ce(){Mn&&(Mn.abort.abort(),Mn=null,zt=null,Gn=null,u.rdFlipEnd.classList.remove("on"))}var Ca=()=>!!zt;function Ji(t){zt&&zt.go(t)}function Zi(t){zt&&(t>0?zt.next():zt.previous())}function to(t){let n=Gn||zt.pages();return Zc(t,n),{info:o("rd.page",{i:Ui(n),n:t.pageCount}),atStart:Zt(n)===1,atEnd:Ia(n,t.pageCount)}}var no="(min-width: 700px)",tu=["pages","book","pdf"];function eo({saved:t,hasImages:n,hasPdf:e,wide:a}){if(!n)return"pdf";let r=tu.includes(t)?t:a?"book":"pages";return r==="pdf"&&!e?"pages":r}var nu=820,eu=16;function au(t,n,e){let a=n>2?'loading="lazy"':"";return`<figure class="pg" id="pg-${n}" data-page="${n}" style="--r:${t.ratios[n-1]}">
        <div class="pg-sheet"><img src="${l(Yt(t,n))}" alt="${l(R(t.title))} — ${l(mt(t,n))}" ${a} decoding="async"></div>
        <figcaption>${n} / ${e}</figcaption></figure>`}function ru(t,n){return`<button type="button" class="thumb" data-thumb="${n}" aria-label="${l(mt(t,n))}">
        <span style="aspect-ratio:1/${t.ratios[n-1]}"><img src="${l(Yt(t,n))}" alt="" loading="lazy" decoding="async"></span><small>${n}</small></button>`}function iu(){let t=new Map;m.pageObserver=new IntersectionObserver(n=>{n.forEach(r=>t.set(Number(r.target.dataset.page),r.intersectionRatio));let e=m.page,a=-1;t.forEach((r,i)=>{r>a&&(a=r,e=i)}),a>0&&e!==m.page&&!m.scrollingTo&&Pa(e)},{root:u.rdPages,threshold:[0,.25,.5,.75,1]}),u.rdPagesInner.querySelectorAll(".pg").forEach(n=>m.pageObserver.observe(n))}function ou(t){m.pageObserver&&m.pageObserver.disconnect();let n=Array.from({length:t.pageCount},(e,a)=>a+1);u.rdPagesInner.innerHTML=n.map(e=>au(t,e,t.pageCount)).join(""),u.rdThumbs.innerHTML=`<h2 class="rd-side-h">${l(o("rd.thumbs"))}</h2>`+n.map(e=>ru(t,e)).join(""),iu()}function Pa(t){m.page=t,Oa(),G.save(m.book.id,t,m.book.pageCount),history.replaceState(null,"",`#/read/local/${encodeURIComponent(m.book.id)}/${t}`)}function Wn(t=m.book){return eo({saved:m.view,hasImages:Tn(t),hasPdf:!!Ft(t),wide:matchMedia(no).matches})}function Pe(t){Ca()?Zi(t):Oe(m.page+t)}var su=t=>t===null?Oa():Pa(t);function Oa(){let t=m.book;if(!t||m.mode!=="pdf")return;let n=Ca()?to(t):null;u.pgInfo.textContent=n?n.info:o("rd.page",{i:m.page,n:t.pageCount}),u.pgPrev.disabled=n?n.atStart:m.page<=1,u.pgNext.disabled=n?n.atEnd:m.page>=t.pageCount,u.rdProg.style.width=m.page/t.pageCount*100+"%",u.rdThumbs.querySelectorAll(".thumb").forEach(a=>{let r=Number(a.dataset.thumb)===m.page;a.classList.toggle("active",r),r?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")});let e=u.rdThumbs.querySelector(".thumb.active");if(e&&!u.rdThumbs.hidden){let a=e.offsetTop-u.rdThumbs.clientHeight/2+e.offsetHeight/2;u.rdThumbs.scrollTo({top:a,behavior:"smooth"})}}function Vn(t,n=!0){let e=document.getElementById("pg-"+t);e&&(m.scrollingTo=!0,u.rdPages.scrollTo({top:e.offsetTop-eu,behavior:n?"smooth":"auto"}),clearTimeout(m.scrollTimer),m.scrollTimer=setTimeout(()=>{m.scrollingTo=!1},n?700:60))}function Oe(t){let n=m.book;if(!n||m.mode!=="pdf")return;let e=Math.min(Math.max(1,t),n.pageCount),a=Wn(n);if(a==="book"){Ji(e);return}Pa(e),a==="pdf"?ro(!0):Vn(e)}function Ha(t=!0){u.rdPagesInner.classList.toggle("fit",m.fit),u.rdPagesInner.style.setProperty("--pg-max",Math.round(_n[m.zoom]*nu)+"px"),u.zoomFit.setAttribute("aria-pressed",String(m.fit)),u.zoomOut.disabled=!m.fit&&m.zoom<=0,u.zoomIn.disabled=!m.fit&&m.zoom>=_n.length-1,t&&requestAnimationFrame(()=>Vn(m.page,!1))}function lu(t){m.fit=!1,m.zoom=Math.min(_n.length-1,Math.max(0,t)),_.set("eb-pdf-zoom",m.zoom),_.set("eb-pdf-fit",!1),Ha()}var Yn=t=>lu(m.fit?je+t:m.zoom+t);function ao(t){m.fit=t,_.set("eb-pdf-fit",t),Ha()}function He(t){m.view=t,_.set("eb-pdf-view",t),Fa(),t==="pages"&&requestAnimationFrame(()=>Vn(m.page,!1))}function ro(t=!1){let n=Ft(m.book);if(!n)return;let e=u.rdNative.querySelector("iframe");e&&!t&&e.dataset.book===m.book.id||(e&&e.remove(),e=document.createElement("iframe"),e.dataset.book=m.book.id,e.title=R(m.book.title),e.src=`${n}#page=${m.page}&view=FitH`,u.rdNative.appendChild(e))}function io(){let t=u.rdNative.querySelector("iframe");t&&t.remove()}function cu(t){u.rdPdf.hidden=!t,u.rdExternal.hidden=!t,t&&(u.rdPdf.href=t,u.rdPdf.setAttribute("download",""),u.rdPdf.removeAttribute("target"),u.rdExternal.href=t,u.rdExternal.setAttribute("aria-label",o("act.openPdf")),u.rdExternal.title=o("act.openPdf"))}function Fa(){let t=m.book,n=Ft(t);cu(n),u.viewSwitch.hidden=!Tn(t),u.viewPdf.hidden=!n;let e=Wn(t),a={pages:u.viewPages,book:u.viewBook,pdf:u.viewPdf},r={pages:"rd.viewPages",book:"rd.viewBook",pdf:"rd.viewPdf"};Object.entries(a).forEach(([s,c])=>{c.setAttribute("aria-pressed",String(e===s)),c.lastElementChild.textContent=o(r[s])}),m.renderedPdf!==t.id&&(m.renderedPdf=t.id,ou(t)),u.rdPages.hidden=e!=="pages",u.rdThumbs.hidden=e!=="pages",u.rdFloat.hidden=e==="pdf",[u.zoomOut,u.zoomIn,u.zoomFit,u.zoomSep].forEach(s=>{s.hidden=e!=="pages"}),u.rdFlip.hidden=e!=="book",e==="book"?Qi(t,m.page,su):Ce(),u.rdNative.hidden=e!=="pdf",e==="pdf"?ro():io();let i=t.fragment?o("rd.fragmentNote",{n:t.pageCount}):"";u.rdFootText.textContent=e==="pdf"?o("rd.pdfHint"):i,u.rdFoot.hidden=!u.rdFootText.textContent,Ha(!1),Oa()}function oo(){m.pageObserver&&m.pageObserver.disconnect(),Ce(),io(),m.renderedPdf=null,u.rdPagesInner.innerHTML="",u.rdThumbs.innerHTML=""}var uu="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms";function du(t){return t?et(t)+(t.authors&&t.authors.length?" — "+t.authors[0]:""):o("rd.iaFallback")}function so(){let t=Ht(m.iaId);u.rdSec.textContent="Internet Archive · "+o("badge.full"),u.rdBook.textContent=du(m.book),u.rdPdf.hidden=!1,u.rdPdf.href=t.pdf,u.rdPdf.removeAttribute("download"),u.rdPdf.setAttribute("target","_blank"),u.rdExternal.href=t.details,u.rdExternal.setAttribute("aria-label",o("act.archive")),u.rdExternal.title=o("act.archive"),u.rdFootText.textContent=o("rd.iaNote"),u.rdFoot.hidden=!1;let n=u.rdFrame.querySelector("iframe");if(n&&n.dataset.ia===m.iaId)return;n&&n.remove(),u.rdFrame.classList.remove("loaded");let e=document.createElement("iframe");e.dataset.ia=m.iaId,e.src=t.embed,e.title=u.rdBook.textContent,e.allow="fullscreen",e.setAttribute("allowfullscreen",""),e.referrerPolicy="no-referrer-when-downgrade",e.setAttribute("sandbox",uu),e.addEventListener("load",()=>u.rdFrame.classList.add("loaded")),u.rdFrame.appendChild(e)}function Na(){let t=u.rdFrame.querySelector("iframe");t&&t.remove()}var U={id:null,text:null,error:null,controller:null},mu=()=>'<span class="sk sk-line w90"></span><span class="sk sk-line w90 sk-gap"></span>'.repeat(4)+`<p class="sr-only" role="status">${l(o("rd.wsLoading"))}</p>`;function fu(t){return`${t?`<a class="btn btn-outline" href="${l(t)}" target="_blank" rel="noopener noreferrer">${L.external}<span>${l(o("act.wikisource"))}</span></a>`:"<span></span>"}<div class="rd-end"><button type="button" class="btn btn-red btn-sm" data-rd="back">${l(o("rd.back"))}</button></div>
    <p class="rd-license">${l(o("rd.wsNote"))}</p>`}function pu(){if(U.error){let t={label:o("err.retry"),attrs:'data-rd="ws-retry"',icon:"refresh",primary:!0};return Et({icon:"alert",title:o("err.title"),text:st(U.error),actions:[t]})}return U.text?U.text.html:mu()}function Xn(){let t=U.text,n=Xt(U.id);u.rdSec.textContent=o("src.ws")+" · "+o("badge.ws"),u.rdBook.textContent=t?t.title:o("src.ws"),u.rdPdf.hidden=!0,u.rdExternal.href=n,u.rdExternal.setAttribute("aria-label",o("act.wikisource")),u.rdExternal.title=o("act.wikisource"),u.rdKicker.textContent=t&&t.part?t.title:o("src.ws"),u.rdChTitle.textContent=t?t.part||t.title:"",u.rdContent.innerHTML=pu(),u.rdToc.innerHTML="",u.rdNav.innerHTML=t?fu(n):""}async function lo(){U.controller&&U.controller.abort();let t=new AbortController;U.controller=t,U.error=null;let n=U.id;try{U.text=await Or(n,{signal:t.signal})}catch(e){if(nt(e))return;U.error=e}U.controller!==t||m.mode!=="ws"||U.id!==n||Xn()}function co(t){U.id===t&&U.text||(Object.assign(U,{id:t,text:null,error:null}),Xn(),lo())}function uo(){U.error=null,Xn(),lo()}function mo(){U.controller&&U.controller.abort(),U.controller=null}var hu=["reader","rdClose","rdSec","rdBook","fsMinus","fsPlus","rdPdf","rdExternal","tocBtn","rdProgressBar","rdProg","rdBody","rdToc","rdKicker","rdChTitle","rdContent","rdNav","rdFrame","rdFoot","rdFootText","rdPdfView","rdThumbs","rdPages","rdPagesInner","rdNative","rdFloat","pgPrev","pgNext","pgInfo","zoomOut","zoomIn","zoomFit","zoomSep","viewSwitch","viewPages","viewBook","viewPdf","rdFlip","rdFlipBook","rdFlipEnd"];function gu(t){let n=B.find(e=>e.id===t.genre);u.rdSec.textContent=(n?Z(n):o("badge.local"))+" · "+o("badge.local"),u.rdBook.textContent=R(t.title)}function Qn(){let t=m.mode,n=t==="text"||t==="ws";if(u.rdBody.hidden=!n,u.rdBody.classList.toggle("is-single",t==="ws"),u.rdToc.hidden=t==="ws",u.rdProgressBar.hidden=t==="ia"||t==="ws",u.fsMinus.hidden=!n,u.fsPlus.hidden=!n,u.tocBtn.hidden=t!=="text",u.rdFrame.hidden=t!=="ia",u.rdPdfView.hidden=t!=="pdf",u.viewSwitch.hidden=t!=="pdf",u.rdExternal.hidden=t==="text",u.rdFoot.hidden=n,t!=="ia"&&Na(),t==="ia"){so();return}if(t==="ws"){Xn();return}gu(m.book),t==="text"?Ci():Fa()}function Fe({returnHash:t,fromApp:n}={}){u.reader.hidden&&(m.lastFocus=document.activeElement,m.returnHash=t||"#/books",m.fromApp=!!n,u.reader.hidden=!1,wn.lock("reader"),u.rdClose.focus({focusVisible:!1}))}function yu(t,n,e){let a=Math.min(Math.max(0,n|0),t.chapters.length-1),r=m.book!==t||m.mode!=="text";Object.assign(m,{mode:"text",book:t,chapter:a,iaId:null}),G.save(t.id,a,t.chapters.length),Fe(e),Qn(),u.rdBody.scrollTop=0,u.rdToc.classList.remove("open"),r&&Dn(m.fontSize)}function bu(t,n,e){let a=Math.min(Math.max(1,n|0||1),Math.max(1,t.pageCount)),r=m.mode==="pdf"&&m.book===t;Object.assign(m,{mode:"pdf",book:t,iaId:null}),Fe(e),r?Oe(a):(m.page=a,Qn(),requestAnimationFrame(()=>Vn(a,!1))),G.save(t.id,a,t.pageCount)}function fo(t,n,e){t.format==="pdf"?bu(t,n,e):yu(t,n,e)}function po(t,n){return Ht(t)?(Object.assign(m,{mode:"ia",iaId:t,book:Mr(t)}),Fe(n),Qn(),!0):!1}function ho(t,n){let e=m.mode!=="ws"||m.wsId!==t;Object.assign(m,{mode:"ws",book:null,iaId:null,wsId:t}),Fe(n),Qn(),co(t),e&&(u.rdBody.scrollTop=0,Dn(m.fontSize))}function Ra(){u.reader.hidden||(m.fromApp&&history.length>1?history.back():location.replace(m.returnHash))}function go(){u.reader.hidden||(u.reader.hidden=!0,u.rdToc.classList.remove("open"),Na(),oo(),mo(),m.mode=null,wn.unlock("reader"),m.lastFocus&&document.contains(m.lastFocus)&&m.lastFocus.focus())}function vu(t){if(!u.reader.hidden){if(t.key==="Escape"){t.preventDefault(),Ra();return}if(!t.target.closest("input, textarea, select")){if(m.mode==="text"){let n=m.book.chapters.length-1;t.key==="ArrowRight"&&m.chapter<n&&location.replace(Jt(m.book,m.chapter+1)),t.key==="ArrowLeft"&&m.chapter>0&&location.replace(Jt(m.book,m.chapter-1))}else if(m.mode==="pdf"&&Wn()!=="pdf"){let n={ArrowRight:1,PageDown:1,ArrowLeft:-1,PageUp:-1};if(n[t.key]&&(t.preventDefault(),Pe(n[t.key])),Wn()!=="pages")return;(t.key==="+"||t.key==="=")&&Yn(1),t.key==="-"&&Yn(-1)}}}}function ku(){u.rdClose.addEventListener("click",Ra),u.fsMinus.addEventListener("click",()=>Dn(m.fontSize-1)),u.fsPlus.addEventListener("click",()=>Dn(m.fontSize+1)),u.tocBtn.addEventListener("click",()=>{let t=u.rdToc.classList.toggle("open");u.tocBtn.setAttribute("aria-expanded",String(t))}),u.rdToc.addEventListener("click",t=>{t.target.closest("a")&&u.rdToc.classList.remove("open")}),u.rdNav.addEventListener("click",t=>{t.target.closest('[data-rd="back"]')&&Ra()}),u.rdContent.addEventListener("click",t=>{t.target.closest('[data-rd="ws-retry"]')&&uo()}),u.pgPrev.addEventListener("click",()=>Pe(-1)),u.pgNext.addEventListener("click",()=>Pe(1)),u.zoomOut.addEventListener("click",()=>Yn(-1)),u.zoomIn.addEventListener("click",()=>Yn(1)),u.zoomFit.addEventListener("click",()=>ao(!m.fit)),u.viewPages.addEventListener("click",()=>He("pages")),u.viewBook.addEventListener("click",()=>He("book")),u.viewPdf.addEventListener("click",()=>He("pdf")),u.rdThumbs.addEventListener("click",t=>{let n=t.target.closest("[data-thumb]");n&&Oe(Number(n.dataset.thumb))})}function yo(){hu.forEach(t=>{u[t]=E("#"+t)}),ku(),u.reader.addEventListener("click",t=>{let n=t.target.closest('a[href^="#/read/local/"]');!n||t.ctrlKey||t.metaKey||t.shiftKey||(t.preventDefault(),location.replace(n.getAttribute("href")))}),document.addEventListener("keydown",vu),dt(()=>{u.reader.hidden||Qn()})}function bo(t){let n=String(t||"").replace(/^#\/?/,""),[e,a=""]=n.split("?");return{parts:e.split("/").filter(Boolean).map(i=>{try{return decodeURIComponent(i)}catch{return i}}),params:new URLSearchParams(a)}}var xu={home:{hide:()=>{}},catalog:{hide:ii},book:{hide:Ei},shelf:{hide:()=>{}}},tn=null,vo=!1,ko="#/";function Jn(t){if(tn===t)return;let n=tn==="book"?Si():null;if(tn&&xu[tn].hide(),tn=t,pt("main > .view").forEach(e=>{e.hidden=e.id!==`view-${t}`}),E("#contacts").hidden=t!=="home",n){let e=document.querySelector(`#view-${t} .bcard[data-uid="${CSS.escape(n)}"] .volume-box`);jn(e)}}function qu(t){tn||(Jn("catalog"),va(Rt(rt)),Tt("books"));let n={returnHash:ko,fromApp:vo};if(t[1]==="local"){let e=ee(t[2]);if(e){fo(e,Number.parseInt(t[3],10)||0,n);return}}else{if(t[1]==="ia"&&tt(t[2])&&po(t[2],n))return;if(t[1]==="ws"&&qt(t[2])){ho(t[2],n);return}}location.replace("#/books")}function wu(t){return Jn("book"),Tt("books"),window.scrollTo(0,0),Ai(t[1],t[2]||"").then(n=>{n||location.replace("#/books")})}function zu(t){let n=tn==="home";Jn("home"),t[0]==="contacts"?(Tt("contacts"),requestAnimationFrame(Le)):(Tt("home"),n||window.scrollTo(0,0))}function Ba(){let{parts:t,params:n}=bo(location.hash);if(Nn(),t[0]==="read"){qu(t);return}if(go(),ko=location.hash||"#/",t[0]==="books"||t[0]==="genre"){Jn("catalog");let e=Sr(t,n);va(e),Tt(e.genre||"books")}else{if(t[0]==="book"&&["local","ol","ia","oa","ws"].includes(t[1]))return wu(t);t[0]==="shelf"?(Jn("shelf"),Tt("shelf"),window.scrollTo(0,0),ji()):zu(t)}}function xo(){window.addEventListener("hashchange",t=>{vo=!0;let n=e=>new URL(e).hash.startsWith("#/read/");n(t.oldURL)||n(t.newURL)?Ba():de(Ba)}),Ba()}function Su(t){let{ru:n,uz:e}=Ct,a=B.find(c=>c.id===t.genre),r=t.subjects.flatMap(c=>[c,n["subj."+c]||"",e["subj."+c]||""]),i=a?[a.ru,a.uz,a.subject]:[],s=[n["type."+t.type]||"",e["type."+t.type]||""];return r.concat(i,s).join(" ")}function qo(){let t=Qa();at.build(t,Ja(),Su),Sa(),Re(),Ma(),za(),xa(),xi({onContacts:()=>{document.getElementById("contacts").hidden?location.hash="#/contacts":Le()}}),Li(),Ii(),wt.onChange(wa),xr(),wr(),yo(),ri(),pi(),si(),Nt(E("#arrivalsScroller")),dt(()=>{Ma(),za(),xa(),Sa()}),xo()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",qo):qo();})();
