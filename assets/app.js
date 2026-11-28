(()=>{var v=(n,t=document)=>t.querySelector(n),X=(n,t=document)=>Array.from(t.querySelectorAll(n));var M=[{id:"economics",subject:"economics",ru:"Экономика",uz:"Iqtisodiyot",icon:"chart",subs:["finance","insurance","management","marketing","economic history","macroeconomics","microeconomics"]},{id:"programming",subject:"computer programming",ru:"Программирование",uz:"Dasturlash",icon:"code",subs:["information technology","management information systems","python","javascript","algorithms","databases"]},{id:"law",subject:"law",ru:"Право",uz:"Huquq",icon:"scale",subs:["constitutional law","civil law","criminal law","international law","conflict of laws","comparative law","maritime law","jurisprudence","political science"]}],Ln=[{code:"rus",ru:"Русский",uz:"Rus tili"},{code:"uzb",ru:"Узбекский",uz:"O'zbek tili"},{code:"eng",ru:"Английский",uz:"Ingliz tili"},{code:"ger",ru:"Немецкий",uz:"Nemis tili"}],jn=["textbook","lectures","monograph","journal","collection","laws","business","popular","stories","guide"],tn=Object.freeze({pageSize:20,debounceMs:400,minQueryLength:3,defaultFullOnly:!0,minYear:1450});var wa={"about.p1":"Здесь собраны книги фонда института и бесплатные книги Open Library. Книги фонда открываются прямо на сайте и ищутся по тексту страниц, в том числе без интернета.","about.p2":"Это учебный проект, а не официальный ресурс СПбГУ. Филиал университета в Ташкенте работает с 2023 года, программы и условия приёма — на сайте филиала:","about.title":"О библиотеке","act.archive":"Открыть на archive.org","act.continue":"Продолжить","act.details":"Подробнее","act.detailsOf":"Подробнее о книге","act.fragment":"Фрагмент на Open Library","act.ol":"Открыть на Open Library","act.openPdf":"Открыть PDF","act.pdf":"Скачать PDF","act.read":"Читать","act.readFree":"Читать бесплатно","badge.fragment":"Только фрагмент","badge.full":"Полная книга","badge.local":"Фонд института","badge.none":"Нет эл. версии","badge.pdf":"PDF · {n} стр.","book.similar":"Похожие издания","c.addr":"Адрес","c.mail":"Эл. почта","c.phone":"Телефон","c.site":"Сайт","card.fragment":"Фрагмент · Open Library","card.full":"Полный текст · Internet Archive","card.localPdf":"Фрагмент · {n} стр.","card.localText":"Полный текст · {n} гл.","card.none":"Только описание · Open Library","cat.crumb":"Каталог","cat.desc":"Фонд института и книги Open Library. Поиск по названию, автору и тексту страниц — на русском, узбекском и английском, кириллицей или латиницей.","cat.genres":"Разделы","cat.subs":"Темы","cat.title":"Каталог книг","cont.title":"Продолжить чтение","contact.sub":"Санкт-Петербургский университет и его филиал в Ташкенте.","contact.title":"Контакты","doc.title":"Электронная библиотека СПбГУ","empty.fullOff":"Показать книги с ограниченным доступом","empty.reset":"Сбросить фильтры","empty.text":"Попробуйте изменить запрос:","empty.tip1":"проверьте написание или используйте более общее слово;","empty.tip2":"введите английское название — в Open Library больше всего книг на английском;","empty.tip3":"расширьте диапазон лет или выберите «Все языки».","empty.tipScript":"пишите кириллицей или латиницей — поиск понимает оба варианта;","empty.title":"Ничего не найдено","err.badKey":"Некорректный идентификатор книги.","err.http":"Open Library вернул ошибку. Повторите попытку.","err.network":"Не удалось связаться с Open Library. Проверьте интернет или повторите позже.","err.notFound":"Книга не найдена в Open Library.","err.offline":"Нет подключения к интернету. Проверьте сеть и повторите попытку.","err.parse":"Open Library прислал некорректный ответ.","err.partial":"Книги из Open Library не загрузились. Ниже — результаты из фонда института.","err.rateLimited":"Слишком много запросов к Open Library. Подождите минуту и повторите.","err.retry":"Повторить","err.server":"Сервис Open Library временно недоступен. Повторите попытку позже.","err.timeout":"Open Library не ответил за 10 секунд. Попробуйте ещё раз чуть позже.","err.title":"Не удалось загрузить книги","err.unknown":"Что-то пошло не так. Повторите попытку.","f.about":"Учебный проект: книги по экономике, праву и программированию в открытом доступе.","f.disclaimer":"Неофициальный учебный проект, не является ресурсом СПбГУ. Официальный сайт — spbu.ru","f.done":"Показать книги","f.field":"Искать в","f.from":"с","f.full":"Только полные книги","f.fullHint":"Можно читать целиком","f.lang":"Язык книги","f.langAll":"Все языки","f.more":"Ещё фильтры","f.reset":"Сбросить","f.sections":"Разделы","f.sort":"Сортировка","f.source":"Источник","f.sources":"Источники","f.to":"по","f.toggle":"Фильтры","f.type":"Тип издания","f.typeNote":"Тип издания указан только у книг фонда института, поэтому книги Open Library скрыты.","f.years":"Годы издания","field.all":"Везде","field.author":"Авторе","field.subject":"Теме","field.title":"Названии","genre.economics.desc":"Микро- и макроэкономика, финансы, менеджмент и финансовая грамотность.","genre.law.desc":"Теория государства и права, гражданское, уголовное, конституционное и международное право.","genre.programming.desc":"Языки программирования, алгоритмы, структуры данных и базы данных.","genres.all":"Все книги","genres.local":"В фонде: {n}","genres.ol":"и книги Open Library","genres.title":"Разделы","hero.popular":"Темы фонда:","hero.sub":"Учебники, монографии и журналы по экономике, праву и программированию из фонда института, а также книги Open Library. Ищите по названию, автору или тексту страниц.","hero.title":"Электронная библиотека","hit.chapter":"гл. {n}","hit.page":"стр. {n}","hs.next":"Прокрутить вперёд","hs.prev":"Прокрутить назад","lang.group":"Язык сайта","level.beg":"Начальный","level.mid":"Средний","logo.sub":"Электронная библиотека","map.g":"Google Карты","map.y":"Яндекс Карты","md.chapters":"Глав","md.close":"Закрыть","md.desc":"Описание","md.descErr":"Не удалось загрузить описание.","md.editions":"Изданий","md.hits":"Найдено по запросу","md.langs":"Язык","md.less":"Свернуть","md.level":"Уровень","md.more":"Показать полностью","md.noDesc":"Описание для этой книги в Open Library пока не добавлено.","md.pages":"Страниц","md.pagesTitle":"Страницы","md.source":"Источник данных: Open Library","md.subjects":"Темы","md.toc":"Содержание","md.type":"Тип","md.year":"Первое издание","meta.noAuthor":"Автор не указан","meta.noYear":"Год не указан","nav.catalog":"Каталог","nav.contacts":"Контакты","nav.crumbs":"Навигационная цепочка","nav.home":"Главная","nav.main":"Основное меню","nav.menu":"Меню","nav.shelf":"Полка","nav.tabs":"Разделы сайта","new.all":"Весь фонд","new.sub":"Ознакомительные фрагменты изданий из фонда института: обложка, титульный лист и оглавление. Полные издания — в библиотеке института.","new.title":"Новые поступления","note.fragment":"Только ознакомительный фрагмент. Полную версию Open Library выдаёт по своим правилам, обычно после регистрации.","note.full":"Полный текст в общественном достоянии: читайте прямо на сайте или скачайте PDF из Internet Archive.","note.local":"Книга из фонда института — доступна полностью: читайте на сайте или скачайте PDF.","note.localPdf":"Ознакомительный фрагмент из фонда института ({n} стр.): обложка, титульный лист и содержание. Листайте на сайте или скачайте PDF.","note.none":"Электронной версии нет — доступны только сведения о книге.","rd.back":"Вернуться в каталог","rd.bigger":"Увеличить шрифт","rd.chapter":"Глава {i} из {n}","rd.close":"Закрыть читалку","rd.end":"Конец книги","rd.fit":"По ширине","rd.fragmentNote":"Ознакомительный фрагмент: {n} стр. Полный текст книги — в библиотеке института.","rd.iaFallback":"Книга Internet Archive","rd.iaNote":"Книга в общественном достоянии. Текст предоставлен Internet Archive.","rd.loading":"Загружаем книгу из Internet Archive…","rd.next":"Следующая глава","rd.nextPage":"Следующая страница","rd.page":"Стр. {i} из {n}","rd.pdfHint":"Если PDF не отображается (так бывает на телефонах), нажмите «Открыть PDF» или переключитесь на «Страницы».","rd.prev":"Предыдущая глава","rd.prevPage":"Предыдущая страница","rd.smaller":"Уменьшить шрифт","rd.thumbs":"Страницы","rd.toc":"Содержание","rd.toolbar":"Листание и масштаб","rd.view":"Режим просмотра","rd.viewPages":"Страницы","rd.viewPdf":"PDF","rd.zoomIn":"Увеличить","rd.zoomOut":"Уменьшить","res.found":"Найдено: {n}","res.fullNote":"Показаны только полные книги. Это в основном издания в общественном достоянии, поэтому новых книг среди них мало.","res.loadingMore":"Загружаем…","res.more":"Показать ещё","res.searching":"Ищем книги…","res.showAll":"Показать все книги","res.shown":"Показано {a} из {b}","res.split":"фонд института — {a}, Open Library — {b}","res.uzbNote":"Книг на узбекском в Open Library мало: попробуйте искать без фильтра языка. В фонде института на узбекском есть учебные тексты и часть изданий.","search.all":"Все результаты","search.btn":"Найти","search.didYouMean":"Возможно, вы искали:","search.inText":"Найдено в тексте","search.label":"Поиск книг","search.min":"Введите не меньше {n} символов","search.none":"Ничего не нашлось. Попробуйте другое слово или английское название.","search.ph":"Название, автор или тема — например, «Python» или «Адам Смит»","search.ph.short":"Название, автор или тема","shelf.add":"На полку","shelf.count":"В Open Library: {n}","shelf.empty":"Под выбранные фильтры книг не нашлось.","shelf.emptyText":"Здесь пока пусто. Откройте книгу и нажмите «На полку», чтобы вернуться к ней позже.","shelf.lead":"Книги, которые вы отложили. Полка хранится в этом браузере.","shelf.remove":"На полке","shelf.seeAll":"Смотреть все","shelf.title":"Моя полка","shelf.toCatalog":"Перейти в каталог",skip:"Перейти к содержимому","sort.new":"Сначала новые","sort.old":"Сначала старые","sort.rel":"По релевантности","sort.title":"По названию","spb.addr":"199034, Санкт-Петербург, Университетская наб., д. 7–9","src.all":"Все источники","src.local":"Фонд института","src.ol":"Open Library","sub.all":"Все темы","subj.algorithms":"Алгоритмы","subj.civil law":"Гражданское право","subj.comparative law":"Сравнительное правоведение","subj.computer networks":"Компьютерные сети","subj.conflict of laws":"Международное частное право","subj.constitutional law":"Конституционное право","subj.criminal law":"Уголовное право","subj.databases":"Базы данных","subj.economic history":"История экономики","subj.finance":"Финансы","subj.information technology":"Информационные технологии","subj.insurance":"Страхование","subj.international law":"Международное право","subj.javascript":"JavaScript","subj.jurisprudence":"Теория и философия права","subj.macroeconomics":"Макроэкономика","subj.management":"Менеджмент","subj.management information systems":"Информационные системы","subj.maritime law":"Морское право","subj.marketing":"Маркетинг","subj.microeconomics":"Микроэкономика","subj.notary":"Нотариат","subj.political science":"Политология","subj.python":"Python","subj.society":"Общество","tab.spb":"Санкт-Петербург","tab.tas":"Ташкент","tas.addr":"Ташкент, Мирабадский район, ул. Шахрисабз, 16 (ст. метро «Ойбек»)","theme.toggle":"Сменить тему","type.all":"Любой тип","type.business":"Деловая литература","type.collection":"Сборник трудов","type.guide":"Учебный материал","type.journal":"Научный журнал","type.laws":"Законодательство","type.lectures":"Курс лекций","type.monograph":"Монография","type.popular":"Научно-популярная","type.stories":"Сборник историй","type.textbook":"Учебник"};var $a={"about.p1":"Bu yerda institut fondi kitoblari va Open Libraryning bepul kitoblari jamlangan. Fond kitoblari to'g'ridan-to'g'ri saytda ochiladi va sahifalar matni bo'yicha, jumladan internetsiz ham qidiriladi.","about.p2":"Bu o'quv loyihasi, SPbDUning rasmiy resursi emas. Universitetning Toshkentdagi filiali 2023-yildan beri ishlaydi, dasturlar va qabul shartlari — filial saytida:","about.title":"Kutubxona haqida","act.archive":"archive.org'da ochish","act.continue":"Davom ettirish","act.details":"Batafsil","act.detailsOf":"Kitob haqida batafsil","act.fragment":"Open Library'dagi parcha","act.ol":"Open Library'da ochish","act.openPdf":"PDF ochish","act.pdf":"PDF yuklab olish","act.read":"O'qish","act.readFree":"Bepul o'qish","badge.fragment":"Faqat parcha","badge.full":"To'liq kitob","badge.local":"Institut fondi","badge.none":"Elektron versiyasi yo'q","badge.pdf":"PDF · {n} bet","book.similar":"O'xshash nashrlar","c.addr":"Manzil","c.mail":"Elektron pochta","c.phone":"Telefon","c.site":"Sayt","card.fragment":"Parcha · Open Library","card.full":"To'liq matn · Internet Archive","card.localPdf":"Parcha · {n} bet","card.localText":"To'liq matn · {n} bob","card.none":"Faqat tavsif · Open Library","cat.crumb":"Katalog","cat.desc":"Institut fondi va Open Library kitoblari. Nomi, muallifi va sahifalar matni bo'yicha qidiruv — rus, o'zbek va ingliz tillarida, kirill yoki lotin yozuvida.","cat.genres":"Bo'limlar","cat.subs":"Mavzular","cat.title":"Kitoblar katalogi","cont.title":"O'qishni davom ettirish","contact.sub":"Sankt-Peterburg universiteti va uning Toshkentdagi filiali.","contact.title":"Aloqa","doc.title":"SPbDU elektron kutubxonasi","empty.fullOff":"Cheklangan kirishli kitoblarni ham ko'rsatish","empty.reset":"Filtrlarni tozalash","empty.text":"So'rovni o'zgartirib ko'ring:","empty.tip1":"imloni tekshiring yoki umumiyroq so'z ishlating;","empty.tip2":"inglizcha nomini kiriting — Open Library'da eng ko'p kitoblar ingliz tilida;","empty.tip3":"yillar oralig'ini kengaytiring yoki «Barcha tillar»ni tanlang.","empty.tipScript":"kirill yoki lotin yozuvida yozing — qidiruv ikkalasini ham tushunadi;","empty.title":"Hech narsa topilmadi","err.badKey":"Kitob identifikatori noto'g'ri.","err.http":"Open Library xatolik qaytardi. Qayta urinib ko'ring.","err.network":"Open Library bilan bog'lanib bo'lmadi. Internetni tekshiring yoki keyinroq urinib ko'ring.","err.notFound":"Kitob Open Library'da topilmadi.","err.offline":"Internetga ulanish yo'q. Tarmoqni tekshiring va qayta urinib ko'ring.","err.parse":"Open Library noto'g'ri javob yubordi.","err.partial":"Open Library kitoblari yuklanmadi. Quyida — institut fondidagi natijalar.","err.rateLimited":"Open Library'ga so'rovlar juda ko'p. Bir daqiqa kuting va qayta urinib ko'ring.","err.retry":"Qayta urinish","err.server":"Open Library xizmati vaqtincha ishlamayapti. Keyinroq urinib ko'ring.","err.timeout":"Open Library 10 soniya ichida javob bermadi. Birozdan so'ng qayta urinib ko'ring.","err.title":"Kitoblarni yuklab bo'lmadi","err.unknown":"Nimadir xato ketdi. Qayta urinib ko'ring.","f.about":"O'quv loyihasi: iqtisodiyot, huquq va dasturlash bo'yicha ochiq kitoblar.","f.disclaimer":"Norasmiy o'quv loyihasi, SPbDU resursi emas. Rasmiy sayt — spbu.ru","f.done":"Kitoblarni ko'rsatish","f.field":"Qayerdan qidirish","f.from":"dan","f.full":"Faqat to'liq kitoblar","f.fullHint":"To'liq o'qish mumkin","f.lang":"Kitob tili","f.langAll":"Barcha tillar","f.more":"Qo'shimcha filtrlar","f.reset":"Tozalash","f.sections":"Bo'limlar","f.sort":"Saralash","f.source":"Manba","f.sources":"Manbalar","f.to":"gacha","f.toggle":"Filtrlar","f.type":"Nashr turi","f.typeNote":"Nashr turi faqat institut fondidagi kitoblarda ko'rsatilgan, shuning uchun Open Library kitoblari yashirildi.","f.years":"Nashr yillari","field.all":"Hamma joyda","field.author":"Muallifida","field.subject":"Mavzusida","field.title":"Nomida","genre.economics.desc":"Mikro- va makroiqtisodiyot, moliya, menejment va moliyaviy savodxonlik.","genre.law.desc":"Davlat va huquq nazariyasi, fuqarolik, jinoyat, konstitutsiyaviy va xalqaro huquq.","genre.programming.desc":"Dasturlash tillari, algoritmlar, ma'lumotlar tuzilmalari va ma'lumotlar bazalari.","genres.all":"Barcha kitoblar","genres.local":"Fondda: {n}","genres.ol":"va Open Library kitoblari","genres.title":"Bo'limlar","hero.popular":"Fond mavzulari:","hero.sub":"Institut fondidagi iqtisodiyot, huquq va dasturlash bo'yicha darsliklar, monografiyalar va jurnallar hamda Open Library kitoblari. Nomi, muallifi yoki sahifalar matni bo'yicha qidiring.","hero.title":"Elektron kutubxona","hit.chapter":"{n}-bob","hit.page":"{n}-bet","hs.next":"Oldinga aylantirish","hs.prev":"Orqaga aylantirish","lang.group":"Sayt tili","level.beg":"Boshlang'ich","level.mid":"O'rta","logo.sub":"Elektron kutubxona","map.g":"Google Xaritalar","map.y":"Yandex Xaritalar","md.chapters":"Boblar","md.close":"Yopish","md.desc":"Tavsif","md.descErr":"Tavsifni yuklab bo'lmadi.","md.editions":"Nashrlar","md.hits":"So'rov bo'yicha topildi","md.langs":"Til","md.less":"Qisqartirish","md.level":"Daraja","md.more":"To'liq ko'rsatish","md.noDesc":"Bu kitob uchun Open Library'da hozircha tavsif qo'shilmagan.","md.pages":"Sahifalar","md.pagesTitle":"Sahifalar","md.source":"Ma'lumotlar manbai: Open Library","md.subjects":"Mavzular","md.toc":"Mundarija","md.type":"Turi","md.year":"Birinchi nashr","meta.noAuthor":"Muallif ko'rsatilmagan","meta.noYear":"Yili ko'rsatilmagan","nav.catalog":"Katalog","nav.contacts":"Aloqa","nav.crumbs":"Navigatsiya zanjiri","nav.home":"Bosh sahifa","nav.main":"Asosiy menyu","nav.menu":"Menyu","nav.shelf":"Javon","nav.tabs":"Sayt bo'limlari","new.all":"Butun fond","new.sub":"Institut fondidagi nashrlardan tanishuv parchalari: muqova, titul varag'i va mundarija. To'liq nashrlar — institut kutubxonasida.","new.title":"Yangi kelgan kitoblar","note.fragment":"Faqat tanishuv parchasi. To'liq versiyani Open Library o'z qoidalariga ko'ra, odatda ro'yxatdan o'tgandan keyin beradi.","note.full":"To'liq matn ommaviy mulkda: to'g'ridan-to'g'ri saytda o'qing yoki Internet Archive'dan PDF yuklab oling.","note.local":"Institut fondidagi kitob — to'liq mavjud: saytda o'qing yoki PDF yuklab oling.","note.localPdf":"Institut fondidan tanishuv parchasi ({n} bet): muqova, titul varag'i va mundarija. Saytda varaqlang yoki PDF yuklab oling.","note.none":"Elektron versiyasi yo'q — faqat kitob haqidagi ma'lumotlar mavjud.","rd.back":"Katalogga qaytish","rd.bigger":"Shriftni kattalashtirish","rd.chapter":"{i}-bob · jami {n}","rd.close":"O'quvchini yopish","rd.end":"Kitob oxiri","rd.fit":"Kenglik bo'yicha","rd.fragmentNote":"Tanishuv parchasi: {n} bet. Kitobning to'liq matni — institut kutubxonasida.","rd.iaFallback":"Internet Archive kitobi","rd.iaNote":"Kitob ommaviy mulkda. Matn Internet Archive tomonidan taqdim etilgan.","rd.loading":"Kitob Internet Archive'dan yuklanmoqda…","rd.next":"Keyingi bob","rd.nextPage":"Keyingi sahifa","rd.page":"{i}-bet / {n}","rd.pdfHint":"Agar PDF ko'rinmasa (telefonlarda shunday bo'ladi), «PDF ochish» tugmasini bosing yoki «Sahifalar» rejimiga o'ting.","rd.prev":"Oldingi bob","rd.prevPage":"Oldingi sahifa","rd.smaller":"Shriftni kichraytirish","rd.thumbs":"Sahifalar","rd.toc":"Mundarija","rd.toolbar":"Varaqlash va masshtab","rd.view":"Ko'rish rejimi","rd.viewPages":"Sahifalar","rd.viewPdf":"PDF","rd.zoomIn":"Kattalashtirish","rd.zoomOut":"Kichraytirish","res.found":"Topildi: {n}","res.fullNote":"Faqat to'liq kitoblar ko'rsatilmoqda. Ular asosan ommaviy mulkka o'tgan nashrlar, shuning uchun yangi kitoblar kam.","res.loadingMore":"Yuklanmoqda…","res.more":"Yana ko'rsatish","res.searching":"Kitoblar qidirilmoqda…","res.showAll":"Barcha kitoblarni ko'rsatish","res.shown":"{b} tadan {a} tasi ko'rsatildi","res.split":"institut fondi — {a}, Open Library — {b}","res.uzbNote":"Open Libraryda o'zbek tilidagi kitoblar kam: til filtrisiz qidirib ko'ring. Institut fondida o'zbek tilida o'quv matnlari va nashrlarning bir qismi bor.","search.all":"Barcha natijalar","search.btn":"Qidirish","search.didYouMean":"Balki siz buni qidirgandirsiz:","search.inText":"Matndan topildi","search.label":"Kitob qidirish","search.min":"Kamida {n} ta belgi kiriting","search.none":"Hech narsa topilmadi. Boshqa so'z yoki inglizcha nomni sinab ko'ring.","search.ph":"Nomi, muallifi yoki mavzusi — masalan, «Python» yoki «Adam Smit»","search.ph.short":"Nomi, muallifi yoki mavzusi","shelf.add":"Javonga","shelf.count":"Open Library'da: {n}","shelf.empty":"Tanlangan filtrlar bo'yicha kitob topilmadi.","shelf.emptyText":"Hozircha bo'sh. Kitobni oching va keyinroq qaytish uchun «Javonga» tugmasini bosing.","shelf.lead":"Siz ajratib qo'ygan kitoblar. Javon shu brauzerda saqlanadi.","shelf.remove":"Javonda","shelf.seeAll":"Barchasini ko'rish","shelf.title":"Mening javonim","shelf.toCatalog":"Katalogga o'tish",skip:"Asosiy qismga o'tish","sort.new":"Avval yangilari","sort.old":"Avval eskilari","sort.rel":"Mosligi bo'yicha","sort.title":"Nomi bo'yicha","spb.addr":"199034, Sankt-Peterburg, Universitetskaya sohili, 7–9-uy","src.all":"Barcha manbalar","src.local":"Institut fondi","src.ol":"Open Library","sub.all":"Barcha mavzular","subj.algorithms":"Algoritmlar","subj.civil law":"Fuqarolik huquqi","subj.comparative law":"Qiyosiy huquqshunoslik","subj.computer networks":"Kompyuter tarmoqlari","subj.conflict of laws":"Xalqaro xususiy huquq","subj.constitutional law":"Konstitutsiyaviy huquq","subj.criminal law":"Jinoyat huquqi","subj.databases":"Ma'lumotlar bazalari","subj.economic history":"Iqtisodiyot tarixi","subj.finance":"Moliya","subj.information technology":"Axborot texnologiyalari","subj.insurance":"Sug'urta","subj.international law":"Xalqaro huquq","subj.javascript":"JavaScript","subj.jurisprudence":"Huquq nazariyasi va falsafasi","subj.macroeconomics":"Makroiqtisodiyot","subj.management":"Menejment","subj.management information systems":"Axborot tizimlari","subj.maritime law":"Dengiz huquqi","subj.marketing":"Marketing","subj.microeconomics":"Mikroiqtisodiyot","subj.notary":"Notariat","subj.political science":"Siyosatshunoslik","subj.python":"Python","subj.society":"Jamiyat","tab.spb":"Sankt-Peterburg","tab.tas":"Toshkent","tas.addr":"Toshkent, Mirobod tumani, Shahrisabz ko'chasi, 16 («Oybek» metro bekati)","theme.toggle":"Mavzuni almashtirish","type.all":"Har qanday tur","type.business":"Biznes adabiyoti","type.collection":"Asarlar to'plami","type.guide":"O'quv materiali","type.journal":"Ilmiy jurnal","type.laws":"Qonunchilik","type.lectures":"Ma'ruzalar kursi","type.monograph":"Monografiya","type.popular":"Ilmiy-ommabop","type.stories":"Hikoyalar to'plami","type.textbook":"Darslik"};var j={get(n,t){try{let a=localStorage.getItem(n);return a===null?t:JSON.parse(a)}catch{return t}},set(n,t){try{localStorage.setItem(n,JSON.stringify(t))}catch{}}};function Ut(n,t,a,e){let i=Number.parseInt(n,10);return Number.isFinite(i)?Math.min(a,Math.max(t,i)):e}var Sa=n=>String(n||"").replace(/^\p{L}/u,t=>t.toUpperCase()),an=n=>Number(n||0).toLocaleString("ru-RU");var fn={ru:wa,uz:$a},K=j.get("eb-lang","ru");fn[K]||(K="ru");var Ma=new Set,U=()=>K;function o(n,t){let a=fn[K][n];return a===void 0&&(a=fn.ru[n]),a===void 0?n:(t&&(a=a.replace(/\{(\w+)\}/g,(e,i)=>t[i]!==void 0?String(t[i]):e)),a)}var Gn=n=>fn[K][n]!==void 0||fn.ru[n]!==void 0,L=n=>n&&(n[K]||n.ru)||"",H=n=>n?n[K]||n.ru:"",un=n=>Gn("subj."+n)?o("subj."+n):Sa(n);function La(n){let t=Ln.find(a=>a.code===n);return t?t[K]||t.ru:String(n||"").toUpperCase()}function Gt(n=document){document.documentElement.lang=K,document.title=o("doc.title"),n.querySelectorAll("[data-i18n]").forEach(t=>{t.textContent=o(t.dataset.i18n)}),n.querySelectorAll("[data-i18n-html]").forEach(t=>{t.innerHTML=o(t.dataset.i18nHtml)}),n.querySelectorAll("[data-i18n-ph]").forEach(t=>{t.placeholder=o(t.dataset.i18nPh)}),n.querySelectorAll("[data-i18n-aria]").forEach(t=>{t.setAttribute("aria-label",o(t.dataset.i18nAria))}),n.querySelectorAll("[data-i18n-title]").forEach(t=>{t.title=o(t.dataset.i18nTitle)})}function ja(n){!fn[n]||n===K||(K=n,j.set("eb-lang",n),Gt(),Ma.forEach(t=>t(K)))}var G=n=>Ma.add(n);var Yt=[{id:"eco-basics",genre:"economics",subjects:["microeconomics","macroeconomics"],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Основы экономики",uz:"Iqtisodiyot asoslari"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Ключевые идеи экономики: выбор, спрос и предложение, деньги и инфляция.",uz:"Iqtisodiyotning asosiy g'oyalari: tanlov, talab va taklif, pul va inflyatsiya."},pdf:{ru:"books/eco-basics.ru.pdf",uz:"books/eco-basics.uz.pdf"},chapters:[{title:{ru:"Что изучает экономика",uz:"Iqtisodiyot nimani o'rganadi"},content:{ru:["Экономика — наука о том, как люди, компании и государства распределяют ограниченные ресурсы между безграничными потребностями. Время, деньги, земля, труд и знания всегда в дефиците, поэтому любое решение — это выбор.","Ключевое понятие экономики — альтернативная стоимость: ценность лучшей из упущенных возможностей. Если студент тратит вечер на подработку, его альтернативной стоимостью может быть подготовка к экзамену или отдых.","Экономику принято делить на микроэкономику, изучающую поведение отдельных покупателей и фирм, и макроэкономику, которая рассматривает страну целиком: производство, занятость, цены и экономический рост."],uz:["Iqtisodiyot — odamlar, kompaniyalar va davlatlar cheklangan resurslarni cheksiz ehtiyojlar o'rtasida qanday taqsimlashini o'rganadigan fan. Vaqt, pul, yer, mehnat va bilim doimo yetishmaydi, shuning uchun har bir qaror — bu tanlovdir.","Iqtisodiyotning asosiy tushunchasi — muqobil xarajat, ya'ni qo'ldan boy berilgan eng yaxshi imkoniyatning qiymati. Agar talaba kechqurunni qo'shimcha ishga sarflasa, uning muqobil xarajati imtihonga tayyorgarlik yoki dam olish bo'lishi mumkin.","Iqtisodiyot odatda mikroiqtisodiyot va makroiqtisodiyotga bo'linadi. Mikroiqtisodiyot alohida xaridorlar va firmalarning xulq-atvorini, makroiqtisodiyot esa butun mamlakatni — ishlab chiqarish, bandlik, narxlar va iqtisodiy o'sishni o'rganadi."]}},{title:{ru:"Спрос и предложение",uz:"Talab va taklif"},content:{ru:["Спрос показывает, сколько товара покупатели готовы приобрести по разным ценам. Обычно чем выше цена, тем меньше желающих купить — это закон спроса.","Предложение отражает, сколько товара продавцы готовы продать по разным ценам. Высокая цена делает производство выгоднее, поэтому предложение растёт вместе с ценой.","Точка, где кривые спроса и предложения пересекаются, называется равновесием. Если цена выше равновесной, возникает избыток товара, если ниже — дефицит. Рынок постоянно стремится к равновесию."],uz:["Talab xaridorlar turli narxlarda qancha tovar sotib olishga tayyor ekanini ko'rsatadi. Odatda narx qanchalik yuqori bo'lsa, sotib olishni istovchilar shunchalik kam bo'ladi — bu talab qonunidir.","Taklif sotuvchilar turli narxlarda qancha tovar sotishga tayyor ekanini aks ettiradi. Yuqori narx ishlab chiqarishni foydaliroq qiladi, shuning uchun taklif narx bilan birga o'sadi.","Talab va taklif egri chiziqlari kesishgan nuqta muvozanat deb ataladi. Narx muvozanatdan yuqori bo'lsa, tovar ortiqchaligi, past bo'lsa — taqchillik yuzaga keladi. Bozor doimo muvozanatga intiladi."]}},{title:{ru:"Деньги и инфляция",uz:"Pul va inflyatsiya"},content:{ru:["Деньги выполняют три функции: служат средством обмена, мерой стоимости и средством сбережения. Без денег людям пришлось бы искать партнёра для прямого обмена товарами.","Инфляция — это устойчивый рост общего уровня цен. Когда цены растут, на ту же сумму можно купить меньше товаров, то есть покупательная способность денег снижается.","Умеренная инфляция считается нормальной для растущей экономики, а высокая опасна: она обесценивает сбережения и мешает планировать. Поэтому центральные банки стремятся удерживать её на низком и предсказуемом уровне."],uz:["Pul uchta vazifani bajaradi: ayirboshlash vositasi, qiymat o'lchovi va jamg'arish vositasi. Pul bo'lmaganida odamlar tovarlarni bevosita almashtirish uchun sherik qidirishga majbur bo'lar edi.","Inflyatsiya — narxlar umumiy darajasining barqaror o'sishi. Narxlar oshganda o'sha summaga kamroq tovar sotib olish mumkin, ya'ni pulning xarid qobiliyati pasayadi.","O'rtacha inflyatsiya o'sib borayotgan iqtisodiyot uchun odatiy hisoblanadi, yuqori inflyatsiya esa xavfli: u jamg'armalarni qadrsizlantiradi va rejalashtirishga xalaqit beradi. Shuning uchun markaziy banklar uni past va bashorat qilinadigan darajada ushlab turishga harakat qiladi."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"eco-macro",genre:"economics",subjects:["macroeconomics"],level:"mid",year:2026,languages:["rus","uzb"],title:{ru:"Макроэкономика простыми словами",uz:"Makroiqtisodiyot oddiy tilda"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"ВВП, безработица и роль центрального банка — без сложных формул.",uz:"YaIM, ishsizlik va markaziy bankning roli — murakkab formulalarsiz."},pdf:{ru:"books/eco-macro.ru.pdf",uz:"books/eco-macro.uz.pdf"},chapters:[{title:{ru:"ВВП: мера экономики",uz:"YaIM: iqtisodiyot o'lchovi"},content:{ru:["Валовой внутренний продукт (ВВП) — рыночная стоимость всех конечных товаров и услуг, произведённых в стране за год. Это главный показатель размера экономики.","ВВП можно посчитать тремя способами: по расходам (потребление, инвестиции, государственные расходы и чистый экспорт), по доходам и по добавленной стоимости. При правильном расчёте все три способа дают одинаковый результат.","Чтобы сравнивать уровень жизни, используют ВВП на душу населения, а чтобы убрать влияние роста цен — реальный ВВП, рассчитанный в постоянных ценах."],uz:["Yalpi ichki mahsulot (YaIM) — mamlakatda bir yil davomida ishlab chiqarilgan barcha yakuniy tovar va xizmatlarning bozor qiymati. Bu iqtisodiyot hajmining asosiy ko'rsatkichidir.","YaIMni uch usulda hisoblash mumkin: xarajatlar bo'yicha (iste'mol, investitsiyalar, davlat xarajatlari va sof eksport), daromadlar bo'yicha va qo'shilgan qiymat bo'yicha. To'g'ri hisoblanganda uchala usul bir xil natija beradi.","Turmush darajasini solishtirish uchun aholi jon boshiga YaIM, narxlar o'sishi ta'sirini chiqarib tashlash uchun esa doimiy narxlarda hisoblangan real YaIM qo'llaniladi."]}},{title:{ru:"Занятость и безработица",uz:"Bandlik va ishsizlik"},content:{ru:["Безработным считается человек, который не имеет работы, ищет её и готов приступить. Уровень безработицы — доля безработных среди всей рабочей силы.","Экономисты выделяют фрикционную безработицу (поиск нового места), структурную (несоответствие навыков требованиям рынка) и циклическую, которая растёт во время спадов.","Полное отсутствие безработицы невозможно: людям всегда нужно время, чтобы сменить работу. Поэтому задача экономической политики — не обнулить её, а снизить до естественного уровня."],uz:["Ishsiz deb ishi yo'q, ish qidirayotgan va ishga kirishishga tayyor bo'lgan shaxs hisoblanadi. Ishsizlik darajasi — butun ishchi kuchi ichida ishsizlarning ulushi.","Iqtisodchilar friksion ishsizlik (yangi ish joyini qidirish), tarkibiy ishsizlik (ko'nikmalarning bozor talablariga mos kelmasligi) va tanazzul davrida o'sadigan tsiklik ishsizlikni ajratadi.","Ishsizlikning umuman bo'lmasligi mumkin emas: odamlarga ishni almashtirish uchun doimo vaqt kerak. Shuning uchun iqtisodiy siyosatning vazifasi uni nolga tushirish emas, balki tabiiy darajagacha kamaytirishdir."]}},{title:{ru:"Центральный банк и ставка",uz:"Markaziy bank va foiz stavkasi"},content:{ru:["Центральный банк отвечает за стабильность национальной валюты. Его главный инструмент — ключевая ставка, по которой он кредитует коммерческие банки.","Когда ставка повышается, кредиты дорожают, люди меньше занимают и больше сберегают — спрос и инфляция замедляются. Снижение ставки, наоборот, стимулирует займы, инвестиции и потребление.","Решения центрального банка действуют с задержкой в несколько кварталов, поэтому регулятор ориентируется на прогнозы, а не только на текущие данные."],uz:["Markaziy bank milliy valyutaning barqarorligi uchun javob beradi. Uning asosiy vositasi — tijorat banklariga kredit beriladigan asosiy stavka.","Stavka oshirilganda kreditlar qimmatlashadi, odamlar kamroq qarz olib, ko'proq jamg'aradi — talab va inflyatsiya sekinlashadi. Stavkaning pasaytirilishi esa, aksincha, qarz olish, investitsiya va iste'molni rag'batlantiradi.","Markaziy bank qarorlari bir necha chorak kechikish bilan ta'sir qiladi, shuning uchun regulyator faqat joriy ma'lumotlarga emas, prognozlarga ham tayanadi."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"eco-fin",genre:"economics",subjects:["finance"],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Финансовая грамотность",uz:"Moliyaviy savodxonlik"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Бюджет, сбережения, сложный процент и разумное отношение к кредитам.",uz:"Byudjet, jamg'arma, murakkab foiz va kreditlarga oqilona munosabat."},pdf:{ru:"books/eco-fin.ru.pdf",uz:"books/eco-fin.uz.pdf"},chapters:[{title:{ru:"Личный бюджет",uz:"Shaxsiy byudjet"},content:{ru:["Личный бюджет — план доходов и расходов на месяц. Он помогает понять, куда уходят деньги, и принимать решения осознанно.","Популярное правило «50/30/20»: половина дохода — на обязательные расходы, 30% — на желания, 20% — на сбережения и погашение долгов. Пропорции можно менять, главное — записывать траты.","Начните с простого: в течение месяца фиксируйте все покупки, затем разделите их на категории. Уже через несколько недель станет видно, на чём можно экономить без потери качества жизни."],uz:["Shaxsiy byudjet — bir oylik daromad va xarajatlar rejasi. U pul qayerga ketayotganini tushunishga va ongli qarorlar qabul qilishga yordam beradi.","Mashhur «50/30/20» qoidasi: daromadning yarmi — majburiy xarajatlarga, 30% — istaklarga, 20% — jamg'arma va qarzlarni to'lashga. Nisbatlarni o'zgartirish mumkin, eng muhimi — xarajatlarni yozib borish.","Oddiydan boshlang: bir oy davomida barcha xaridlarni qayd eting, so'ngra ularni toifalarga ajrating. Bir necha haftadan so'ng hayot sifatini yo'qotmasdan nimani tejash mumkinligi ko'rinadi."]}},{title:{ru:"Сбережения и сложный процент",uz:"Jamg'arma va murakkab foiz"},content:{ru:["Сложный процент — это начисление процентов не только на исходную сумму, но и на уже накопленные проценты. Со временем рост ускоряется, как снежный ком.","Пример: 1 000 000 сумов под 10% годовых через год превратятся в 1 100 000, а через десять лет при ежегодной капитализации — примерно в 2 594 000.","Главные союзники сбережений — время и регулярность. Небольшие, но постоянные взносы, начатые рано, часто дают больший результат, чем крупные суммы, отложенные поздно."],uz:["Murakkab foiz — foizlarning nafaqat dastlabki summaga, balki allaqachon to'plangan foizlarga ham hisoblanishi. Vaqt o'tishi bilan o'sish qor uyumi kabi tezlashadi.","Misol: yillik 10% bilan qo'yilgan 1 000 000 so'm bir yildan keyin 1 100 000 so'mga, har yili kapitallashtirilsa, o'n yildan keyin esa taxminan 2 594 000 so'mga aylanadi.","Jamg'armaning asosiy ittifoqchilari — vaqt va muntazamlik. Erta boshlangan kichik, ammo doimiy badallar ko'pincha kech jamg'arilgan katta summalardan ko'ra yaxshiroq natija beradi."]}},{title:{ru:"Кредиты и риски",uz:"Kreditlar va xavflar"},content:{ru:["Кредит позволяет получить вещь сегодня, но заплатить за неё больше в будущем. Перед оформлением важно смотреть на полную стоимость кредита, а не только на размер ежемесячного платежа.","Безопасная долговая нагрузка — когда платежи по всем кредитам не превышают примерно трети дохода. Если больше, любая непредвиденная трата может привести к просрочке.","Остерегайтесь мошенников: банк никогда не просит сообщить код из СМС или пароль. При малейшем сомнении положите трубку и перезвоните в банк по официальному номеру."],uz:["Kredit narsani bugun olish imkonini beradi, ammo kelajakda uning uchun ko'proq to'lashga to'g'ri keladi. Rasmiylashtirishdan oldin faqat oylik to'lov miqdoriga emas, kreditning to'liq qiymatiga qarash muhim.","Xavfsiz qarz yuki — barcha kreditlar bo'yicha to'lovlar daromadning taxminan uchdan biridan oshmaganda. Agar ko'proq bo'lsa, har qanday kutilmagan xarajat to'lovning kechikishiga olib kelishi mumkin.","Firibgarlardan ehtiyot bo'ling: bank hech qachon SMS kodi yoki parolni so'ramaydi. Ozgina shubha tug'ilsa, go'shakni qo'ying va bankka rasmiy raqam orqali qayta qo'ng'iroq qiling."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"inf-prog",genre:"programming",subjects:["python"],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Введение в программирование",uz:"Dasturlashga kirish"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Алгоритмы, переменные, условия и циклы с примерами на Python.",uz:"Python misollarida algoritmlar, o'zgaruvchilar, shartlar va sikllar."},pdf:{ru:"books/inf-prog.ru.pdf",uz:"books/inf-prog.uz.pdf"},chapters:[{title:{ru:"Что такое алгоритм",uz:"Algoritm nima"},content:{ru:["Алгоритм — это точная последовательность шагов, которая приводит к решению задачи. Рецепт блюда, маршрут до университета или инструкция к прибору — тоже алгоритмы.","Хороший алгоритм конечен (завершается), определён (каждый шаг понятен однозначно) и результативен (даёт ответ). Программа — это алгоритм, записанный на языке, понятном компьютеру.","Прежде чем писать код, полезно описать решение словами или блок-схемой. Так проще найти ошибки в логике, пока их исправление ещё ничего не стоит."],uz:["Algoritm — masalani yechishga olib keladigan qadamlarning aniq ketma-ketligi. Taom retsepti, universitetgacha bo'lgan yo'l yoki qurilma yo'riqnomasi ham algoritmdir.","Yaxshi algoritm chekli (tugaydi), aniq (har bir qadam bir ma'noda tushuniladi) va natijali (javob beradi) bo'ladi. Dastur — kompyuter tushunadigan tilda yozilgan algoritm.","Kod yozishdan oldin yechimni so'zlar yoki blok-sxema bilan tasvirlash foydali. Shunda mantiqdagi xatolarni ularni tuzatish hali arzon bo'lgan paytda topish osonroq."]}},{title:{ru:"Переменные и типы данных",uz:"O'zgaruvchilar va ma'lumot turlari"},content:{ru:["Переменная — это именованная ячейка памяти, в которой хранится значение. У каждого значения есть тип: целое число, дробное число, строка текста или логическое значение «истина/ложь».",{code:`name = "Алия"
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
    return -1`},"Xuddi shu «teng ikkiga bo'lish» tamoyilidan odamlar qog'oz lug'atdan so'z qidirganda beixtiyor foydalanadi."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"inf-net",genre:"programming",subjects:["computer networks"],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Компьютерные сети и интернет",uz:"Kompyuter tarmoqlari va internet"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Как устроен интернет: пакеты, IP, DNS, HTTP и безопасность.",uz:"Internet qanday ishlaydi: paketlar, IP, DNS, HTTP va xavfsizlik."},pdf:{ru:"books/inf-net.ru.pdf",uz:"books/inf-net.uz.pdf"},chapters:[{title:{ru:"Как устроен интернет",uz:"Internet qanday tuzilgan"},content:{ru:["Интернет — это сеть сетей: миллионы локальных сетей соединены между собой через провайдеров и магистральные каналы, включая подводные оптические кабели.","Данные передаются небольшими порциями — пакетами. Каждый пакет может пройти своим маршрутом, а на стороне получателя они снова собираются в исходное сообщение.","Правила обмена данными называются протоколами. Базовый набор протоколов интернета — TCP/IP: IP отвечает за адресацию и маршрутизацию, TCP — за надёжную доставку."],uz:["Internet — tarmoqlar tarmog'i: millionlab lokal tarmoqlar provayderlar va magistral kanallar, jumladan suv osti optik kabellari orqali o'zaro bog'langan.","Ma'lumotlar kichik qismlarda — paketlarda uzatiladi. Har bir paket o'z yo'nalishi bo'yicha o'tishi mumkin, qabul qiluvchi tomonda esa ular yana dastlabki xabarga yig'iladi.","Ma'lumot almashish qoidalari protokollar deb ataladi. Internetning asosiy protokollar to'plami — TCP/IP: IP manzillash va marshrutlash uchun, TCP esa ishonchli yetkazib berish uchun javob beradi."]}},{title:{ru:"IP-адреса и DNS",uz:"IP-manzillar va DNS"},content:{ru:["У каждого устройства в сети есть IP-адрес, например 93.184.216.34. Людям трудно запоминать такие числа, поэтому придумали доменные имена.","DNS — «телефонная книга» интернета. Когда вы вводите адрес сайта, браузер спрашивает у DNS-сервера соответствующий IP-адрес и только затем подключается к серверу.","Из-за нехватки адресов старого формата IPv4 (их около 4,3 млрд) постепенно внедряется IPv6, где количество адресов практически неограниченно."],uz:["Tarmoqdagi har bir qurilmaning IP-manzili bor, masalan 93.184.216.34. Odamlar uchun bunday raqamlarni eslab qolish qiyin, shuning uchun domen nomlari o'ylab topilgan.","DNS — internetning «telefon kitobi». Sayt manzilini kiritganingizda brauzer DNS-serverdan tegishli IP-manzilni so'raydi va shundan keyingina serverga ulanadi.","Eski IPv4 formatidagi manzillar (taxminan 4,3 mlrd) yetishmagani sababli manzillar soni amalda cheksiz bo'lgan IPv6 bosqichma-bosqich joriy etilmoqda."]}},{title:{ru:"HTTP и безопасность",uz:"HTTP va xavfsizlik"},content:{ru:["Браузер и сервер общаются по протоколу HTTP: браузер отправляет запрос, сервер возвращает ответ с кодом состояния — например, 200 (успех) или 404 (страница не найдена).","HTTPS — защищённая версия HTTP. Данные шифруются, поэтому посторонний не сможет прочитать пароль или номер карты при передаче. Значок замка в адресной строке говорит о защищённом соединении.","Базовые правила цифровой гигиены: уникальные пароли, двухфакторная аутентификация, своевременное обновление программ и осторожность с подозрительными ссылками."],uz:["Brauzer va server HTTP protokoli orqali muloqot qiladi: brauzer so'rov yuboradi, server esa holat kodi bilan javob qaytaradi — masalan, 200 (muvaffaqiyat) yoki 404 (sahifa topilmadi).","HTTPS — HTTPning himoyalangan versiyasi. Ma'lumotlar shifrlanadi, shuning uchun begona shaxs uzatish paytida parol yoki karta raqamini o'qiy olmaydi. Manzil satridagi qulf belgisi himoyalangan ulanishdan dalolat beradi.","Raqamli gigiyenaning asosiy qoidalari: takrorlanmas parollar, ikki bosqichli autentifikatsiya, dasturlarni o'z vaqtida yangilash va shubhali havolalarga ehtiyotkorlik."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"law-theory",genre:"law",subjects:[],level:"beg",year:2026,languages:["rus","uzb"],title:{ru:"Теория государства и права",uz:"Davlat va huquq nazariyasi"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Понятие права, нормы, источники и правоотношения.",uz:"Huquq tushunchasi, normalar, manbalar va huquqiy munosabatlar."},pdf:{ru:"books/law-theory.ru.pdf",uz:"books/law-theory.uz.pdf"},chapters:[{title:{ru:"Понятие и признаки права",uz:"Huquq tushunchasi va belgilari"},content:{ru:["Право — система общеобязательных правил поведения, установленных или санкционированных государством и обеспеченных его защитой. Оно регулирует наиболее важные общественные отношения.","Признаки права: нормативность (общие правила для неопределённого круга лиц), формальная определённость (закрепление в официальных источниках), системность и государственная обеспеченность.","Право отличается от морали: моральные нормы держатся на совести и общественном мнении, а правовые — на возможности государственного принуждения."],uz:["Huquq — davlat tomonidan o'rnatilgan yoki ruxsat etilgan va uning himoyasi bilan ta'minlangan umummajburiy xulq-atvor qoidalari tizimi. U eng muhim ijtimoiy munosabatlarni tartibga soladi.","Huquq belgilari: normativlik (noaniq doiradagi shaxslar uchun umumiy qoidalar), rasmiy aniqlik (rasmiy manbalarda mustahkamlanganlik), tizimlilik va davlat tomonidan ta'minlanganlik.","Huquq axloqdan farq qiladi: axloqiy normalar vijdon va jamoatchilik fikriga tayanadi, huquqiy normalar esa davlat majburlovi imkoniyatiga asoslanadi."]}},{title:{ru:"Норма права и источники",uz:"Huquq normasi va manbalari"},content:{ru:["Норма права обычно состоит из трёх элементов: гипотезы (условия применения), диспозиции (самого правила поведения) и санкции (последствий нарушения).","Основные источники права: нормативный правовой акт (закон, указ, постановление), правовой обычай, судебный прецедент и нормативный договор. В странах романо-германской правовой семьи главным источником является закон.","Нормативные акты образуют иерархию: на вершине — конституция, ниже — законы, затем подзаконные акты. Нижестоящий акт не может противоречить вышестоящему."],uz:["Huquq normasi odatda uchta elementdan iborat: gipoteza (qo'llash shartlari), dispozitsiya (xulq-atvor qoidasining o'zi) va sanksiya (buzilish oqibatlari).","Huquqning asosiy manbalari: normativ-huquqiy hujjat (qonun, farmon, qaror), huquqiy odat, sud pretsedenti va normativ shartnoma. Roman-german huquq oilasiga mansub mamlakatlarda asosiy manba qonun hisoblanadi.","Normativ hujjatlar ierarxiyani tashkil etadi: eng yuqorida — konstitutsiya, undan pastda — qonunlar, so'ngra qonunosti hujjatlari. Quyi hujjat yuqori hujjatga zid bo'lishi mumkin emas."]}},{title:{ru:"Правоотношения",uz:"Huquqiy munosabatlar"},content:{ru:["Правоотношение — общественная связь, урегулированная нормой права, в которой стороны обладают взаимными правами и обязанностями.","Его структура: субъекты (физические и юридические лица, государство), объект (то, ради чего возникает отношение, — вещь, услуга, нематериальное благо) и содержание (права и обязанности сторон).","Правоотношения возникают, изменяются и прекращаются на основании юридических фактов — событий (например, рождения человека) и действий (например, заключения договора)."],uz:["Huquqiy munosabat — huquq normasi bilan tartibga solingan, tomonlar o'zaro huquq va majburiyatlarga ega bo'lgan ijtimoiy aloqa.","Uning tuzilishi: subyektlar (jismoniy va yuridik shaxslar, davlat), obyekt (munosabat nima uchun yuzaga kelsa — narsa, xizmat, nomoddiy ne'mat) va mazmun (tomonlarning huquq va majburiyatlari).","Huquqiy munosabatlar yuridik faktlar — hodisalar (masalan, insonning tug'ilishi) va harakatlar (masalan, shartnoma tuzish) asosida vujudga keladi, o'zgaradi va tugaydi."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"law-const",genre:"law",subjects:["constitutional law"],level:"mid",year:2026,languages:["rus","uzb"],title:{ru:"Конституционное право",uz:"Konstitutsiyaviy huquq"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Конституция, права человека и разделение властей.",uz:"Konstitutsiya, inson huquqlari va hokimiyatlar bo'linishi."},pdf:{ru:"books/law-const.ru.pdf",uz:"books/law-const.uz.pdf"},chapters:[{title:{ru:"Конституция — основной закон",uz:"Konstitutsiya — asosiy qonun"},content:{ru:["Конституция — основной закон государства, обладающий высшей юридической силой. Она закрепляет основы конституционного строя, права и свободы человека, устройство государственной власти.","Особенности конституции: верховенство, прямое действие и особый, усложнённый порядок изменения. Все остальные законы должны ей соответствовать.","Соблюдение конституции обеспечивают органы конституционного контроля — конституционные суды, которые проверяют законы на соответствие основному закону."],uz:["Konstitutsiya — eng oliy yuridik kuchga ega bo'lgan davlatning asosiy qonuni. U konstitutsiyaviy tuzum asoslarini, inson huquq va erkinliklarini, davlat hokimiyatining tuzilishini mustahkamlaydi.","Konstitutsiyaning xususiyatlari: ustunlik, to'g'ridan-to'g'ri amal qilish va alohida, murakkablashtirilgan o'zgartirish tartibi. Boshqa barcha qonunlar unga mos bo'lishi kerak.","Konstitutsiyaga rioya etilishini konstitutsiyaviy nazorat organlari — qonunlarning asosiy qonunga muvofiqligini tekshiradigan konstitutsiyaviy sudlar ta'minlaydi."]}},{title:{ru:"Права и свободы человека",uz:"Inson huquqlari va erkinliklari"},content:{ru:["Права человека принято делить на личные (право на жизнь, свободу, неприкосновенность), политические (избирательное право, свобода объединений), социально-экономические (право на труд, образование, охрану здоровья) и культурные.","Основные права неотчуждаемы и принадлежат каждому от рождения. Государство обязано их признавать, соблюдать и защищать.","Осуществление прав одного человека не должно нарушать права и свободы других. Ограничения допускаются только законом и лишь в той мере, в какой это необходимо для защиты конституционно значимых ценностей."],uz:["Inson huquqlari odatda shaxsiy (yashash, erkinlik, daxlsizlik huquqi), siyosiy (saylov huquqi, birlashmalar erkinligi), ijtimoiy-iqtisodiy (mehnat, ta'lim, sog'liqni saqlash huquqi) va madaniy huquqlarga bo'linadi.","Asosiy huquqlar ajralmas bo'lib, tug'ilganidan boshlab har kimga tegishli. Davlat ularni tan olishi, ularga rioya qilishi va ularni himoya qilishi shart.","Bir insonning huquqlarini amalga oshirish boshqalarning huquq va erkinliklarini buzmasligi kerak. Cheklovlarga faqat qonun bilan va konstitutsiyaviy ahamiyatga ega qadriyatlarni himoya qilish uchun zarur bo'lgan darajadagina yo'l qo'yiladi."]}},{title:{ru:"Разделение властей",uz:"Hokimiyatlar bo'linishi"},content:{ru:["Принцип разделения властей предполагает, что государственная власть делится на законодательную, исполнительную и судебную. Эту идею детально обосновал французский мыслитель Шарль Монтескьё в XVIII веке.","Законодательная власть принимает законы, исполнительная организует их исполнение, судебная разрешает споры и защищает права.","Ветви власти самостоятельны, но взаимно контролируют друг друга — это система «сдержек и противовесов», которая препятствует концентрации власти в одних руках."],uz:["Hokimiyatlar bo'linishi tamoyili davlat hokimiyati qonun chiqaruvchi, ijro etuvchi va sud hokimiyatlariga bo'linishini nazarda tutadi. Bu g'oyani XVIII asrda fransuz mutafakkiri Sharl Monteskyo batafsil asoslab bergan.","Qonun chiqaruvchi hokimiyat qonunlar qabul qiladi, ijro etuvchi hokimiyat ularning ijrosini tashkil etadi, sud hokimiyati esa nizolarni hal qiladi va huquqlarni himoya qiladi.","Hokimiyat tarmoqlari mustaqil, ammo bir-birini o'zaro nazorat qiladi — bu hokimiyatning bir qo'lda to'planishiga yo'l qo'ymaydigan «tiyib turish va muvozanatlar» tizimidir."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"law-civil",genre:"law",subjects:["civil law"],level:"mid",year:2026,languages:["rus","uzb"],title:{ru:"Основы гражданского права",uz:"Fuqarolik huquqi asoslari"},author:{ru:"Редакция электронной библиотеки",uz:"Elektron kutubxona tahririyati"},description:{ru:"Субъекты гражданского права, договор и право собственности.",uz:"Fuqarolik huquqi subyektlari, shartnoma va mulk huquqi."},pdf:{ru:"books/law-civil.ru.pdf",uz:"books/law-civil.uz.pdf"},chapters:[{title:{ru:"Субъекты гражданского права",uz:"Fuqarolik huquqi subyektlari"},content:{ru:["Участниками гражданских отношений являются физические лица (граждане), юридические лица (организации) и публично-правовые образования.","Правоспособность — способность иметь права и обязанности — возникает у гражданина с рождения. Дееспособность — способность своими действиями приобретать и осуществлять права — в полном объёме обычно наступает с 18 лет.","Юридическое лицо имеет обособленное имущество, отвечает им по своим обязательствам и может от своего имени выступать в суде."],uz:["Fuqarolik munosabatlarining ishtirokchilari jismoniy shaxslar (fuqarolar), yuridik shaxslar (tashkilotlar) va ommaviy-huquqiy tuzilmalardir.","Huquq layoqati — huquq va majburiyatlarga ega bo'lish qobiliyati — fuqaroda tug'ilgan paytdan boshlab vujudga keladi. Muomala layoqati — o'z harakatlari bilan huquqlarni egallash va amalga oshirish qobiliyati — to'liq hajmda odatda 18 yoshdan boshlanadi.","Yuridik shaxs alohida mol-mulkka ega bo'ladi, o'z majburiyatlari bo'yicha shu mol-mulk bilan javob beradi va sudda o'z nomidan ishtirok eta oladi."]}},{title:{ru:"Гражданско-правовой договор",uz:"Fuqarolik-huquqiy shartnoma"},content:{ru:["Договор — соглашение двух или более лиц об установлении, изменении или прекращении гражданских прав и обязанностей. Это главный инструмент имущественного оборота.","Договор считается заключённым, когда стороны достигли согласия по всем существенным условиям, прежде всего о предмете. Для некоторых договоров закон требует письменной или нотариальной формы.","Ключевой принцип — свобода договора: стороны сами решают, заключать ли договор, с кем и на каких условиях, но в рамках закона."],uz:["Shartnoma — ikki yoki undan ortiq shaxsning fuqarolik huquq va majburiyatlarini belgilash, o'zgartirish yoki bekor qilish to'g'risidagi kelishuvi. Bu mulkiy muomalaning asosiy vositasidir.","Tomonlar barcha muhim shartlar, eng avvalo shartnoma predmeti bo'yicha kelishuvga erishganda shartnoma tuzilgan hisoblanadi. Ayrim shartnomalar uchun qonun yozma yoki notarial shaklni talab qiladi.","Asosiy tamoyil — shartnoma erkinligi: tomonlar shartnoma tuzish-tuzmaslikni, kim bilan va qanday shartlarda tuzishni o'zlari hal qiladi, biroq qonun doirasida."]}},{title:{ru:"Право собственности",uz:"Mulk huquqi"},content:{ru:["Право собственности включает три правомочия: владение (фактическое обладание вещью), пользование (извлечение её полезных свойств) и распоряжение (определение юридической судьбы вещи — продажа, дарение, завещание).","Собственник может защищать своё право с помощью виндикационного иска (истребование вещи из чужого незаконного владения) и негаторного иска (устранение нарушений, не связанных с лишением владения).","Право собственности не абсолютно: собственник не должен нарушать права других лиц и требования закона, например экологические и градостроительные нормы."],uz:["Mulk huquqi uchta vakolatni o'z ichiga oladi: egalik qilish (narsaga amalda ega bo'lish), foydalanish (uning foydali xususiyatlarini olish) va tasarruf etish (narsaning yuridik taqdirini belgilash — sotish, hadya qilish, vasiyat qilish).","Mulkdor o'z huquqini vindikatsion da'vo (narsani o'zganing g'ayriqonuniy egaligidan talab qilib olish) va negator da'vo (egalikdan mahrum qilish bilan bog'liq bo'lmagan buzilishlarni bartaraf etish) yordamida himoya qilishi mumkin.","Mulk huquqi mutlaq emas: mulkdor boshqa shaxslarning huquqlarini va qonun talablarini, masalan, ekologik va shaharsozlik normalarini buzmasligi kerak."]}}],format:"text",type:"guide",publisher:"Редакция электронной библиотеки"},{id:"insurance-chernova-t1",genre:"economics",type:"textbook",year:2010,languages:["rus"],subjects:["insurance","finance"],title:{ru:"Страхование: экономика, организация, управление. Том 1",uz:"Sug'urta: iqtisodiyot, tashkil etish, boshqaruv. 1-jild"},author:{ru:"Под ред. Г. В. Черновой",uz:"G. V. Chernova tahriri ostida"},publisher:"Экономика · Учебники экономического факультета СПбГУ",description:{ru:"Учебник экономического факультета СПбГУ о сущности страхования, страховании как методе управления риском, классификации страховой деятельности, страховом продукте, договоре страхования и структуре страхового рынка.",uz:"SPbDU iqtisodiyot fakulteti darsligi: sug'urtaning mohiyati, xavfni boshqarish usuli sifatida sug'urta, sug'urta faoliyati tasnifi, sug'urta mahsuloti, sug'urta shartnomasi va sug'urta bozori tuzilmasi."},format:"pdf",pdf:"books/pdf/insurance-chernova-t1.pdf",cover:"books/covers/insurance-chernova-t1.jpg",pagesDir:"books/pages/insurance-chernova-t1",pageCount:11,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"history-economic-thought",genre:"economics",type:"textbook",year:2014,languages:["rus"],subjects:["economic history"],title:{ru:"История экономических учений",uz:"Iqtisodiy ta'limotlar tarixi"},author:{ru:"И. А. Благих, А. Н. Дубянский; под ред. А. Н. Дубянского",uz:"I. A. Blagix, A. N. Dubyanskiy; A. N. Dubyanskiy tahriri ostida"},publisher:"Юрайт, Москва · Учебник для академического бакалавриата",description:{ru:"Учебник СПбГУ, допущенный для студентов экономических направлений: развитие экономической мысли от философов древности до первых научных школ, классическая политэкономия, марксизм и экономические учения XIX–XX веков.",uz:"Iqtisodiy yo'nalish talabalari uchun SPbDU darsligi: qadimgi faylasuflardan birinchi ilmiy maktablargacha iqtisodiy fikr rivoji, klassik siyosiy iqtisod, marksizm va XIX–XX asrlar iqtisodiy ta'limotlari."},format:"pdf",pdf:"books/pdf/history-economic-thought.pdf",cover:"books/covers/history-economic-thought.jpg",pagesDir:"books/pages/history-economic-thought",pageCount:7,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"internationales-marketing",genre:"economics",type:"textbook",year:null,languages:["ger","eng"],subjects:["marketing","management"],title:{ru:"Internationales Marketing in Transformationsländern",uz:"Internationales Marketing in Transformationsländern"},author:{ru:"Kerstin Pezoldt, Alexandra Koval (при участии С. Сутырина, О. Трофименко, Л. Поповой)",uz:"Kerstin Pezoldt, Alexandra Koval (S. Sutyrin, O. Trofimenko, L. Popova ishtirokida)"},publisher:"UVK Verlag, München · utb.",description:{ru:"Немецкоязычный учебник по международному маркетингу в странах с переходной экономикой (часть глав на английском): основы международного маркетинга, цифровизация, теория трансформации, анализ рынков и маркетинговые стратегии.",uz:"O'tish iqtisodiyotidagi mamlakatlarda xalqaro marketing bo'yicha nemis tilidagi darslik (ayrim boblar ingliz tilida): xalqaro marketing asoslari, raqamlashtirish, transformatsiya nazariyasi, bozor tahlili va marketing strategiyalari."},format:"pdf",pdf:"books/pdf/internationales-marketing.pdf",cover:"books/covers/internationales-marketing.jpg",pagesDir:"books/pages/internationales-marketing",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"peregovory-s-monstrami",genre:"economics",type:"business",year:null,languages:["rus"],subjects:["management"],title:{ru:"Переговоры с монстрами. Как договориться с сильными мира сего",uz:"Kuchlilar bilan muzokaralar: dunyoning qudratli kishilari bilan qanday kelishish mumkin"},author:{ru:"Игорь Рызов",uz:"Igor Rizov"},publisher:"Кремлёвская школа переговоров",description:{ru:"Деловая книга эксперта по переговорам о том, как договариваться с теми, кто сильнее: давление, манипуляции и способы сохранить свою позицию. В фрагменте — обложка и список литературы.",uz:"Muzokaralar bo'yicha ekspertning o'zidan kuchliroq tomon bilan kelishish, bosim va manipulyatsiyalarga qarshi turish haqidagi biznes kitobi. Parchada — muqova va adabiyotlar ro'yxati."},format:"pdf",pdf:"books/pdf/peregovory-s-monstrami.pdf",cover:"books/covers/peregovory-s-monstrami.jpg",pagesDir:"books/pages/peregovory-s-monstrami",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"ponyat-uzbekistan",genre:"economics",type:"popular",year:2026,languages:["rus"],subjects:["society"],title:{ru:"Понять Узбекистан. Записки странствующих социологов",uz:"O'zbekistonni tushunish. Sayohatchi sotsiologlar qaydlari"},author:{ru:"Сергей Борисов, Юлия Юшкова-Борисова",uz:"Sergey Borisov, Yuliya Yushkova-Borisova"},publisher:"Москва",description:{ru:"Социологические записки об Узбекистане: история государственности, внутреннее разнообразие страны, ценности, базар и экономика повседневности, ремёсла и традиции. Книга отнесена к разделу «Экономика» как исследование общества и хозяйственной жизни страны.",uz:"O'zbekiston haqida sotsiologik qaydlar: davlatchilik tarixi, mamlakatning ichki xilma-xilligi, qadriyatlar, bozor va kundalik iqtisodiyot, hunarmandchilik va an'analar. Kitob jamiyat va xo'jalik hayoti tadqiqoti sifatida «Iqtisodiyot» bo'limiga kiritilgan."},format:"pdf",pdf:"books/pdf/ponyat-uzbekistan.pdf",cover:"books/covers/ponyat-uzbekistan.jpg",pagesDir:"books/pages/ponyat-uzbekistan",pageCount:6,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"electronic-document-systems",genre:"programming",type:"textbook",year:null,languages:["rus"],subjects:["management information systems","information technology"],title:{ru:"Системы электронного документооборота",uz:"Elektron hujjat aylanishi tizimlari"},author:{ru:"А. А. Мусалиев, Б. А. Бегалов, Е. А. Мохова",uz:"A. A. Musaliyev, B. A. Begalov, Ye. A. Moxova"},publisher:"Ташкентский государственный экономический университет, Ташкент",description:{ru:"Учебное пособие о концепции и технологиях систем электронного документооборота (СЭД): классификация и свойства СЭД, ECM-системы, анализ мирового и российского рынка, выбор и внедрение СЭД, электронный документооборот в государственном управлении.",uz:"Elektron hujjat aylanishi tizimlari (EHAT) konsepsiyasi va texnologiyalari haqida o'quv qo'llanma: EHAT tasnifi va xususiyatlari, ECM-tizimlar, jahon va Rossiya bozori tahlili, EHATni tanlash va joriy etish, davlat boshqaruvida elektron hujjat aylanishi."},format:"pdf",pdf:"books/pdf/electronic-document-systems.pdf",cover:"books/covers/electronic-document-systems.jpg",pagesDir:"books/pages/electronic-document-systems",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"digital-strategy",genre:"programming",type:"textbook",year:2024,languages:["uzb"],subjects:["management information systems","information technology"],title:{ru:"Рақамли стратегия ва ахборот тизимлари (Цифровая стратегия и информационные системы)",uz:"Raqamli strategiya va axborot tizimlari"},author:{ru:"Б. А. Бегалов, Р. А. Дадабаева",uz:"B. A. Begalov, R. A. Dadabayeva"},publisher:"Oltin qalam nashriyoti, Тошкент · ТДИУ",description:{ru:"Учебник на узбекском языке для магистрантов специальности «Цифровая экономика»: бизнес-модели и конкурентные стратегии, информационные системы в организации, электронный бизнес, управление ИТ-проектами и цифровая трансформация.",uz:"«Raqamli iqtisodiyot» mutaxassisligi magistrlari uchun darslik: biznes-modellar va raqobatbardosh strategiyalar, tashkilotda axborot tizimlari, elektron biznes, AT loyihalarini boshqarish va raqamli transformatsiya."},format:"pdf",pdf:"books/pdf/digital-strategy.pdf",cover:"books/covers/digital-strategy.jpg",pagesDir:"books/pages/digital-strategy",pageCount:5,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"pravovedenie-67-4",genre:"law",type:"journal",year:2023,languages:["rus","eng"],subjects:["comparative law","constitutional law","civil law"],title:{ru:"Правоведение. Т. 67, № 4 (2023)",uz:"Pravovedeniye. 67-jild, 4-son (2023)"},author:{ru:"Научно-теоретический журнал СПбГУ",uz:"SPbDU ilmiy-nazariy jurnali"},publisher:"Санкт-Петербургский государственный университет",description:{ru:"Выпуск «Comparemus!» памяти профессора Г. Креспи Регицци: конституционное регулирование интернет-платформ в США, развитие российского административного права, реестры недвижимости Германии и России, санкции и договорные обязательства.",uz:"Professor G. Krespi Regitstsi xotirasiga bag'ishlangan «Comparemus!» soni: AQShda internet-platformalarni konstitutsiyaviy tartibga solish, Rossiya ma'muriy huquqi, Germaniya va Rossiya ko'chmas mulk reyestrlari, sanksiyalar va shartnoma majburiyatlari."},format:"pdf",pdf:"books/pdf/pravovedenie-67-4.pdf",cover:"books/covers/pravovedenie-67-4.jpg",pagesDir:"books/pages/pravovedenie-67-4",pageCount:2,ratios:[1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"pravovedenie-67-1",genre:"law",type:"journal",year:2023,languages:["rus","eng"],subjects:["comparative law","civil law","criminal law"],title:{ru:"Правоведение. Т. 67, № 1 (2023)",uz:"Pravovedeniye. 67-jild, 1-son (2023)"},author:{ru:"Научно-теоретический журнал СПбГУ",uz:"SPbDU ilmiy-nazariy jurnali"},publisher:"Санкт-Петербургский государственный университет",description:{ru:"Тематический выпуск «Смешанные юрисдикции. Часть I»: право Луизианы, Квебека и Шотландии, трасты, доктрина заблуждения, отпадение цели договора.",uz:"«Aralash yurisdiksiyalar. I qism» mavzuli soni: Luiziana, Kvebek va Shotlandiya huquqi, trastlar, adashish doktrinasi, shartnoma maqsadining yo'qolishi."},format:"pdf",pdf:"books/pdf/pravovedenie-67-1.pdf",cover:"books/covers/pravovedenie-67-1.jpg",pagesDir:"books/pages/pravovedenie-67-1",pageCount:2,ratios:[1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"pravovedenie-66-3",genre:"law",type:"journal",year:2022,languages:["rus","eng"],subjects:["comparative law","civil law"],title:{ru:"Правоведение. Т. 66, № 3 (2022)",uz:"Pravovedeniye. 66-jild, 3-son (2022)"},author:{ru:"Научно-теоретический журнал СПбГУ",uz:"SPbDU ilmiy-nazariy jurnali"},publisher:"Санкт-Петербургский государственный университет",description:{ru:"Выпуск о праве Республики Корея: семейное право, общая собственность, аренда «чонсе», наследование, внедоговорная ответственность в двух Кореях, ипотека морских судов.",uz:"Koreya Respublikasi huquqiga bag'ishlangan son: oila huquqi, umumiy mulk, «chonse» ijarasi, meros, ikki Koreyada shartnomadan tashqari javobgarlik, dengiz kemalari ipotekasi."},format:"pdf",pdf:"books/pdf/pravovedenie-66-3.pdf",cover:"books/covers/pravovedenie-66-3.jpg",pagesDir:"books/pages/pravovedenie-66-3",pageCount:2,ratios:[1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"pravovedenie-66-2",genre:"law",type:"journal",year:2022,languages:["rus","eng"],subjects:["comparative law","civil law"],title:{ru:"Правоведение. Т. 66, № 2 (2022)",uz:"Pravovedeniye. 66-jild, 2-son (2022)"},author:{ru:"Научно-теоретический журнал СПбГУ",uz:"SPbDU ilmiy-nazariy jurnali"},publisher:"Санкт-Петербургский государственный университет",description:{ru:"Статьи по сравнительному гражданскому праву: функции регистрационной системы, доктрина заблуждения, купля-продажа в исламской традиции, договор репо, защита добросовестного приобретателя недвижимости в КНР.",uz:"Qiyosiy fuqarolik huquqi bo'yicha maqolalar: ro'yxatga olish tizimining vazifalari, adashish doktrinasi, islom an'anasida oldi-sotdi, repo shartnomasi, XXRda ko'chmas mulkni insofli oluvchini himoya qilish."},format:"pdf",pdf:"books/pdf/pravovedenie-66-2.pdf",cover:"books/covers/pravovedenie-66-2.jpg",pagesDir:"books/pages/pravovedenie-66-2",pageCount:2,ratios:[1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"monitoring-pravoprimeneniya",genre:"law",type:"collection",year:null,languages:["rus"],subjects:["jurisprudence","civil law"],title:{ru:"Мониторинг правоприменения 2022–2023. Труды экспертов СПбГУ",uz:"Huquqni qo'llash monitoringi 2022–2023. SPbDU ekspertlari asarlari"},author:{ru:"Под науч. ред. С. А. Белова, Н. М. Кропачева",uz:"S. A. Belov, N. M. Kropachev ilmiy tahriri ostida"},publisher:"Издательство Санкт-Петербургского университета",description:{ru:"Сборник экспертных исследований правоприменительной практики: трудовое и социальное право, административное право и процесс, гражданское право, цифровые технологии и практика Конституционного суда.",uz:"Huquqni qo'llash amaliyoti bo'yicha ekspert tadqiqotlari to'plami: mehnat va ijtimoiy huquq, ma'muriy huquq va jarayon, fuqarolik huquqi, raqamli texnologiyalar va Konstitutsiyaviy sud amaliyoti."},format:"pdf",pdf:"books/pdf/monitoring-pravoprimeneniya.pdf",cover:"books/covers/monitoring-pravoprimeneniya.jpg",pagesDir:"books/pages/monitoring-pravoprimeneniya",pageCount:5,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"transnational-relations",genre:"law",type:"monograph",year:null,languages:["rus"],subjects:["international law","conflict of laws"],title:{ru:"Правовое регулирование транснациональных отношений",uz:"Transmilliy munosabatlarni huquqiy tartibga solish"},author:{ru:"Л. Н. Галенская",uz:"L. N. Galenskaya"},publisher:"Издательство Санкт-Петербургского университета",description:{ru:"Система правового регулирования международных отношений, принципы и субъекты транснационального права, правовое положение юридических и физических лиц, международных организаций и ТНК, источники и применение транснационального права.",uz:"Xalqaro munosabatlarni huquqiy tartibga solish tizimi, transmilliy huquq tamoyillari va subyektlari, yuridik va jismoniy shaxslar, xalqaro tashkilotlar va TMKlarning huquqiy holati, transmilliy huquq manbalari."},format:"pdf",pdf:"books/pdf/transnational-relations.pdf",cover:"books/covers/transnational-relations.jpg",pagesDir:"books/pages/transnational-relations",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"private-international-law",genre:"law",type:"lectures",year:1999,languages:["rus"],subjects:["conflict of laws","international law"],title:{ru:"Международное частное право. Курс лекций",uz:"Xalqaro xususiy huquq. Ma'ruzalar kursi"},author:{ru:"В. П. Звеков",uz:"V. P. Zvekov"},publisher:"НОРМА — ИНФРА-М, Москва",description:{ru:"Классический курс лекций: предмет и метод международного частного права, коллизионное и материальное право, источники, коллизионные нормы и их применение, международный гражданский процесс.",uz:"Klassik ma'ruzalar kursi: xalqaro xususiy huquq predmeti va usuli, kolliziya va moddiy huquq, manbalar, kolliziya normalari va ularni qo'llash, xalqaro fuqarolik jarayoni."},format:"pdf",pdf:"books/pdf/private-international-law.pdf",cover:"books/covers/private-international-law.jpg",pagesDir:"books/pages/private-international-law",pageCount:10,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"philosophy-of-law",genre:"law",type:"monograph",year:2026,languages:["rus"],subjects:["jurisprudence"],title:{ru:"Коммуникативная философия права. Введение в философскую антропологию права и морали",uz:"Huquqning kommunikativ falsafasi. Huquq va axloq falsafiy antropologiyasiga kirish"},author:{ru:"А. В. Поляков",uz:"A. V. Polyakov"},publisher:"НОРМА, Москва",description:{ru:"Монография о коммуникативной антропологии права: персонализм, взаимное правовое признание, борьба за признание в истории идей, коммуникативные ценности русской философии права и универсальные правовые ценности.",uz:"Huquqning kommunikativ antropologiyasi haqida monografiya: personalizm, o'zaro huquqiy tan olish, g'oyalar tarixida tan olinish uchun kurash, rus huquq falsafasining kommunikativ qadriyatlari."},format:"pdf",pdf:"books/pdf/philosophy-of-law.pdf",cover:"books/covers/philosophy-of-law.jpg",pagesDir:"books/pages/philosophy-of-law",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"morskoe-pravo-2022-4",genre:"law",type:"journal",year:2022,languages:["rus","eng"],subjects:["maritime law","international law"],title:{ru:"Морское право / Maritime Law Journal. Выпуск 4/2022",uz:"Dengiz huquqi / Maritime Law Journal. 4/2022-son"},author:{ru:"Гл. ред. К. И. Краснокутский",uz:"Bosh muharrir K. I. Krasnokutskiy"},publisher:"Ассоциация морского права RUMLA",description:{ru:"Первый в России двуязычный (русско-английский) журнал о морском праве: новости CMI, обзор судебной практики, статьи о перевозке грузов и аресте судов, унификация морского права.",uz:"Rossiyadagi birinchi ikki tilli (rus-ingliz) dengiz huquqi jurnali: CMI yangiliklari, sud amaliyoti sharhi, yuk tashish va kemalarni hibsga olish haqidagi maqolalar, dengiz huquqini unifikatsiya qilish."},format:"pdf",pdf:"books/pdf/morskoe-pravo-2022-4.pdf",cover:"books/covers/morskoe-pravo-2022-4.jpg",pagesDir:"books/pages/morskoe-pravo-2022-4",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"uzbekistan-laws-1992",genre:"law",type:"laws",year:1992,languages:["uzb","rus"],subjects:["civil law","constitutional law"],title:{ru:"Республика Узбекистан. Законы и указы (Ўзбекистон Республикаси. Қонун ва фармонлар)",uz:"O'zbekiston Respublikasi. Qonun va farmonlar"},author:{ru:"Сборник нормативных актов",uz:"Normativ hujjatlar to'plami"},publisher:"Ўзбекистон, Ташкент",description:{ru:"Двуязычный сборник первых законов независимого Узбекистана: о внешнеэкономической деятельности, иностранных инвестициях, собственности, гражданстве, разгосударствлении и приватизации, предприятиях, банках и налогах.",uz:"Mustaqil O'zbekistonning ilk qonunlari ikki tilli to'plami: tashqi iqtisodiy faoliyat, xorijiy investitsiyalar, mulk, fuqarolik, davlat tasarrufidan chiqarish va xususiylashtirish, korxonalar, banklar va soliqlar to'g'risida."},format:"pdf",pdf:"books/pdf/uzbekistan-laws-1992.pdf",cover:"books/covers/uzbekistan-laws-1992.jpg",pagesDir:"books/pages/uzbekistan-laws-1992",pageCount:3,ratios:[1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"notarius-kundaligi",genre:"law",type:"stories",year:2022,languages:["uzb"],subjects:["civil law","notary"],title:{ru:"Нотариус кундалиги (Дневник нотариуса)",uz:"Notarius kundaligi"},author:{ru:"Нотариальная палата Узбекистана",uz:"O'zbekiston Notarial palatasi"},publisher:"«Азмир нашр принт», Тошкент",description:{ru:"Сборник на узбекском языке: истории из практики нотариусов Узбекистана, роль нотариата в формировании имиджа нового Узбекистана, история института нотариата.",uz:"O'zbekiston notariuslari amaliyotidan hayotiy hikoyalar to'plami: Yangi O'zbekiston imijini shakllantirishda notariatning o'rni, notariat instituti tarixi."},format:"pdf",pdf:"books/pdf/notarius-kundaligi.pdf",cover:"books/covers/notarius-kundaligi.jpg",pagesDir:"books/pages/notarius-kundaligi",pageCount:9,ratios:[1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"},{id:"siyosatshunoslik",genre:"law",type:"textbook",year:2024,languages:["uzb"],subjects:["political science"],title:{ru:"Сиёсатшунослик (Политология)",uz:"Siyosatshunoslik"},author:{ru:"Мукимжон Киргизбоев",uz:"Muqimjon Qirg'izboyev"},publisher:"«Sharq», Тошкент · Университет журналистики и массовых коммуникаций Узбекистана",description:{ru:"Учебник по политологии на узбекском языке для вузов: методология науки, политика и власть, политическая система и институты, политические процессы, политическая культура, мировая политика и политическая система Нового Узбекистана. Отнесён к разделу «Право» как наука о государстве и власти.",uz:"Oliy o'quv yurtlari uchun siyosatshunoslik darsligi: fan metodologiyasi, siyosat va hokimiyat, siyosiy tizim va institutlar, siyosiy jarayonlar, siyosiy madaniyat, jahon siyosati va Yangi O'zbekiston siyosiy tizimi. Davlat va hokimiyat haqidagi fan sifatida «Huquq» bo'limiga kiritilgan."},format:"pdf",pdf:"books/pdf/siyosatshunoslik.pdf",cover:"books/covers/siyosatshunoslik.jpg",pagesDir:"books/pages/siyosatshunoslik",pageCount:4,ratios:[1.4153,1.4153,1.4153,1.4153],fragment:!0,added:"2026-11"}];var Ea={"insurance-chernova-t1":[`ЭКОНОМИКА,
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
Фойдаланилган адабиётлар — 496`]};var si=["public","borrowable","printdisabled","unclassified","no_ebook"],qn=n=>typeof n=="string"&&/^\/works\/OL\d+W$/.test(n),En=n=>typeof n=="string"&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/.test(n),pn=(n,t)=>Array.isArray(n)?n.filter(a=>typeof a=="string").slice(0,t):[];function Vt(n){return!n||!qn(n.key)?null:{source:"ol",uid:"ol:"+n.key,key:n.key,title:typeof n.title=="string"&&n.title.trim()?n.title.trim():"—",authors:pn(n.author_name,4),year:Number.isInteger(n.first_publish_year)?n.first_publish_year:null,coverId:Number.isInteger(n.cover_i)&&n.cover_i>0?n.cover_i:null,subjects:pn(n.subject,14),languages:pn(n.language,12).filter(t=>/^[a-z]{3}$/.test(t)),editionCount:Number.isInteger(n.edition_count)?n.edition_count:null,pages:Number.isInteger(n.number_of_pages_median)?n.number_of_pages_median:null,access:si.includes(n.ebook_access)?n.ebook_access:"no_ebook",ia:pn(n.ia,3).filter(En)}}function li(n){return typeof n=="string"?n:n&&typeof n=="object"&&typeof n.value=="string"?n.value:""}function Wt(n,t){let a=n&&typeof n=="object"?n:{},e=a.type&&a.type.key==="/type/redirect"&&qn(a.location);return{key:t,title:typeof a.title=="string"?a.title:"",description:li(a.description).trim(),subjects:pn(a.subjects,20),covers:Array.isArray(a.covers)?a.covers.filter(i=>Number.isInteger(i)&&i>0):[],firstPublishDate:typeof a.first_publish_date=="string"?a.first_publish_date:"",redirect:e?a.location:null}}var ui=2e3,ci=1.414,dt=n=>({ru:String(n&&n.ru||""),uz:String(n&&(n.uz||n.ru)||"")}),Xt=n=>typeof n=="string"&&/^books\/(?:pdf\/)?[A-Za-z0-9._-]+\.pdf$/.test(n),Ta=n=>typeof n=="string"&&(/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(n)||/^books\/(?:covers|pages)\/[a-z0-9-]+(?:\/\d+)?\.(?:jpg|png|webp)$/.test(n)),di=n=>typeof n=="string"&&/^books\/pages\/[a-z0-9-]+$/.test(n);function mi(n){return{source:"local",uid:"local:"+n.id,id:n.id,genre:String(n.genre||""),type:jn.includes(n.type)?n.type:"guide",subjects:pn(n.subjects,20),level:n.level==="mid"?"mid":"beg",year:Number.isInteger(n.year)?n.year:null,languages:pn(n.languages,5),title:dt(n.title),author:dt(n.author),description:dt(n.description),publisher:typeof n.publisher=="string"?n.publisher:"",added:typeof n.added=="string"?n.added:""}}function hi(n){let t=Number.isInteger(n.pageCount)&&n.pageCount>0?Math.min(n.pageCount,ui):0,a=Array.isArray(n.pageImages)&&n.pageImages.length===t&&n.pageImages.every(Ta)?n.pageImages:null;return{format:"pdf",pdf:Xt(n.pdf)?n.pdf:null,cover:Ta(n.cover)?n.cover:null,pagesDir:di(n.pagesDir)?n.pagesDir:null,pageImages:a,pageCount:t,ratios:Array.from({length:t},(e,i)=>{let r=Array.isArray(n.ratios)?Number(n.ratios[i]):NaN;return Number.isFinite(r)&&r>.2&&r<5?r:ci}),fragment:!!n.fragment,chapters:[]}}function fi(n){let t=Array.isArray(n.chapters)?n.chapters:[];return{format:"text",pdf:{ru:Xt(n.pdf&&n.pdf.ru)?n.pdf.ru:null,uz:Xt(n.pdf&&n.pdf.uz)?n.pdf.uz:null},cover:null,chapters:t.map(a=>({title:dt(a.title),content:{ru:Array.isArray(a.content&&a.content.ru)?a.content.ru:[],uz:Array.isArray(a.content&&a.content.uz)?a.content.uz:[]}}))}}function pi(n){return n.format==="pdf"?!!n.pdf||n.pageCount>0&&!!(n.pagesDir||n.pageImages):n.chapters.length>0}function gi(n){if(!n||typeof n.id!="string"||!/^[a-z0-9-]+$/.test(n.id))return null;let t=n.format==="pdf"?hi(n):fi(n),a={...mi(n),...t};return pi(a)?a:null}var bi=(n=Yt)=>(Array.isArray(n)?n:[]).map(gi).filter(Boolean),mt=[];function Aa(n=Yt){return mt=bi(n),mt}var O=()=>mt,ht=n=>mt.find(t=>t.id===n)||null,Ia=(n=Ea)=>n&&typeof n=="object"?n:{};var yi={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","`":"&#96;"};function s(n){return n==null?"":String(n).replace(/[&<>"'`]/g,t=>yi[t])}var vi=n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function ft(n,t){let a=String(n??""),e=String(t||"").toLowerCase().split(/\s+/).filter(r=>r.length>1).map(vi);if(!e.length)return s(a);let i=new RegExp("("+e.join("|")+")","gi");return a.split(i).map((r,u)=>u%2?"<mark>"+s(r)+"</mark>":s(r)).join("")}var Ca={а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ё:"yo",ж:"j",з:"z",и:"i",й:"y",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"x",ц:"ts",ч:"ch",ш:"sh",щ:"sh",ъ:"",ы:"i",ь:"",э:"e",ю:"yu",я:"ya",ў:"o",қ:"k",ғ:"g",ҳ:"h",і:"i",ә:"a",ө:"o",ү:"u",ң:"n"},ki=[[/kh/g,"x"],[/zh/g,"j"],[/q/g,"k"],[/w/g,"v"],[/ä/g,"a"],[/ö/g,"o"],[/ü/g,"u"],[/ß/g,"ss"],[/[éèê]/g,"e"]],qi=["iyami","yami","ami","iyax","yax","ogo","ego","omu","emu","iye","iya","iyu","uyu","aya","yaya","iy","yy","oy","ey","ov","ev","om","em","am","im","ix","ax","ie","ye","ya","yu","oe","ee","a","e","i","o","u","y"],Pa=4,pt=/[\p{L}\p{N}][\p{L}\p{N}'ʻ’ʼ`]*/gu;function gt(n){let t=n.toLowerCase().replace(/['ʻ’ʼ`‘]/g,""),a="";for(let e of t)a+=Ca[e]!==void 0?Ca[e]:e;for(let[e,i]of ki)a=a.replace(e,i);return a}function xi(n){if(n.length<Pa+1||/^\d+$/.test(n))return n;for(let t of qi)if(n.endsWith(t)&&n.length-t.length>=Pa)return n.slice(0,-t.length);return n}var Tn=n=>xi(gt(n)),bt=n=>String(n||"").match(pt)||[];function Qt(n,t,a){if(Math.abs(n.length-t.length)>a)return a+1;let e=Array.from({length:t.length+1},(i,r)=>r);for(let i=1;i<=n.length;i++){let r=[i],u=i;for(let d=1;d<=t.length;d++){let S=n[i-1]===t[d-1]?0:1;r[d]=Math.min(e[d]+1,r[d-1]+1,e[d-1]+S),r[d]<u&&(u=r[d])}if(u>a)return a+1;e=r}return e[t.length]}var zi=[10,6,4,3,2,1],Oa=5,Ha={all:[0,1,2,3,4,5],title:[0],author:[1],subject:[2]},Yn={exact:1,prefix:.85,truncated:.8,typo1:.6,typo2:.4},wi=8;function $i(){let n=[],t=new Map,a=[],e=new Map,i=new Map,r=new Map;function u(f,q,b,p){if(!f)return;let g=t.get(f);g||t.set(f,g=[]);let z=g[g.length-1];z&&z[0]===q&&z[1]===b&&z[2]===p||g.push([q,b,p])}function d(f,q,b,p=0){for(let g of bt(f)){if(g.length<2)continue;let z=Tn(g);u(z,q,b,p),e.has(z)||e.set(z,g.toLowerCase())}}function S(f,q){return f.format==="pdf"?Array.isArray(q[f.id])?q[f.id].map(String):[]:f.chapters.map(b=>[b.title.ru,b.title.uz].concat(b.content.ru,b.content.uz).filter(p=>typeof p=="string").join(`
`))}function T(f,q={},b=()=>""){n=f,t=new Map,e=new Map,r=new Map,f.forEach((p,g)=>{d(`${p.title.ru} ${p.title.uz}`,g,0),d(`${p.author.ru} ${p.author.uz}`,g,1),d(b(p),g,2),d(p.publisher||"",g,3),d(`${p.description.ru} ${p.description.uz}`,g,4);let z=S(p,q);r.set(p.id,z),z.forEach((I,P)=>d(I,g,Oa,P+1))}),a=Array.from(t.keys()),i=new Map(a.map(p=>[p,t.get(p).length]))}function x(f){let q=new Map;t.has(f)&&q.set(f,Yn.exact);let b=f.length>=8?2:f.length>=4?1:0;for(let p of a)if(!q.has(p)){if(f.length>=3&&p.startsWith(f))q.set(p,Yn.prefix);else if(p.length>=4&&f.startsWith(p)&&f.length-p.length<=2)q.set(p,Yn.truncated);else if(b&&Math.abs(p.length-f.length)<=b&&p[0]===f[0]){let g=Qt(f,p,b),z=Math.abs(p.length-f.length)<=1&&p.slice(0,2)===f.slice(0,2);g<=b&&(g===1||z)&&q.set(p,g===1?Yn.typo1:Yn.typo2)}}return q}function E(f){let q=new Set;return bt(f).map(Tn).filter(b=>b.length>=2&&!q.has(b)&&q.add(b))}function sn(f,q,b){let p=new Map;for(let[g,z]of x(f)){let I=!1;for(let[P,B,_]of t.get(g)){if(!q.has(B))continue;I=!0;let nn=p.get(P);nn||p.set(P,nn={best:0,pages:new Set,fields:new Set}),nn.best=Math.max(nn.best,zi[B]*z),nn.fields.add(B),B===Oa&&nn.pages.add(_)}I&&b.add(g)}return p}function ln(f,q){for(let[b,p]of f){let g=q.get(b);if(!g){f.delete(b);continue}p.best+=g.best,g.fields.forEach(I=>p.fields.add(I));let z=new Set([...p.pages].filter(I=>g.pages.has(I)));p.pages=z.size?z:new Set([...p.pages,...g.pages])}}function Kt(f,{field:q="all"}={}){let b=E(f),p=new Set(Ha[q]||Ha.all),g=new Set;if(!b.length)return{results:new Map,matched:g,terms:b};let z=null;for(let B of b){let _=sn(B,p,g);z?ln(z,_):z=_}let I=new Map,P=gt(f.trim());for(let[B,_]of z){let nn=n[B],ni=gt(`${nn.title.ru} ${nn.title.uz}`).includes(P)?wi:0;I.set(nn.id,{score:_.best+ni+Math.min(1,_.pages.size*.2),pages:[..._.pages].sort((ti,ai)=>ti-ai),fields:_.fields})}return{results:I,matched:g,terms:b}}function ut(f,q){let b=String(f??"");if(!q||!q.size)return s(b);let p="",g=0;for(let z of b.matchAll(pt))p+=s(b.slice(g,z.index)),p+=q.has(Tn(z[0]))?`<mark>${s(z[0])}</mark>`:s(z[0]),g=z.index+z[0].length;return p+s(b.slice(g))}function ct(f,q,b,p=170){let g=String((r.get(f)||[])[q-1]||"").replace(/\s*\n\s*/g," · ");if(!g)return"";let z=-1;for(let B of g.matchAll(pt))if(b.has(Tn(B[0]))){z=B.index;break}if(z===-1)return ut(g.slice(0,p),b);let I=Math.max(0,z-50),P=g.slice(I,I+p);return I>0&&(P="…"+P.replace(/^\S*\s/,"")),I+p<g.length&&(P=P.replace(/\s\S*$/,"")+"…"),ut(P,b)}function y(f){let q=!1,b=bt(f).map(p=>{let g=Tn(p);if(t.has(g)||g.length<3)return p;let z=null,I=1/0;for(let P of a){if(Math.abs(P.length-g.length)>2)continue;let B=Qt(g,P,2);if(B>2)continue;let _=B*1e3-i.get(P);_<I&&(I=_,z=P)}return z?(q=!0,e.get(z)||p):p});return q?b.join(" "):null}return{build:T,search:Kt,markup:ut,snippet:ct,suggest:y}}var F=$i();var Si=new Set(["offline","timeout","network","rateLimited","server","notFound","http","parse","badKey","aborted","unknown"]),C=class extends Error{constructor(t,a=0){let e=Si.has(t)?t:"unknown";super(`Open Library: ${e}${a?` (HTTP ${a})`:""}`),this.name="ApiError",this.code=e,this.status=a}},An=()=>new C("aborted"),en=n=>!!n&&(n.code==="aborted"||n.name==="AbortError");function Ba(n){return n===404?new C("notFound",n):n===429?new C("rateLimited",n):n>=500?new C("server",n):new C("http",n)}var Vn="spbu-ol:v1:";var xn=new Map;function Jt(n,t){xn.delete(n),xn.set(n,t),xn.size>150&&xn.delete(xn.keys().next().value)}function Fa(n,t=Date.now()){if(xn.has(n)){let a=xn.get(n);return Jt(n,a),a}try{let a=sessionStorage.getItem(Vn+n);if(a){let e=JSON.parse(a);if(e&&t-e.t<18e5)return Jt(n,e.v),e.v;sessionStorage.removeItem(Vn+n)}}catch{}}function Mi(){try{for(let n=sessionStorage.length-1;n>=0;n--){let t=sessionStorage.key(n);t&&t.startsWith(Vn)&&sessionStorage.removeItem(t)}}catch{}}function Na(n,t){Jt(n,t);let a=JSON.stringify({t:Date.now(),v:t});try{sessionStorage.setItem(Vn+n,a)}catch{try{Mi(),sessionStorage.setItem(Vn+n,a)}catch{}}}function Da(n){let t=[],a=0,e=null;function i(){if(e||!t.length)return;let u=Math.max(0,a+n-Date.now());e=setTimeout(()=>{e=null;let d=t.shift();d&&(a=Date.now(),d.release()),i()},u)}function r(u){return new Promise((d,S)=>{if(u.aborted){S(An());return}let T={},x=()=>{let E=t.indexOf(T);E!==-1&&t.splice(E,1),S(An())};T.release=()=>{u.removeEventListener("abort",x),d()},u.addEventListener("abort",x,{once:!0}),t.push(T),i()})}return{acquire:r,size:()=>t.length}}var Li=1e4,ji=Da(1e3);async function Ei(n,t){if(await ji.acquire(t),navigator.onLine===!1)throw new C("offline");let a=new AbortController,e=!1,i=setTimeout(()=>{e=!0,a.abort()},Li),r=()=>a.abort();t.addEventListener("abort",r,{once:!0});let u=()=>e?new C("timeout"):t.aborted?An():null;try{let d=await fetch(n,{signal:a.signal,headers:{Accept:"application/json"},credentials:"omit",mode:"cors"});if(!d.ok)throw Ba(d.status);try{return await d.json()}catch{throw u()||new C("parse")}}catch(d){throw d instanceof C?d:u()||new C(navigator.onLine===!1?"offline":"network")}finally{clearTimeout(i),t.removeEventListener("abort",r)}}var In=new Map;function Ti(n){let t=new AbortController,a={controller:t,users:0,promise:null};return a.promise=Ei(n,t.signal).finally(()=>{In.get(n)===a&&In.delete(n)}),a.promise.catch(()=>{}),In.set(n,a),a}function Ra(n,t){let a=In.get(n)||Ti(n);return a.users+=1,new Promise((e,i)=>{let r=!1,u=(S,T)=>{r||(r=!0,t&&t.removeEventListener("abort",d),S(T))};function d(){r||(a.users-=1,a.users<=0&&(In.get(n)===a&&In.delete(n),a.controller.abort()),u(i,An()))}if(t){if(t.aborted){d();return}t.addEventListener("abort",d,{once:!0})}a.promise.then(S=>u(e,S),S=>u(i,S))})}function Wn(n){return String(n||"").replace(/[+\-&|!(){}[\]^"~*?:\\/]/g," ").replace(/\s+/g," ").trim().slice(0,150)}var Zt=n=>'"'+Wn(n)+'"';function _a(n){let t=[],a=Wn(n.q);a&&t.push(a),Wn(n.title)&&t.push("title:"+Zt(n.title)),Wn(n.author)&&t.push("author:"+Zt(n.author)),[].concat(n.subject||[]).filter(r=>Wn(r)).forEach(r=>t.push("subject:"+Zt(r))),/^[a-z]{3}$/.test(n.language||"")&&t.push("language:"+n.language),n.fullOnly&&t.push("ebook_access:public");let e=Number.isInteger(n.yearFrom)?n.yearFrom:null,i=Number.isInteger(n.yearTo)?n.yearTo:null;return(e!==null||i!==null)&&t.push(`first_publish_year:[${e??"*"} TO ${i??"*"}]`),t.join(" ")}var Cn="https://openlibrary.org",Ai="https://covers.openlibrary.org/b/id/",na="https://archive.org",Ii=new Set(["new","old","title"]),Ka=["key","title","author_name","first_publish_year","cover_i","subject","language","edition_count","ebook_access","ia","number_of_pages_median"].join(",");async function yt(n,t,a){let e=Fa(n);if(e!==void 0)return e;let i=a(await Ra(n,t));return Na(n,i),i}async function gn(n={},{signal:t}={}){let a=_a(n),e=Ut(n.page,1,500,1),i=Ut(n.limit,1,100,20);if(!a)return{numFound:0,page:e,limit:i,docs:[]};let r=new URL("/search.json",Cn);return r.searchParams.set("q",a),r.searchParams.set("fields",Ka),r.searchParams.set("limit",String(i)),r.searchParams.set("page",String(e)),Ii.has(n.sort)&&r.searchParams.set("sort",n.sort),/^[a-z]{2}$/.test(n.uiLang||"")&&r.searchParams.set("lang",n.uiLang),yt(r.toString(),t||new AbortController().signal,u=>{if(!u||!Array.isArray(u.docs))throw new C("parse");let d=Number(u.numFound??u.num_found??0);return{numFound:Number.isFinite(d)?d:0,page:e,limit:i,docs:u.docs.map(Vt).filter(Boolean)}})}async function Ua(n,{signal:t}={}){if(!qn(n))throw new C("badKey");let a=t||new AbortController().signal,e=await yt(`${Cn}${n}.json`,a,i=>Wt(i,n));return e.redirect&&e.redirect!==n?{...await yt(`${Cn}${e.redirect}.json`,a,r=>Wt(r,e.redirect)),key:n}:e}function Ga(n,t="M"){let a=["S","M","L"].includes(t)?t:"M";return Number.isInteger(n)&&n>0?`${Ai}${n}-${a}.jpg`:null}function Pn(n){if(!En(n))return null;let t=encodeURIComponent(n);return{embed:`${na}/embed/${t}`,pdf:`${na}/download/${t}/${t}.pdf`,details:`${na}/details/${t}`}}var vt=n=>qn(n)?Cn+n:Cn;async function Ya(n,{signal:t}={}){if(!qn(n))throw new C("badKey");let a=new URL("/search.json",Cn);return a.searchParams.set("q",`key:"${n}"`),a.searchParams.set("fields",Ka),a.searchParams.set("limit","1"),yt(a.toString(),t||new AbortController().signal,e=>{let i=e&&Array.isArray(e.docs)?e.docs.map(Vt).find(Boolean):null;return i&&i.key===n?i:null})}var Va="eb-progress",A={all(){let n=j.get(Va,{});return n&&typeof n=="object"?n:{}},get(n){return this.all()[n]||null},save(n,t,a){let e=this.all(),i=e[n]||{max:-1,last:0};e[n]={max:Math.max(i.max,t),last:t,total:a,at:Date.now()},j.set(Va,e)},percent(n){let t=this.get(n.id);if(!t)return 0;let a=n.format==="pdf"?t.max/Math.max(1,n.pageCount):(t.max+1)/Math.max(1,n.chapters.length);return Math.min(100,Math.max(0,Math.round(a*100)))}};var zn=n=>n.source==="local"&&n.format==="pdf",Y=n=>n.source==="local"?L(n.title):n.title,On=n=>(n.source==="local"?L(n.author):n.authors.join(", "))||o("meta.noAuthor"),ta=n=>n.ia&&n.ia[0]||null;function cn(n){return n.source==="local"?"local":n.access==="public"&&ta(n)?"full":n.access==="borrowable"||n.access==="printdisabled"?"fragment":"none"}function Wa(n,t){let a=i=>M.findIndex(r=>r.id===i);if(n.source==="local")return a(n.genre);if(t){let i=a(t);if(i!==-1)return i}let e=(n.subjects||[]).map(i=>i.toLowerCase());return M.findIndex(i=>[i.subject].concat(i.subs).some(r=>e.includes(r)))}function wn(n){return n.pdf?typeof n.pdf=="string"?n.pdf:n.pdf[U()]||n.pdf.ru:null}function dn(n,t){let a=A.get(n.id),e=n.format==="pdf"?1:0,i=t!==void 0?t:a?a.last:e;return`#/read/local/${encodeURIComponent(n.id)}/${i}`}var Xn=(n,t)=>n.pageImages?n.pageImages[t-1]:n.pagesDir?`${n.pagesDir}/${t}.jpg`:null,Qn=n=>!!(n.pageImages||n.pagesDir),V=(n,t)=>o(n.format==="pdf"?"hit.page":"hit.chapter",{n:t}),kt=(n,t)=>n.format==="pdf"?t:t-1,qt=n=>n.source==="local"?`#/book/local/${encodeURIComponent(n.id)}`:`#/book/ol/${encodeURIComponent(n.key.replace("/works/",""))}`;var Pi=["#5b4322","#25405c","#2f4f45"],Oi="#4a4038",Hi=300,Xa=1800;function Bi(n){let t=Number.isInteger(n)&&n>0?Math.min(n,Xa):Hi;return Number((.05+.33*Math.sqrt(t/Xa)).toFixed(3))}function Fi(n){let t=String(n||"").split(":")[0].trim(),a=t.split(/\s+/);return a.length>7?`${a.slice(0,7).join(" ")}…`:t}function Ni(n){let t=Math.max(...n.split(/\s+/).map(a=>a.length),1);return Math.min(n.length>44?8.8:10.4,98/t).toFixed(1)}function Di(n){return n.source==="ol"?n.pages:n.format==="pdf"?null:n.chapters.length*40}function bn(n,{size:t="M",hint:a=""}={}){let e=Wa(n,a),i=Pi[e]||Oi,r=Fi(Y(n)),u=n.source==="local"?L(n.author):n.authors[0]||"",d=n.source==="ol"?Ga(n.coverId,t):n.cover||null,S=d?`<img class="cv-img" src="${s(d)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`:"";return`<span class="volume-box" aria-hidden="true">
      <span class="volume" style="--depth:${Bi(Di(n))};--c:${i}">
        <span class="cover${d?" cover-scan":""}">
          <span class="cv-label"><span class="cv-title" style="font-size:${Ni(r)}cqw">${s(r)}</span><span class="cv-author">${s(u)}</span></span>
          ${S}
        </span>
        <span class="edge edge-pages"></span><span class="edge edge-top"></span><span class="edge edge-spine"></span>
      </span>
    </span>`}function Qa(){let n=t=>t instanceof HTMLImageElement&&t.classList.contains("cv-img");document.addEventListener("error",t=>{n(t.target)&&t.target.remove()},!0),document.addEventListener("load",t=>{n(t.target)&&t.target.naturalWidth<10&&t.target.remove()},!0)}var k=(n,t="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${t}>${n}</svg>`,w={search:k('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),chart:k('<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-7"/><path d="M15 7h5v5"/>'),code:k('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>'),scale:k('<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>'),book:k('<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>'),flask:k('<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>'),globe:k('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),brain:k('<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h0a3 3 0 0 1-3-3"/>'),palette:k('<path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A4.6 4.6 0 0 0 21 9.8C21 6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>'),heart:k('<path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>'),cpu:k('<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/>'),grid:k('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),home:k('<path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),phone:k('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>'),pin:k('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),mail:k('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),clock:k('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),layers:k('<path d="M12 2l10 6-10 6L2 8z"/><path d="M2 16l10 6 10-6"/>'),calendar:k('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>'),download:k('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>'),external:k('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),arrow:k('<path d="M5 12h14M13 6l6 6-6 6"/>'),arrowL:k('<path d="M19 12H5M11 6l-6 6 6 6"/>'),chevL:k('<path d="M15 18l-6-6 6-6"/>'),chevR:k('<path d="M9 18l6-6-6-6"/>'),close:k('<path d="M18 6L6 18M6 6l12 12"/>'),filter:k('<path d="M4 6h16M7 12h10M10 18h4"/>'),check:k('<path d="M5 12l5 5L20 7"/>'),bookmark:k('<path d="M7 4.5h10v15l-5-3.6-5 3.6z"/>'),lock:k('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),info:k('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),alert:k('<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'),wifiOff:k('<path d="M2 2l20 20M8.5 16.4a5 5 0 0 1 7 0M5 12.9a10 10 0 0 1 5.2-2.7M19 12.9a10 10 0 0 0-2.2-1.6M1.4 9a15 15 0 0 1 4.3-2.6M22.6 9A15 15 0 0 0 11 5M12 20h.01"/>'),refresh:k('<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>'),list:k('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),medal:k('<circle cx="12" cy="15" r="6"/><path d="M8.5 10L6 2h4l2 5 2-5h4l-2.5 8"/>'),target:k('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),diploma:k('<path d="M22 10L12 5 2 10l10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>'),city:k('<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6M9 11h.01M15 11h.01"/>'),swipe:k('<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>'),minus:k('<path d="M5 12h14"/>'),plus:k('<path d="M12 5v14M5 12h14"/>'),expand:k('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),camera:k('<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>')};function yn(n){let t=n&&n.querySelector(".hs-track");if(!t||t.dataset.hsReady)return;t.dataset.hsReady="1";let a=n.querySelector('[data-hs="prev"]'),e=n.querySelector('[data-hs="next"]'),i=()=>{let x=t.scrollWidth-t.clientWidth,E=t.scrollLeft<=2,sn=t.scrollLeft>=x-2;n.classList.toggle("can-left",x>2&&!E),n.classList.toggle("can-right",x>2&&!sn),a&&(a.disabled=E),e&&(e.disabled=sn||x<=2)};t.addEventListener("scroll",i,{passive:!0}),"ResizeObserver"in window&&new ResizeObserver(i).observe(t),window.addEventListener("load",i),i();let r=null,u=()=>{t.style.scrollSnapType="none",clearTimeout(r),r=setTimeout(()=>{t.style.scrollSnapType=""},220)};t.addEventListener("wheel",x=>{if(x.ctrlKey||Math.abs(x.deltaX)>=Math.abs(x.deltaY))return;let E=t.scrollWidth-t.clientWidth;if(E<=2)return;let sn=x.deltaY>0;if(sn&&t.scrollLeft>=E-1||!sn&&t.scrollLeft<=1)return;x.preventDefault(),u();let ln=x.deltaMode===1?x.deltaY*40:x.deltaY;t.scrollLeft+=ln*1.15},{passive:!1});let d=null;t.addEventListener("pointerdown",x=>{x.pointerType!=="mouse"||x.button!==0||(d={x:x.clientX,left:t.scrollLeft,moved:!1,id:x.pointerId})}),t.addEventListener("pointermove",x=>{if(!d)return;let E=x.clientX-d.x;if(!d.moved&&Math.abs(E)>6){d.moved=!0;try{t.setPointerCapture(d.id)}catch{}t.classList.add("dragging"),t.style.scrollSnapType="none"}d.moved&&(t.scrollLeft=d.left-E)});let S=()=>{if(!d)return;let x=d.moved;d=null,t.classList.remove("dragging"),t.style.scrollSnapType="",x&&(t.dataset.justDragged="1",setTimeout(()=>{delete t.dataset.justDragged},60))};t.addEventListener("pointerup",S),t.addEventListener("pointercancel",S),t.addEventListener("click",x=>{t.dataset.justDragged&&(x.preventDefault(),x.stopPropagation())},!0),t.addEventListener("dragstart",x=>x.preventDefault());let T=x=>t.scrollBy({left:x*Math.max(240,t.clientWidth*.8),behavior:"smooth"});a&&a.addEventListener("click",()=>T(-1)),e&&e.addEventListener("click",()=>T(1))}var Hn=n=>`<button type="button" class="hs-btn" data-hs="${n}" aria-label="${s(o("hs."+n))}">${n==="prev"?w.chevL:w.chevR}</button>`;function xt(n,t){let a=null,e=[];function i(...r){e=r,clearTimeout(a),a=setTimeout(()=>{a=null,n(...e)},t)}return i.cancel=()=>{clearTimeout(a),a=null},i}var Ri=["all","title","author","subject"],_i=["","new","old","title"],aa=["","local","ol"],N=Object.freeze({genre:"",sub:"",q:"",field:"all",lang:"",from:null,to:null,full:tn.defaultFullOnly,sort:"",src:"",type:""});function zt(n,t=new Date().getFullYear()){let a=Number.parseInt(n,10);return Number.isInteger(a)&&a>=tn.minYear&&a<=t+1?a:null}var Ki=(n,t)=>n==null?t:!(n===!1||n==="0"||n==="false");function vn(n={}){let t=M.find(e=>e.id===n.genre),a={genre:t?t.id:"",sub:t&&t.subs.includes(n.sub)?n.sub:"",q:String(n.q||"").replace(/\s+/g," ").trim().slice(0,120),field:Ri.includes(n.field)?n.field:"all",lang:Ln.some(e=>e.code===n.lang)?n.lang:"",from:zt(n.from),to:zt(n.to),full:Ki(n.full,N.full),sort:_i.includes(n.sort)?n.sort:"",src:aa.includes(n.src)?n.src:"",type:jn.includes(n.type)?n.type:""};return a.from&&a.to&&a.from>a.to&&([a.from,a.to]=[a.to,a.from]),a.src==="ol"&&(a.type=""),a}var Jn=n=>JSON.stringify(n),Q=n=>n.q.length>=tn.minQueryLength?n.q:"",rn=n=>n.src!=="local"&&!n.type,Ja=n=>n.src!=="ol";function D(n={}){let t=vn({...N,...n}),a=new URLSearchParams;t.q&&a.set("q",t.q),t.field!=="all"&&a.set("field",t.field),t.sub&&a.set("sub",t.sub),t.src&&a.set("src",t.src),t.type&&a.set("type",t.type),t.lang&&a.set("lang",t.lang),t.from&&a.set("from",String(t.from)),t.to&&a.set("to",String(t.to)),t.full!==N.full&&a.set("full",t.full?"1":"0"),t.sort&&a.set("sort",t.sort);let e=a.toString();return(t.genre?`#/genre/${t.genre}`:"#/books")+(e?"?"+e:"")}function Za(n,t){return vn({genre:n[0]==="genre"?n[1]:"",q:t.get("q"),field:t.get("field"),sub:t.get("sub"),lang:t.get("lang"),from:t.get("from"),to:t.get("to"),sort:t.get("sort"),src:t.get("src"),type:t.get("type"),full:t.has("full")?t.get("full"):void 0})}function Bn(n,t=1,a=tn.pageSize){let e=M.find(d=>d.id===n.genre),i=e?[n.sub||e.subject]:[],r={page:t,limit:a,language:n.lang,fullOnly:n.full,yearFrom:n.from,yearTo:n.to,sort:n.sort,subject:i},u=Q(n);return u&&(n.field==="title"?r.title=u:n.field==="author"?r.author=u:n.field==="subject"?r.subject=i.concat(u):r.q=u),r}var ea=new Map;function wt(n){return ea.set(n.uid,n),n.uid}var $t=n=>ea.get(n);function ne(n){for(let t of ea.values())if(t.ia&&t.ia.includes(n))return t;return null}var te={local:{cls:"b-local",icon:"book",key:"badge.local"},full:{cls:"b-full",icon:"check",key:"badge.full"},fragment:{cls:"b-fragment",icon:"lock",key:"badge.fragment"},none:{cls:"b-none",icon:"",key:"badge.none"}};function ae(n){let t=te[n]||te.none;return`<span class="badge ${t.cls}">${t.icon?w[t.icon]:""}${s(o(t.key))}</span>`}var ee='target="_blank" rel="noopener noreferrer"',Fn=(n,t,a,e,i)=>`<a class="btn ${n}" href="${s(t)}" ${a}>${e}<span>${s(i)}</span></a>`;function Ui(n){let a=A.get(n.id)&&A.percent(n)<100?o("act.continue"):o("act.read"),e=Fn("btn-red",dn(n),"",w.book,a),i=wn(n);return i&&(e+=Fn("btn-outline",i,"download",w.download,o("act.pdf")),zn(n)&&(e+=Fn("btn-ghost",i,'target="_blank" rel="noopener"',w.external,o("act.openPdf")))),e}function Gi(n){let t=ta(n),a=Fn("btn-red",`#/read/ia/${encodeURIComponent(t)}`,"",w.book,o("act.readFree")),e=Pn(t);return e?a+Fn("btn-outline",e.pdf,ee,w.download,o("act.pdf")):a}function ie(n){let t=cn(n);if(t==="local")return Ui(n);if(t==="full")return Gi(n);let a=o(t==="fragment"?"act.fragment":"act.ol");return Fn("btn-outline",vt(n.key),ee,w.external,a)}var Nn=tn.minQueryLength;function re(n){let t=$t(n);t&&(location.hash=qt(t))}function Yi(n,t,a,e,i){let r=i&&i.context.get(n.uid),u=[On(n),n.year,r&&r.pages.length?V(n,r.pages[0]):""].filter(Boolean).join(" · "),d=n.source==="local"&&i?F.markup(Y(n),i.matched):ft(Y(n),e);return`<div class="sug" role="option" id="${a}-o${t}" data-uid="${s(n.uid)}" aria-selected="false">
      <span class="sug-cover">${bn(n,{size:"S"})}</span>
      <span class="sug-txt"><b>${d}</b><small>${s(u)}</small></span>
      ${ae(cn(n))}
    </div>`}function St(n,t){let a=n.querySelector(".sbox-input"),e=n.querySelector(".sbox-pop"),i=[],r=-1,u=null,d=null,S=()=>a.value.replace(/\s+/g," ").trim(),T=()=>document.activeElement===a;function x(){e.innerHTML&&(e.hidden=!1,a.setAttribute("aria-expanded","true"))}function E(){e.hidden=!0,a.setAttribute("aria-expanded","false"),a.removeAttribute("aria-activedescendant"),r=-1}function sn(y){let f=e.querySelectorAll(".sug");f.forEach((q,b)=>q.setAttribute("aria-selected",String(b===y))),r=y,y>=0&&f[y]?(a.setAttribute("aria-activedescendant",f[y].id),f[y].scrollIntoView({block:"nearest"})):a.removeAttribute("aria-activedescendant")}function ln(y,f="info"){i=[],e.innerHTML=`<div class="sug-hint" role="status">${w[f]||w.info}<span>${s(y)}</span></div>`,T()&&x()}function Kt(y,f,q,b=null){if(q===S()){if(d=q,!y.length){let p=b&&b.suggestion;ln(p?`${o("search.none")} ${o("search.didYouMean")} «${p}»`:o("search.none"),"search");return}i=y.map(wt),e.innerHTML=y.map((p,g)=>Yi(p,g,e.id,q,b)).join("")+`<button type="button" class="sug-all" data-sug="all"><span>${s(o("search.all"))}: ${s(an(f))}</span>${w.arrow}</button>`,r=-1,T()&&x()}}let ct=xt(()=>{let y=S(),f=y.length>=Nn?y:"";f!==u&&(u=f,t.onQuery(f))},tn.debounceMs);return a.addEventListener("input",()=>{let y=S();y?y.length<Nn&&ln(o("search.min",{n:Nn}),"info"):(E(),i=[],d=null),ct()}),a.addEventListener("keydown",y=>{if(y.key==="ArrowDown"||y.key==="ArrowUp"){if(!i.length)return;y.preventDefault(),x();let f=y.key==="ArrowDown"?1:-1;sn((r+f+i.length)%i.length)}else if(y.key==="Escape"&&!e.hidden)y.preventDefault(),E();else if(y.key==="Enter"&&r>=0&&!e.hidden){y.preventDefault();let f=i[r];E(),re(f)}}),n.addEventListener("submit",y=>{y.preventDefault(),ct.cancel();let f=S();if(f&&f.length<Nn){ln(o("search.min",{n:Nn}),"info"),a.focus();return}E(),u=f,t.onSubmit(f)}),e.addEventListener("mousedown",y=>y.preventDefault()),e.addEventListener("click",y=>{let f=y.target.closest(".sug");f?(E(),re(f.dataset.uid)):y.target.closest('[data-sug="all"]')&&(E(),u=S(),t.onSubmit(S()))}),n.addEventListener("focusout",()=>{setTimeout(()=>{n.contains(document.activeElement)||E()},0)}),a.addEventListener("focus",()=>{d&&d===S()&&i.length&&x()}),{input:a,showResults:Kt,showHint:ln,showError:y=>ln(y,"alert"),hide:E,setLoading:y=>n.classList.toggle("loading",!!y),setValue(y){T()||(a.value=y),u=y.length>=Nn?y:""},isFocused:T}}var ia=new Set,Dn={lock(n){ia.add(n),document.body.style.overflow="hidden"},unlock(n){ia.delete(n),ia.size||(document.body.style.overflow="")}};var Vi=Object.freeze({books:[],context:new Map,matched:new Set,suggestion:null});function Wi(n,t){return!(t.genre&&n.genre!==t.genre||t.sub&&!n.subjects.includes(t.sub)||t.type&&n.type!==t.type||t.lang&&!n.languages.includes(t.lang)||t.from&&(!n.year||n.year<t.from)||t.to&&(!n.year||n.year>t.to))}function Xi(n,t,a,e,i){let r=u=>a.results.get(u.id).score;t.sort==="title"?n.sort((u,d)=>e(u).localeCompare(e(d),i)):t.sort==="new"?n.sort((u,d)=>(d.year||0)-(u.year||0)):t.sort==="old"?n.sort((u,d)=>(u.year||9999)-(d.year||9999)):a?n.sort((u,d)=>r(d)-r(u)):n.sort((u,d)=>(d.format==="pdf")-(u.format==="pdf"))}function Mt(n,t,a,{titleOf:e=r=>r.title.ru,locale:i="ru"}={}){if(!Ja(n))return Vi;let r=Q(n),u=r?a.search(r,{field:n.field}):null,d=t.filter(T=>Wi(T,n)&&(!u||u.results.has(T.id)));Xi(d,n,u,e,i);let S=new Map;return u&&d.forEach(T=>S.set(T.uid,{pages:u.results.get(T.id).pages})),{books:d,context:S,matched:u?u.matched:new Set,suggestion:r&&!d.length?a.suggest(r):null}}var h={},m={state:{...N},visible:!1,box:null,controller:null,shelvesController:null,shelfObserver:null,shelfData:{},mode:null,results:ra()};function ra(n={}){return{local:[],ctx:null,docs:[],numFound:0,page:0,exhausted:!1,loading:!1,error:null,loadingMore:!1,moreError:null,olUsed:!0,...n}}var Lt=n=>Mt(n,O(),F,{titleOf:t=>L(t.title),locale:U()});var oe=null;function oa(n){return[n.lang,n.field!=="all",n.from,n.to,n.full!==N.full,n.sort,n.sub,n.src,n.type].filter(Boolean).length}var se=n=>O().filter(t=>!n||t.genre===n).length;function jt(n,t,a){n.querySelector(".pick-list").innerHTML=a.map(({value:e,label:i,count:r})=>`<label class="pick-item">
        <input type="radio" name="${t}" value="${s(e)}">
        <span>${s(i)}</span>${r!==void 0?`<span class="pick-n">${r}</span>`:""}
      </label>`).join("")}function Qi(){let n=U();if(oe===n)return;oe=n,jt(h.fGenre,"genre",[{value:"",label:o("genres.all"),count:se("")},...M.map(a=>({value:a.id,label:H(a),count:se(a.id)}))]),jt(h.fSrc,"src",aa.map(a=>({value:a,label:o("src."+(a||"all"))})));let t=jn.filter(a=>O().some(e=>e.type===a));jt(h.fType,"type",[{value:"",label:o("type.all")},...t.map(a=>({value:a,label:o("type."+a)}))]),jt(h.fLang,"lang",[{value:"",label:o("f.langAll")},...Ln.map(a=>({value:a.code,label:a[n]||a.ru}))])}var Et=(n,t)=>n.querySelectorAll('input[type="radio"]').forEach(a=>{a.checked=a.value===t});function Tt(){let n=m.state;Qi(),Et(h.fGenre,n.genre),Et(h.fSrc,n.src),Et(h.fType,n.type),Et(h.fLang,n.lang),h.fType.disabled=n.src==="ol",h.fField.value=n.field,h.fSort.value=n.sort,h.fFull.checked=n.full,h.fFull.disabled=!rn(n),h.fFull.closest(".switch").classList.toggle("is-disabled",!rn(n)),document.activeElement!==h.fFrom&&(h.fFrom.value=n.from||""),document.activeElement!==h.fTo&&(h.fTo.value=n.to||""),[h.fFrom,h.fTo].forEach(a=>a.setAttribute("aria-invalid","false")),h.fFrom.max=h.fTo.max=String(new Date().getFullYear()+1),(n.field!=="all"||n.from||n.to)&&(h.moreFilters.open=!0);let t=oa(n);h.fReset.hidden=t===0,h.filtersCount.hidden=t===0,h.filtersCount.textContent=String(t),m.box.setValue(n.q)}function Ji(n){if(!n){h.catTitle.textContent=o("cat.title"),h.catDesc.textContent=o("cat.desc"),h.catCrumb.textContent=o("cat.crumb");return}let t=s(H(n));h.catTitle.textContent=H(n),h.catDesc.textContent=Gn(`genre.${n.id}.desc`)?o(`genre.${n.id}.desc`):n.subs.map(un).join(", "),h.catCrumb.innerHTML=`<a href="#/books">${s(o("cat.crumb"))}</a><span aria-hidden="true">/</span><span>${t}</span>`}function Zi(n,t){if(h.subsRow.hidden=!t,!t)return;let a=(e,i)=>{let r=e?O().filter(u=>u.genre===t.id&&u.subjects.includes(e)).length:0;return`<button type="button" class="chip" data-sub="${s(e)}" aria-pressed="${n.sub===e}">${s(i)}${r?`<span class="chip-n">${r}</span>`:""}</button>`};h.subsStrip.innerHTML=a("",o("sub.all"))+t.subs.map(e=>a(e,un(e))).join("")}function At(){let n=m.state,t=M.find(a=>a.id===n.genre);Ji(t),Zi(n,t)}function le(n,t,a,e){let i=new Set(e?n.docs.map(u=>u.key):[]),r=t.docs.filter(u=>!i.has(u.key));return{docs:e?n.docs.concat(r):r,fresh:r,numFound:t.numFound,page:a,exhausted:!r.length}}var ue=n=>!n.exhausted&&n.docs.length<n.numFound&&n.page<500;var ce=new Map,de=new Set;function Rn(n,t){ce=n||new Map,de=t||new Set}var Zn=n=>ce.get(n)||null,nt=()=>de;function me(n,t,a){return n.source==="local"&&Zn(n.uid)?F.markup(t,nt()):ft(t,a)}function nr(n){let t=Zn(n.uid);if(!t||!t.pages.length)return"";let a=t.pages[0],e=F.snippet(n.id,a,nt(),120);return e?`<a class="bcard-hit" href="${s(dn(n,kt(n,a)))}"><b>${s(V(n,a))}</b> ${e}</a>`:""}function tr(n){let t=cn(n);return t==="local"?n.format==="pdf"?o("card.localPdf",{n:n.pageCount}):o("card.localText",{n:n.chapters.length}):o("card."+t)}function R(n,{query:t="",hint:a=""}={}){wt(n);let e=cn(n)==="local"?A.percent(n):0,i=Y(n),r=[On(n),n.year].filter(Boolean).join(", ");return`<article class="bcard" data-uid="${s(n.uid)}">
      <div class="bcard-cover">${bn(n,{hint:a})}</div>
      <h3 class="bcard-title"><a href="${s(qt(n))}">${me(n,i,t)}</a></h3>
      <p class="bcard-author">${me(n,r,t)}</p>
      <p class="bcard-access">${s(tr(n))}</p>
      ${nr(n)}
      ${e?`<div class="bcard-progress" title="${e}%"><span style="width:${e}%"></span></div>`:""}
    </article>`}function kn(n){return`<div class="bcard sk-card" aria-hidden="true"><span class="sk sk-cover"></span>
      <span class="sk sk-line w90"></span><span class="sk sk-line w50"></span><span class="sk sk-line w40"></span></div>`.repeat(n)}var ar=n=>`<button type="button" class="btn ${n.primary?"btn-red":"btn-outline"}" ${n.attrs}>${n.icon?w[n.icon]:""}<span>${s(n.label)}</span></button>`;function $n({icon:n="search",title:t="",text:a="",list:e=[],actions:i=[],extraHtml:r=""}){return`<div class="state" role="status">
      <div class="state-ico">${w[n]||w.info}</div>
      <h3>${s(t)}</h3>
      ${a?`<p>${s(a)}</p>`:""}
      ${r}
      ${e.length?`<ul>${e.map(u=>`<li>${s(u)}</li>`).join("")}</ul>`:""}
      ${i.length?`<div class="state-actions">${i.map(ar).join("")}</div>`:""}
    </div>`}function mn(n,t,a=""){let e=n==="error";return`<div class="alert${e?" alert-error":""}" role="${e?"alert":"note"}">
      ${e?w.alert:w.info}<div class="alert-body"><span>${s(t)}</span>${a}</div></div>`}var J=n=>o("err."+(n&&n.code||"unknown"));var er=6,ir=()=>`<button type="button" class="btn btn-outline btn-sm" data-cat="retry">${w.refresh}<span>${s(o("err.retry"))}</span></button>`;function sa(n,t,a,e){m.box.showResults(t.slice(0,er),a,n,e)}function rr(n,t){let a=Q(n),e=Lt(n);Rn(e.context,e.matched);let i=rn(n);m.mode="grid",m.results=ra({local:e.books,ctx:e,loading:i,olUsed:i}),_n(),t&&((!i||m.results.local.length)&&sa(a,e.books,e.books.length,e),i&&m.box.setLoading(!0))}function or(n,t,a){let e=m.results;if(t){e.loadingMore=!1,e.moreError=n,Ct();return}e.loading=!1,e.error=n,_n(),a&&(e.local.length?sa(Q(m.state),e.local,e.local.length,e.ctx):m.box.showError(J(n)))}async function It({append:n=!1,fromTyping:t=!1}={}){m.shelvesController&&m.shelvesController.abort(),m.controller&&m.controller.abort();let a=new AbortController;m.controller=a;let e=m.state,i=n?m.results.page+1:1;if(n)m.results.loadingMore=!0,m.results.moreError=null,Ct();else if(rr(e,t),!rn(e))return;try{let r=await gn(Bn(e,i),{signal:a.signal});if(a!==m.controller)return;let u=m.results,d=le(u,r,i,n);Object.assign(u,d,{loading:!1,loadingMore:!1}),n?ur(d.fresh):_n(),t&&sa(Q(e),u.local.concat(u.docs),u.local.length+u.numFound,u.ctx)}catch(r){if(en(r)||a!==m.controller)return;or(r,n,t)}finally{a===m.controller&&m.box.setLoading(!1)}}function sr(n,t){let a=[];n.full&&t.olUsed&&a.push({label:o("empty.fullOff"),attrs:'data-cat="full-off"',primary:!0,icon:"lock"}),oa(n)&&a.push({label:o("empty.reset"),attrs:'data-cat="reset"',icon:"refresh"});let e=t.ctx&&t.ctx.suggestion,i=e?`<p class="did-you-mean">${s(o("search.didYouMean"))} <button type="button" class="link-btn" data-cat="suggest" data-q="${s(e)}">${s(e)}</button></p>`:"",r=[o("empty.tip1"),o("empty.tipScript"),o("empty.tip2"),o("empty.tip3")];return $n({icon:"search",title:o("empty.title"),text:o("empty.text"),extraHtml:i,list:r,actions:a})}function lr(n,t,a,e){let i="";if(t.error&&(i+=mn("error",o("err.partial")+" "+J(t.error),ir())),t.olUsed&&n.full&&t.numFound<tn.pageSize&&!t.error){let d=`<button type="button" class="btn btn-outline btn-sm" data-cat="full-off">${s(o("res.showAll"))}</button>`;i+=mn("info",o("res.fullNote"),d)}let r=t.olUsed?o("res.split",{a:an(t.local.length),b:an(t.numFound)}):o("src.local")+(a&&t.local.length?" · "+o("search.inText"):""),u=t.local.concat(t.docs).map(d=>R(d,{query:a,hint:n.genre})).join("");return i+`<div class="res-head"><h2>${s(o("res.found",{n:an(e)}))}</h2><small>${s(r)}</small></div><div class="books" id="resultsGrid" data-hint="${s(n.genre)}">${u}</div><div class="more" id="moreBox"></div>`}function _n(){m.mode="grid";let n=m.state,t=m.results,a=Q(n),e=t.local.length+t.numFound;h.catBody.setAttribute("aria-busy",String(t.loading));let i="";n.lang==="uzb"&&t.olUsed&&(i+=mn("info",o("res.uzbNote"))),n.type&&n.src!=="local"&&(i+=mn("info",o("f.typeNote")));let r=t.error&&!t.local.length;if(t.loading){let u=t.local.map(d=>R(d,{query:a,hint:n.genre})).join("");i+=`<div class="res-head"><h2>${s(o("res.searching"))}</h2></div>`,i+=`<div class="books" data-hint="${s(n.genre)}">${u}${kn(t.local.length?6:10)}</div>`}else r?i+=$n({icon:t.error.code==="offline"?"wifiOff":"alert",title:o("err.title"),text:J(t.error),actions:[{label:o("err.retry"),attrs:'data-cat="retry"',primary:!0,icon:"refresh"}]}):e===0?i+=sr(n,t):i+=lr(n,t,a,e);h.catBody.innerHTML=i,!t.loading&&e>0&&!r&&Ct()}function ur(n){let t=v("#resultsGrid");if(!t){_n();return}let a=t.children.length,e=Q(m.state);t.insertAdjacentHTML("beforeend",n.map(u=>R(u,{query:e,hint:m.state.genre})).join("")),Ct();let i=t.children[a],r=i&&i.querySelector(".bcard-title button");r&&r.focus({preventScroll:!0})}function Ct(){let n=v("#moreBox");if(!n)return;let t=m.results,a=t.local.length+t.docs.length,e=t.local.length+t.numFound,i=ue(t),r=e?Math.round(a/e*100):100,u=`<small>${s(o("res.shown",{a:an(a),b:an(e)}))}</small>
        <div class="more-bar" aria-hidden="true"><span style="width:${r}%"></span></div>`;if(t.moreError){let S=`<button type="button" class="btn btn-outline btn-sm" data-cat="more">${w.refresh}<span>${s(o("err.retry"))}</span></button>`;u+=mn("error",J(t.moreError),S)}else if(i){let S=t.loadingMore?o("res.loadingMore"):o("res.more");u+=`<button type="button" class="btn btn-red" data-cat="more"${t.loadingMore?" disabled":""}>${s(S)}</button>`}n.innerHTML=u;let d=v("#resultsGrid");t.loadingMore?d&&!d.querySelector(".sk-card")&&d.insertAdjacentHTML("beforeend",kn(4)):d&&d.querySelectorAll(".sk-card").forEach(S=>S.remove())}var cr=4;function dr(n){let t=A.get(n.id),a=A.percent(n),e=n.format==="pdf"?V(n,t.last||1):L((n.chapters[t.last]||n.chapters[0]).title);return`<a class="cont-item" href="${s(dn(n))}">${bn(n)}
      <span class="cont-text"><b>${s(L(n.title))}</b><small>${s(e)} · ${a}%</small>
      <span class="bcard-progress"><span style="width:${a}%"></span></span></span></a>`}function Pt(){let n=O().filter(t=>A.get(t.id)&&A.percent(t)<100).sort((t,a)=>(A.get(a.id).at||0)-(A.get(t.id).at||0)).slice(0,cr);return n.length?`<section class="shelf"><div class="shelf-head"><div class="shelf-title"><h2 id="contTitle">${s(o("cont.title"))}</h2></div></div>
      <div class="cont-row">${n.map(dr).join("")}</div></section>`:""}function mr(n,t,a){let e=Lt({...t,genre:n.id,sub:""}).books;if(!a&&!e.length)return"";let i=e.length?o("genres.local",{n:e.length}):"",r=e.map(u=>R(u,{hint:n.id})).join("");return`<section class="shelf" data-shelf="${s(n.id)}" data-hint="${s(n.id)}">
          <div class="shelf-head">
            <div class="shelf-title">
              <div><h2>${s(H(n))}</h2><small data-shelf-count>${s(i)}</small></div></div>
            <a class="shelf-link" href="${s(D({...t,genre:n.id,sub:""}))}">${s(o("shelf.seeAll"))}${w.arrow}</a>
          </div>
          <div class="hs">${Hn("prev")}<div class="hs-track" data-shelf-track>${r}<span class="ol-slot">${a?kn(e.length?3:6):""}</span></div>${Hn("next")}</div>
        </section>`}function la({fromMemory:n=!1}={}){m.mode="shelves",m.controller&&m.controller.abort(),m.shelvesController&&m.shelvesController.abort(),n||(m.shelfData={}),m.shelvesController=new AbortController,m.shelfObserver&&m.shelfObserver.disconnect(),h.catBody.setAttribute("aria-busy","false"),Rn(new Map,new Set);let t=m.state,a=rn(t),e=Pt();t.lang==="uzb"&&a&&(e+=mn("info",o("res.uzbNote"))),t.type&&t.src!=="local"&&(e+=mn("info",o("f.typeNote")));let i=M.map(r=>mr(r,t,a)).filter(Boolean);if(e+=i.join(""),!i.length){let r={label:o("empty.reset"),attrs:'data-cat="reset"',icon:"refresh"};e+=$n({icon:"search",title:o("empty.title"),text:o("shelf.empty"),actions:[r]})}h.catBody.innerHTML=e,h.catBody.querySelectorAll(".hs").forEach(yn),a&&hr()}function hr(){let n=Array.from(h.catBody.querySelectorAll("[data-shelf]"));if(!("IntersectionObserver"in window)){n.forEach(Ot);return}m.shelfObserver=new IntersectionObserver(t=>{t.forEach(a=>{a.isIntersecting&&(m.shelfObserver.unobserve(a.target),Ot(a.target))})},{rootMargin:"600px 0px"}),n.forEach(t=>m.shelfObserver.observe(t))}async function fr(n,t,a){let e=m.shelvesController.signal;a.innerHTML=kn(t?3:6);let i={...m.state,genre:n,sub:"",q:""};try{let r=await gn(Bn(i,1),{signal:e});return{docs:r.docs,numFound:r.numFound}}catch(r){return en(r)?null:{error:r}}}async function Ot(n){let t=M.find(d=>d.id===n.dataset.shelf);if(!t)return;let a=n.querySelector(".ol-slot"),e=n.querySelectorAll('.bcard[data-uid^="local:"]').length,i=m.shelvesController.signal,r=m.shelfData[t.id];if(!r||r.error){if(r=await fr(t.id,e,a),!r||i.aborted)return;m.shelfData[t.id]=r}let u=e?[o("genres.local",{n:e})]:[];if(r.error)a.innerHTML=`<div class="shelf-msg"><span>${s(J(r.error))}</span>
          <button type="button" class="btn btn-outline btn-sm" data-cat="retry-shelf">${w.refresh}<span>${s(o("err.retry"))}</span></button></div>`;else if(r.docs.length)u.push(o("shelf.count",{n:an(r.numFound)})),a.innerHTML=r.docs.map(d=>R(d,{hint:t.id})).join("");else{u.push(o("shelf.count",{n:0}));let d=m.state.full?`<button type="button" class="btn btn-outline btn-sm" data-cat="full-off">${s(o("empty.fullOff"))}</button>`:"";a.innerHTML=e?"":`<div class="shelf-msg"><span>${s(o("shelf.empty"))}</span>${d}</div>`}n.querySelector("[data-shelf-count]").textContent=u.join(" · ")}var pr=["catTitle","catDesc","catCrumb","subsRow","subsStrip","subsScroller","filters","filtersToggle","filtersCount","filtersClose","filtersDone","filtersBackdrop","moreFilters","fGenre","fLang","fField","fFrom","fTo","fSort","fFull","fReset","fSrc","fType","catBody"],fe="(max-width: 999px)",gr=700,br=()=>!m.state.genre&&!Q(m.state);function pe({fromTyping:n=!1}={}){br()?(n&&m.box.hide(),la()):It({fromTyping:n})}function Z(n,{fromTyping:t=!1}={}){let a=vn({...m.state,...n});Jn(a)!==Jn(m.state)&&(m.state=a,history.replaceState(null,"",D(a)),Tt(),At(),pe({fromTyping:t}))}var ge=()=>Z({field:"all",lang:"",from:null,to:null,full:N.full,sort:"",sub:"",src:"",type:""});function yr(n){let t=n.target.closest("[data-cat]");if(!t)return;let a=t.dataset.cat;if(a==="retry")It();else if(a==="more")It({append:!0});else if(a==="full-off")Z({full:!1});else if(a==="reset")ge();else if(a==="suggest")Z({q:t.dataset.q||""});else if(a==="retry-shelf"){let e=t.closest("[data-shelf]");e&&(delete m.shelfData[e.dataset.shelf],Ot(e))}}function vr(){let n=()=>{[h.fFrom,h.fTo].every(e=>{let i=e.value===""||zt(e.value)!==null;return e.setAttribute("aria-invalid",String(!i)),i})&&Z({from:h.fFrom.value,to:h.fTo.value})},t=xt(n,gr);[h.fFrom,h.fTo].forEach(a=>{a.addEventListener("input",t),a.addEventListener("change",()=>{t.cancel(),n()})})}function Ht(n){h.filters.classList.toggle("open",n),h.filtersBackdrop.hidden=!n,h.filtersToggle.setAttribute("aria-expanded",String(n)),n?(Dn.lock("filters"),h.filtersClose.focus()):Dn.unlock("filters")}function he(){h.filters.classList.contains("open")&&(Ht(!1),h.filtersToggle.focus())}function kr(n){location.hash=D({...m.state,genre:n,sub:""})}function qr(){let n={src:"src",type:"type",lang:"lang"};h.filters.addEventListener("change",t=>{let a=t.target;a.name==="genre"?kr(a.value):n[a.name]&&Z({[n[a.name]]:a.value})}),h.fField.addEventListener("change",()=>Z({field:h.fField.value})),h.fSort.addEventListener("change",()=>Z({sort:h.fSort.value})),h.fFull.addEventListener("change",()=>Z({full:h.fFull.checked})),h.fReset.addEventListener("click",ge),vr(),h.filtersToggle.addEventListener("click",()=>Ht(!0)),[h.filtersClose,h.filtersDone,h.filtersBackdrop].forEach(t=>t.addEventListener("click",he)),h.filters.addEventListener("keydown",t=>{t.key==="Escape"&&he()}),window.matchMedia(fe).addEventListener("change",t=>{t.matches||Ht(!1)}),h.subsStrip.addEventListener("click",t=>{let a=t.target.closest("[data-sub]");a&&Z({sub:a.dataset.sub})})}function be(){pr.forEach(n=>{h[n]=v("#"+n)}),m.box=St(v("#catSearch"),{onQuery:n=>Z({q:n},{fromTyping:!0}),onSubmit:n=>{Z({q:n}),window.matchMedia(fe).matches&&(m.box.input.blur(),h.catBody.scrollIntoView({behavior:"smooth",block:"start"}))}}),qr(),h.catBody.addEventListener("click",yr),yn(h.subsScroller),G(()=>{m.visible&&(Tt(),At(),m.mode==="grid"?_n():m.mode==="shelves"&&la({fromMemory:!0}))})}function ua(n){let t=m.visible,a=Jn(m.state);m.visible=!0,m.state=n,Tt(),At();let e=Jn(n)!==a;(!t||e||!m.mode)&&pe(),(!t||e)&&window.scrollTo(0,0)}function ye(){m.visible=!1,h.filters&&Ht(!1),m.controller&&m.controller.abort(),m.shelvesController&&m.shelvesController.abort(),m.box&&m.box.hide()}var xr={spb:"Санкт-Петербург, Университетская набережная, 7-9",tas:"Ташкент, улица Шахрисабз, 16"},zr=4e3;function ve(){X("[data-map]").forEach(n=>{let t=encodeURIComponent(xr[n.dataset.map]);n.innerHTML=`<a class="btn btn-outline btn-sm" href="https://yandex.ru/maps/?text=${t}" target="_blank" rel="noopener noreferrer">${s(o("map.y"))}</a><a class="btn btn-outline btn-sm" href="https://www.google.com/maps/search/?api=1&amp;query=${t}" target="_blank" rel="noopener noreferrer">${s(o("map.g"))}</a>`})}var Bt=null;function Ft(){let n=v("#contacts");n.scrollIntoView({behavior:"smooth",block:"start"}),Bt&&Bt.stop();let t=()=>{let u=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;Math.abs(n.getBoundingClientRect().top-u)>8&&n.scrollIntoView({behavior:"auto",block:"start"})},a="ResizeObserver"in window?new ResizeObserver(t):null,e=["wheel","touchstart","keydown"],i=()=>{a&&a.disconnect(),clearTimeout(r),e.forEach(u=>window.removeEventListener(u,i)),Bt=null},r=setTimeout(i,zr);a&&a.observe(v("#main")),e.forEach(u=>window.addEventListener(u,i,{passive:!0})),"onscrollend"in window&&window.addEventListener("scrollend",t,{once:!0}),Bt={stop:i},n.focus({preventScroll:!0}),n.classList.remove("contacts-flash"),n.offsetWidth,n.classList.add("contacts-flash")}function ke(){ve(),G(ve)}var ca=6,wr=[{genre:"economics",sub:"insurance",src:"local"},{genre:"law",sub:"conflict of laws",src:"local"},{genre:"law",sub:"maritime law",src:"local"},{genre:"programming",sub:"management information systems",src:"local"},{genre:"law",sub:"political science",src:"local"}],$r=n=>O().filter(t=>t.genre===n).length;function Sr(n){let t=Gn(`genre.${n.id}.desc`)?`<p>${s(o(`genre.${n.id}.desc`))}</p>`:"",a=n.subs.map(e=>`<a href="${s(D({genre:n.id,sub:e}))}">${s(un(e))}</a>`).join("");return`<li class="sec-item">
      <div>
        <h3><a href="#/genre/${s(n.id)}">${s(H(n))}</a></h3>
        <span class="sec-count">${s(o("genres.local",{n:$r(n.id)}))} · ${s(o("genres.ol"))}</span>
      </div>
      <div>${t}<div class="sec-subs">${a}</div></div>
    </li>`}function Mr(){return O().filter(n=>n.format==="pdf").sort((n,t)=>(t.added||"").localeCompare(n.added||"")||(t.year||0)-(n.year||0))}function Lr(){let n=Pt(),t=v("#homeContinue");t.hidden=!n,t.innerHTML=n?`<div class="container">${n}</div>`:""}function da(){Lr(),v("#genreList").innerHTML=M.map(Sr).join(""),v("#arrivalsTrack").innerHTML=Mr().map(n=>R(n)).join(""),v("#heroTags").innerHTML=`<span>${s(o("hero.popular"))}</span>`+wr.map(n=>`<a class="tag" href="${s(D(n))}">${s(un(n.sub))}</a>`).join("")}function qe(){let n=null,t=St(v("#heroSearch"),{async onQuery(a){if(n&&n.abort(),!a){t.setLoading(!1);return}n=new AbortController;let e=n,i=vn({...N,q:a}),r=Mt(i,O(),F,{titleOf:d=>L(d.title),locale:U()}),u=r.books;if(Rn(r.context,r.matched),u.length&&t.showResults(u.slice(0,ca),u.length,a,r),!!rn(i)){t.setLoading(!0);try{let d=await gn(Bn(i,1),{signal:e.signal});t.showResults(u.concat(d.docs).slice(0,ca),u.length+d.numFound,a,r)}catch(d){if(en(d))return;u.length?t.showResults(u.slice(0,ca),u.length,a,r):t.showError(J(d))}finally{e===n&&t.setLoading(!1)}}},onSubmit(a){n&&n.abort(),location.hash=D({q:a})}})}var ze="eb-shelf",jr=200,we=new Set,Er=["source","uid","key","title","authors","year","coverId","subjects","languages","editionCount","pages","access","ia"],Tr=n=>n.source==="ol"?Object.fromEntries(Er.map(t=>[t,n[t]])):null;function tt(){let n=j.get(ze,[]);return Array.isArray(n)?n.filter(t=>t&&typeof t.uid=="string"):[]}function xe(n){j.set(ze,n.slice(0,jr)),we.forEach(t=>t(n.length))}var on={items:()=>tt(),has:n=>tt().some(t=>t.uid===n),count:()=>tt().length,add(n){this.has(n.uid)||xe([{uid:n.uid,book:Tr(n),at:Date.now()},...tt()])},remove(n){xe(tt().filter(t=>t.uid!==n))},toggle(n){return this.has(n.uid)?(this.remove(n.uid),!1):(this.add(n),!0)},onChange:n=>we.add(n)};var $e="home",Ar=new Set(["home","books","shelf"]);function hn(n){$e=n;let t=M.some(i=>i.id===n),a=Ar.has(n)?n:t?"books":"",e=(i,r)=>{i.classList.toggle("active",r),r?i.setAttribute("aria-current","page"):i.removeAttribute("aria-current")};X("#nav a").forEach(i=>e(i,i.dataset.nav===n)),X(".tabbar a").forEach(i=>e(i,i.dataset.nav===a))}function ma(n=on.count()){X("[data-shelf-count]").forEach(t=>{t.hidden=!n,t.textContent=String(n)})}function at(){v("#nav").classList.remove("open"),v("#burger").setAttribute("aria-expanded","false")}function ha(){let n=(t,a,e,i)=>`<a href="${s(t)}" data-nav="${s(a)}">${w[i]||""}<span>${s(e)}</span></a>`;v("#nav").innerHTML=n("#/","home",o("nav.home"),"home")+n("#/books","books",o("nav.catalog"),"grid")+M.map(t=>n(`#/genre/${t.id}`,t.id,H(t),t.icon)).join("")+`<a href="#/shelf" data-nav="shelf">${w.bookmark}<span>${s(o("nav.shelf"))}</span><span class="count" data-shelf-count hidden></span></a><a href="#/contacts" data-action="contacts" data-nav="contacts">${w.phone}<span>${s(o("nav.contacts"))}</span></a>`,hn($e),ma(),v("#footerGenres").innerHTML=M.map(t=>`<li><a href="#/genre/${s(t.id)}">${s(H(t))}</a></li>`).join("")+`<li><a href="#/books">${s(o("genres.all"))}</a></li>`}function fa(n=document){X("[data-icon]",n).forEach(t=>{let a=w[t.dataset.icon];a&&!t.firstElementChild&&t.insertAdjacentHTML("afterbegin",a)})}function pa(){X(".lang button").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.lang===U())))}function Ir(){let n=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",n),j.set("eb-theme",n)}function Se({onContacts:n}){document.addEventListener("click",a=>{if(a.target.closest('[data-action="theme"]')){Ir();return}if(a.target.closest('[data-action="contacts"]')){a.preventDefault(),at(),n(),hn("contacts");return}let e=a.target.closest("[data-scroll]");if(e){let i=document.getElementById(e.dataset.scroll);i&&i.scrollIntoView({behavior:"smooth"});return}!a.target.closest("#nav")&&!a.target.closest("#burger")&&at()}),X(".lang button").forEach(a=>a.addEventListener("click",()=>ja(a.dataset.lang))),v("#burger").addEventListener("click",()=>{let a=v("#nav").classList.toggle("open");v("#burger").setAttribute("aria-expanded",String(a))}),document.addEventListener("keydown",a=>{a.key==="Escape"&&v("#nav").classList.contains("open")&&(at(),v("#burger").focus())});let t=v("#hdr");window.addEventListener("scroll",()=>t.classList.toggle("scrolled",window.scrollY>10),{passive:!0}),v("#year").textContent=String(new Date().getFullYear())}var Cr=12,Pr=10;function Or(n){return String(n).replace(/\r/g,"").replace(/^\s*\[\d+\]:.*$/gm,"").replace(/\[([^\]]+)\]\((?:[^)]+)\)/g,"$1").replace(/\[([^\]]+)\]\[\d+\]/g,"$1").replace(/^[-*_]{3,}\s*$/gm,"").replace(/[*_]{2}([^*_]+)[*_]{2}/g,"$1").trim().split(/\n\s*\n/).map(a=>a.trim()).filter(Boolean).slice(0,Cr).map(a=>`<p>${s(a).replace(/\n/g,"<br>")}</p>`).join("")}var W=(n,t)=>t==null||t===""?"":`<div><small>${s(n)}</small><b title="${s(t)}">${s(t)}</b></div>`;function Hr(n){let t=(n.languages||[]).slice(0,3).map(La).join(", ");return zn(n)?W(o("md.year"),n.year||o("meta.noYear"))+W(o("md.langs"),t)+W(o("md.pages"),n.pageCount)+W(o("md.type"),o("type."+n.type)):n.source==="local"?W(o("md.year"),n.year)+W(o("md.langs"),t)+W(o("md.chapters"),n.chapters.length)+W(o("md.level"),o("level."+n.level)):W(o("md.year"),n.year||o("meta.noYear"))+W(o("md.langs"),t||"—")+W(o("md.editions"),n.editionCount)+W(o("md.pages"),n.pages)}function Br(n,t){return n.source==="local"?`<p>${s(L(n.description))}</p>`:t==="loading"?'<span class="sk sk-line w90"></span><span class="sk sk-line w90 sk-gap"></span><span class="sk sk-line w70 sk-gap"></span>':t&&t.error?`<p>${s(o("md.descErr"))} <button type="button" class="bp-toggle" data-bp="retry">${s(o("err.retry"))}</button></p>`:(t&&t.description?Or(t.description):"")||`<p class="bp-empty">${s(o("md.noDesc"))}</p>`}var et=(n,t)=>`<div class="bp-section"><h3>${s(n)}</h3>${t}</div>`;function Fr(n){let t=Zn(n.uid);if(!t||!t.pages.length)return"";let a=t.pages.slice(0,6).map(e=>{let i=F.snippet(n.id,e,nt(),150);return`<li><a href="${s(dn(n,kt(n,e)))}"><b>${s(V(n,e))}</b><span>${i}</span></a></li>`});return et(o("md.hits"),`<ul class="bp-hits">${a.join("")}</ul>`)}function Nr(n){if(!zn(n)||!Qn(n))return"";let t=Array.from({length:n.pageCount},(a,e)=>{let i=e+1;return`<a href="${s(dn(n,i))}" aria-label="${s(V(n,i))}">
        <span class="bp-thumb" style="aspect-ratio:1/${n.ratios[e]}"><img src="${s(Xn(n,i))}" alt="" loading="lazy" decoding="async"></span>
        <small>${i}</small></a>`});return et(o("md.pagesTitle"),`<div class="bp-pages">${t.join("")}</div>`)}function Dr(n,t){let a=M.find(e=>e.id===n.genre);return a&&a.subs.includes(t)?D({genre:a.id,sub:t,src:"local"}):D({q:un(t),field:"subject"})}function Rr(n){let t=n.subjects.filter(e=>e&&e.length<60).slice(0,Pr);if(!t.length)return"";let a=t.map(e=>n.source==="local"?`<a href="${s(Dr(n,e))}">${s(un(e))}</a>`:`<a href="${s(D({q:e,field:"subject"}))}">${s(e)}</a>`);return et(o("md.subjects"),`<div class="bp-subjects">${a.join("")}</div>`)}function _r(n){if(n.source!=="local"||zn(n))return"";let t=n.chapters.map((a,e)=>`<li><a href="#/read/local/${encodeURIComponent(n.id)}/${e}"><i>${e+1}</i>${s(L(a.title))}</a></li>`);return et(o("md.toc"),`<ol class="bp-toc">${t.join("")}</ol>`)}function Kr(n){return zn(n)?o("note.localPdf",{n:n.pageCount}):o("note."+cn(n))}function Ur(n,t){let a=o(t?"shelf.remove":"shelf.add");return`<button type="button" class="btn btn-outline" data-bp="shelf" aria-pressed="${t}">${w.bookmark}<span>${s(a)}</span></button>`}function Gr(n){let t=M.find(e=>e.id===n.genre),a=t?`<a href="#/genre/${s(t.id)}">${s(H(t))}</a><span aria-hidden="true">/</span>`:"";return`<nav class="crumbs" aria-label="${s(o("nav.crumbs"))}"><a href="#/books">${s(o("cat.crumb"))}</a><span aria-hidden="true">/</span>${a}<span>${s(Y(n))}</span></nav>`}function Me(n,{hint:t="",details:a=null,onShelf:e=!1}={}){let i=n.source==="ol"?`<p class="bp-source"><a href="${s(vt(n.key))}" target="_blank" rel="noopener noreferrer">${s(o("md.source"))}</a></p>`:"";return`<div class="container bp">
      ${Gr(n)}
      <div class="bp-grid">
        <div class="bp-cover">${bn(n,{size:"L",hint:t})}</div>
        <div class="bp-info">
          <p class="bp-authors">${s(On(n))}</p>
          <h1 class="bp-title" id="bpTitle" tabindex="-1">${s(Y(n))}</h1>
          ${n.publisher?`<p class="bp-publisher">${s(n.publisher)}</p>`:""}
          <div class="bp-meta">${Hr(n)}</div>
          <p class="bp-note">${s(Kr(n))}</p>
          <div class="bp-actions">${ie(n)}${Ur(n,e)}</div>
          ${Fr(n)}
          ${et(o("md.desc"),`<div class="bp-desc" id="bpDesc">${Br(n,a)}</div><button type="button" class="bp-toggle" data-bp="toggle" hidden></button>`)}
          ${Nr(n)}
          ${_r(n)}
          ${Rr(n)}
          ${i}
        </div>
      </div>
      <section class="bp-similar" id="bpSimilar" aria-labelledby="bpSimilarTitle" hidden></section>
    </div>`}var Yr=260,ga=10,$={root:null,book:null,details:null,controller:null};function it({focus:n=!1}={}){let t=$.book;$.root.innerHTML=Me(t,{details:$.details,onShelf:on.has(t.uid)});let a=v("#bpDesc",$.root),e=v('[data-bp="toggle"]',$.root);a&&e&&a.scrollHeight>Yr&&(a.classList.add("clamped"),e.hidden=!1,e.textContent=o("md.more")),n&&v("#bpTitle",$.root).focus({preventScroll:!0}),Wr()}async function je(){let n=$.book;if(n.source==="ol"){$.details="loading",it();try{$.details=await Ua(n.key,{signal:$.controller.signal})}catch(t){if(en(t))return;$.details={error:t}}$.book===n&&it()}}async function Vr(n,t){return n.source==="local"?O().filter(e=>e.genre===n.genre&&e.id!==n.id).slice(0,ga):n.subjects.length?(await gn({subject:n.subjects[0],limit:ga+1},{signal:t})).docs.filter(e=>e.key!==n.key).slice(0,ga):[]}var Le=null,ba=[];async function Wr(){let n=v("#bpSimilar",$.root),t=$.book,a=e=>{n.hidden=!e.length,n.innerHTML=`<h2 id="bpSimilarTitle">${s(o("book.similar"))}</h2>
      <div class="hs">${Hn("prev")}<div class="hs-track">${e.map(i=>R(i)).join("")}</div>${Hn("next")}</div>`,yn(v(".hs",n))};if(Le===t.uid){a(ba);return}t.source==="ol"&&a([]);try{ba=await Vr(t,$.controller.signal),Le=t.uid,$.book===t&&a(ba)}catch{}}async function Xr(n,t){if(n==="local")return ht(t);let a="/works/"+t,e="ol:"+a;return $t(e)||(on.items().find(r=>r.uid===e)||{}).book||Ya(a,{signal:$.controller.signal})}async function Ee(n,t){$.controller&&$.controller.abort(),$.controller=new AbortController;let a=$.controller.signal,e=n==="local"?`local:${t}`:`ol:/works/${t}`;(!$.book||$.book.uid!==e)&&($.root.innerHTML=`<div class="container bp"><div class="books">${kn(1)}</div></div>`);let i;try{i=await Xr(n,t)}catch(r){return en(r)||($.root.innerHTML=`<div class="container bp">${$n({icon:"alert",title:o("err.title"),text:J(r)})}</div>`),!0}return a.aborted?!0:i?($.book=i,$.details=null,it({focus:!0}),je(),!0):!1}function Te(){$.controller&&$.controller.abort()}function Qr(n){let t=n.target.closest("[data-bp]");if(!(!t||!$.book)){if(t.dataset.bp==="shelf")on.toggle($.book),it(),v('[data-bp="shelf"]',$.root).focus();else if(t.dataset.bp==="retry")je();else if(t.dataset.bp==="toggle"){let a=v("#bpDesc",$.root).classList.toggle("clamped");t.textContent=o(a?"md.more":"md.less")}}}function Ae(){$.root=v("#view-book"),$.root.addEventListener("click",Qr),G(()=>{$.book&&!$.root.hidden&&it()})}var Nt=null;function Jr(){let n=new Map(O().map(t=>[t.uid,t]));return on.items().map(t=>n.get(t.uid)||t.book).filter(Boolean)}function Zr(){return`<div class="state">
      <p>${s(o("shelf.emptyText"))}</p>
      <div class="state-actions"><a class="btn btn-red" href="#/books">${s(o("shelf.toCatalog"))}</a></div>
    </div>`}function Ie(){let n=Jr();Nt.innerHTML=`<div class="container shelf-page">
      <h1 tabindex="-1" id="shelfTitle">${s(o("shelf.title"))}</h1>
      <p class="shelf-lead">${s(n.length?o("shelf.lead"):"")}</p>
      ${n.length?`<div class="books">${n.map(t=>R(t)).join("")}</div>`:Zr()}
    </div>`}function Ce(){Ie(),v("#shelfTitle",Nt).focus({preventScroll:!0})}function Pe(){Nt=v("#view-shelf"),G(()=>{Nt.hidden||Ie()})}var rt=[.5,.65,.8,1,1.25,1.5,2],Dt=3,Sn={min:15,max:26,fallback:19},l={},c={mode:null,book:null,chapter:0,page:1,iaId:null,returnHash:"#/books",fromApp:!1,lastFocus:null,renderedPdf:null,pageObserver:null,scrollingTo:!1,scrollTimer:null,view:j.get("eb-pdf-view","pages"),zoom:j.get("eb-pdf-zoom",Dt),fit:j.get("eb-pdf-fit",!0),fontSize:j.get("eb-fs",Sn.fallback)};["pages","pdf"].includes(c.view)||(c.view="pages");(!Number.isInteger(c.zoom)||c.zoom<0||c.zoom>=rt.length)&&(c.zoom=Dt);typeof c.fit!="boolean"&&(c.fit=!0);(!Number.isInteger(c.fontSize)||c.fontSize<Sn.min||c.fontSize>Sn.max)&&(c.fontSize=Sn.fallback);var Mn=(n,t)=>`#/read/local/${encodeURIComponent(n.id)}/${t}`;function Rt(n){c.fontSize=Math.min(Sn.max,Math.max(Sn.min,n)),j.set("eb-fs",c.fontSize),l.rdContent.style.setProperty("--rfs",c.fontSize+"px")}function no(n){let t=U(),a=n.content[t]&&n.content[t].length?n.content[t]:n.content.ru,e=!0;return a.map(i=>{if(i&&typeof i=="object"&&typeof i.code=="string")return`<pre><code>${s(i.code)}</code></pre>`;let r=e?' class="first"':"";return e=!1,`<p${r}>${s(i)}</p>`}).join("")}function to(n,t){let a=(A.get(n.id)||{max:-1}).max,e=n.chapters.map((i,r)=>{let u=r<=a&&r!==t,d=[r===t?"active":"",u?"done":""].join(" ").trim(),S=r===t?' aria-current="page"':"";return`<a href="${Mn(n,r)}" class="${d}"${S}><i>${u?"✓":r+1}</i><span>${s(L(i.title))}</span></a>`});return`<h2 class="rd-side-h">${s(o("rd.toc"))}</h2>`+e.join("")}function ao(n,t){let a=n.chapters.length,e=t>0?`<a class="btn btn-outline" href="${Mn(n,t-1)}">${w.arrowL}<span>${s(o("rd.prev"))}</span></a>`:"<span></span>";if(t<a-1){let i=s(L(n.chapters[t+1].title));e+=`<a class="btn btn-red" href="${Mn(n,t+1)}"><span>${s(o("rd.next"))}: ${i}</span>${w.arrow}</a>`}else e+=`<div class="rd-end"><b>🎓 ${s(o("rd.end"))}</b><button type="button" class="btn btn-red btn-sm" data-rd="back">${s(o("rd.back"))}</button></div>`;return e}function Oe(){let n=c.book,t=c.chapter,a=n.chapters[t],e=wn(n);l.rdPdf.hidden=!e,e&&(l.rdPdf.href=e,l.rdPdf.setAttribute("download",""),l.rdPdf.removeAttribute("target")),l.rdProg.style.width=(t+1)/n.chapters.length*100+"%",l.rdKicker.textContent=o("rd.chapter",{i:t+1,n:n.chapters.length}),l.rdChTitle.textContent=L(a.title),l.rdContent.innerHTML=no(a),l.rdToc.innerHTML=to(n,t),l.rdNav.innerHTML=ao(n,t)}var eo=820,io=16;function ro(n,t,a){let e=t>2?'loading="lazy"':"";return`<figure class="pg" id="pg-${t}" data-page="${t}" style="aspect-ratio:1/${n.ratios[t-1]}">
        <img src="${s(Xn(n,t))}" alt="${s(L(n.title))} — ${s(V(n,t))}" ${e} decoding="async">
        <figcaption>${t} / ${a}</figcaption></figure>`}function oo(n,t){return`<button type="button" class="thumb" data-thumb="${t}" aria-label="${s(V(n,t))}">
        <span style="aspect-ratio:1/${n.ratios[t-1]}"><img src="${s(Xn(n,t))}" alt="" loading="lazy" decoding="async"></span><small>${t}</small></button>`}function so(){let n=new Map;c.pageObserver=new IntersectionObserver(t=>{t.forEach(i=>n.set(Number(i.target.dataset.page),i.intersectionRatio));let a=c.page,e=-1;n.forEach((i,r)=>{i>e&&(e=i,a=r)}),e>0&&a!==c.page&&!c.scrollingTo&&He(a)},{root:l.rdPages,threshold:[0,.25,.5,.75,1]}),l.rdPagesInner.querySelectorAll(".pg").forEach(t=>c.pageObserver.observe(t))}function lo(n){c.pageObserver&&c.pageObserver.disconnect();let t=Array.from({length:n.pageCount},(a,e)=>e+1);l.rdPagesInner.innerHTML=t.map(a=>ro(n,a,n.pageCount)).join(""),l.rdThumbs.innerHTML=`<h2 class="rd-side-h">${s(o("rd.thumbs"))}</h2>`+t.map(a=>oo(n,a)).join(""),so()}function He(n){c.page=n,Be(),A.save(c.book.id,n,c.book.pageCount),history.replaceState(null,"",`#/read/local/${encodeURIComponent(c.book.id)}/${n}`)}function Be(){let n=c.book;if(!n||c.mode!=="pdf")return;l.pgInfo.textContent=o("rd.page",{i:c.page,n:n.pageCount}),l.pgPrev.disabled=c.page<=1,l.pgNext.disabled=c.page>=n.pageCount,l.rdProg.style.width=c.page/n.pageCount*100+"%",l.rdThumbs.querySelectorAll(".thumb").forEach(a=>{let e=Number(a.dataset.thumb)===c.page;a.classList.toggle("active",e),e?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")});let t=l.rdThumbs.querySelector(".thumb.active");if(t&&!l.rdThumbs.hidden){let a=t.offsetTop-l.rdThumbs.clientHeight/2+t.offsetHeight/2;l.rdThumbs.scrollTo({top:a,behavior:"smooth"})}}function ot(n,t=!0){let a=document.getElementById("pg-"+n);a&&(c.scrollingTo=!0,l.rdPages.scrollTo({top:a.offsetTop-io,behavior:t?"smooth":"auto"}),clearTimeout(c.scrollTimer),c.scrollTimer=setTimeout(()=>{c.scrollingTo=!1},t?700:60))}function Kn(n){let t=c.book;if(!t||c.mode!=="pdf")return;let a=Math.min(Math.max(1,n),t.pageCount);He(a),c.view==="pdf"||!Qn(t)?Ne(!0):ot(a)}function ya(n=!0){let t=c.fit?"100%":Math.round(rt[c.zoom]*eo)+"px";l.rdPagesInner.style.setProperty("--pg-max",t),l.zoomFit.setAttribute("aria-pressed",String(c.fit)),l.zoomOut.disabled=!c.fit&&c.zoom<=0,l.zoomIn.disabled=!c.fit&&c.zoom>=rt.length-1,n&&requestAnimationFrame(()=>ot(c.page,!1))}function uo(n){c.fit=!1,c.zoom=Math.min(rt.length-1,Math.max(0,n)),j.set("eb-pdf-zoom",c.zoom),j.set("eb-pdf-fit",!1),ya()}var st=n=>uo(c.fit?Dt+n:c.zoom+n);function Fe(n){c.fit=n,j.set("eb-pdf-fit",n),ya()}function va(n){c.view=n,j.set("eb-pdf-view",n),ka(),n==="pages"&&requestAnimationFrame(()=>ot(c.page,!1))}function Ne(n=!1){let t=wn(c.book);if(!t)return;let a=l.rdNative.querySelector("iframe");a&&!n&&a.dataset.book===c.book.id||(a&&a.remove(),a=document.createElement("iframe"),a.dataset.book=c.book.id,a.title=L(c.book.title),a.src=`${t}#page=${c.page}&view=FitH`,l.rdNative.appendChild(a))}function De(){let n=l.rdNative.querySelector("iframe");n&&n.remove()}function co(n){l.rdPdf.hidden=!n,l.rdExternal.hidden=!n,n&&(l.rdPdf.href=n,l.rdPdf.setAttribute("download",""),l.rdPdf.removeAttribute("target"),l.rdExternal.href=n,l.rdExternal.setAttribute("aria-label",o("act.openPdf")),l.rdExternal.title=o("act.openPdf"))}function ka(){let n=c.book,t=wn(n);co(t);let a=Qn(n);l.viewPages.hidden=!a,l.viewPdf.hidden=!t,l.viewSwitch.hidden=!a||!t;let e=a?t?c.view:"pages":"pdf";l.viewPages.setAttribute("aria-pressed",String(e==="pages")),l.viewPdf.setAttribute("aria-pressed",String(e==="pdf")),l.viewPages.lastElementChild.textContent=o("rd.viewPages"),l.viewPdf.lastElementChild.textContent=o("rd.viewPdf"),c.renderedPdf!==n.id&&(c.renderedPdf=n.id,lo(n)),l.rdPages.hidden=e!=="pages",l.rdThumbs.hidden=e!=="pages",l.rdFloat.hidden=e!=="pages",l.rdNative.hidden=e!=="pdf",e==="pdf"?Ne():De();let i=n.fragment?o("rd.fragmentNote",{n:n.pageCount}):"";l.rdFootText.textContent=e==="pdf"?o("rd.pdfHint"):i,l.rdFoot.hidden=!l.rdFootText.textContent,ya(!1),Be()}function Re(){c.pageObserver&&c.pageObserver.disconnect(),De(),c.renderedPdf=null,l.rdPagesInner.innerHTML="",l.rdThumbs.innerHTML=""}var mo="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms";function ho(n){return n?Y(n)+(n.authors&&n.authors.length?" — "+n.authors[0]:""):o("rd.iaFallback")}function _e(){let n=Pn(c.iaId);l.rdSec.textContent="Internet Archive · "+o("badge.full"),l.rdBook.textContent=ho(c.book),l.rdPdf.hidden=!1,l.rdPdf.href=n.pdf,l.rdPdf.removeAttribute("download"),l.rdPdf.setAttribute("target","_blank"),l.rdExternal.href=n.details,l.rdExternal.setAttribute("aria-label",o("act.archive")),l.rdExternal.title=o("act.archive"),l.rdFootText.textContent=o("rd.iaNote"),l.rdFoot.hidden=!1;let t=l.rdFrame.querySelector("iframe");if(t&&t.dataset.ia===c.iaId)return;t&&t.remove(),l.rdFrame.classList.remove("loaded");let a=document.createElement("iframe");a.dataset.ia=c.iaId,a.src=n.embed,a.title=l.rdBook.textContent,a.allow="fullscreen",a.setAttribute("allowfullscreen",""),a.referrerPolicy="no-referrer-when-downgrade",a.setAttribute("sandbox",mo),a.addEventListener("load",()=>l.rdFrame.classList.add("loaded")),l.rdFrame.appendChild(a)}function qa(){let n=l.rdFrame.querySelector("iframe");n&&n.remove()}var fo=["reader","rdClose","rdSec","rdBook","fsMinus","fsPlus","rdPdf","rdExternal","tocBtn","rdProgressBar","rdProg","rdBody","rdToc","rdKicker","rdChTitle","rdContent","rdNav","rdFrame","rdFoot","rdFootText","rdPdfView","rdThumbs","rdPages","rdPagesInner","rdNative","rdFloat","pgPrev","pgNext","pgInfo","zoomOut","zoomIn","zoomFit","viewSwitch","viewPages","viewPdf"];function po(n){let t=M.find(a=>a.id===n.genre);l.rdSec.textContent=(t?H(t):o("badge.local"))+" · "+o("badge.local"),l.rdBook.textContent=L(n.title)}function _t(){let n=c.mode;if(l.rdBody.hidden=n!=="text",l.rdProgressBar.hidden=n==="ia",l.fsMinus.hidden=n!=="text",l.fsPlus.hidden=n!=="text",l.tocBtn.hidden=n!=="text",l.rdFrame.hidden=n!=="ia",l.rdPdfView.hidden=n!=="pdf",l.viewSwitch.hidden=n!=="pdf",l.rdExternal.hidden=n==="text",l.rdFoot.hidden=n==="text",n!=="ia"&&qa(),n==="ia"){_e();return}po(c.book),n==="text"?Oe():ka()}function za({returnHash:n,fromApp:t}={}){l.reader.hidden&&(c.lastFocus=document.activeElement,c.returnHash=n||"#/books",c.fromApp=!!t,l.reader.hidden=!1,Dn.lock("reader"),l.rdClose.focus())}function go(n,t,a){let e=Math.min(Math.max(0,t|0),n.chapters.length-1),i=c.book!==n||c.mode!=="text";Object.assign(c,{mode:"text",book:n,chapter:e,iaId:null}),A.save(n.id,e,n.chapters.length),za(a),_t(),l.rdBody.scrollTop=0,l.rdToc.classList.remove("open"),i&&Rt(c.fontSize)}function bo(n,t,a){let e=Math.min(Math.max(1,t|0||1),Math.max(1,n.pageCount)),i=c.mode==="pdf"&&c.book===n;Object.assign(c,{mode:"pdf",book:n,iaId:null}),za(a),i?Kn(e):(c.page=e,_t(),requestAnimationFrame(()=>ot(e,!1))),A.save(n.id,e,n.pageCount)}function Ke(n,t,a){n.format==="pdf"?bo(n,t,a):go(n,t,a)}function Ue(n,t){return Pn(n)?(Object.assign(c,{mode:"ia",iaId:n,book:ne(n)}),za(t),_t(),!0):!1}function xa(){l.reader.hidden||(c.fromApp&&history.length>1?history.back():location.replace(c.returnHash))}function Ge(){l.reader.hidden||(l.reader.hidden=!0,l.rdToc.classList.remove("open"),qa(),Re(),c.mode=null,Dn.unlock("reader"),c.lastFocus&&document.contains(c.lastFocus)&&c.lastFocus.focus())}function yo(n){if(!l.reader.hidden){if(n.key==="Escape"){n.preventDefault(),xa();return}if(!n.target.closest("input, textarea, select")){if(c.mode==="text"){let t=c.book.chapters.length-1;n.key==="ArrowRight"&&c.chapter<t&&location.replace(Mn(c.book,c.chapter+1)),n.key==="ArrowLeft"&&c.chapter>0&&location.replace(Mn(c.book,c.chapter-1))}else if(c.mode==="pdf"&&c.view==="pages"){let t={ArrowRight:1,PageDown:1,ArrowLeft:-1,PageUp:-1};t[n.key]&&(n.preventDefault(),Kn(c.page+t[n.key])),(n.key==="+"||n.key==="=")&&st(1),n.key==="-"&&st(-1)}}}}function vo(){l.rdClose.addEventListener("click",xa),l.fsMinus.addEventListener("click",()=>Rt(c.fontSize-1)),l.fsPlus.addEventListener("click",()=>Rt(c.fontSize+1)),l.tocBtn.addEventListener("click",()=>{let n=l.rdToc.classList.toggle("open");l.tocBtn.setAttribute("aria-expanded",String(n))}),l.rdToc.addEventListener("click",n=>{n.target.closest("a")&&l.rdToc.classList.remove("open")}),l.rdNav.addEventListener("click",n=>{n.target.closest('[data-rd="back"]')&&xa()}),l.pgPrev.addEventListener("click",()=>Kn(c.page-1)),l.pgNext.addEventListener("click",()=>Kn(c.page+1)),l.zoomOut.addEventListener("click",()=>st(-1)),l.zoomIn.addEventListener("click",()=>st(1)),l.zoomFit.addEventListener("click",()=>Fe(!c.fit)),l.viewPages.addEventListener("click",()=>va("pages")),l.viewPdf.addEventListener("click",()=>va("pdf")),l.rdThumbs.addEventListener("click",n=>{let t=n.target.closest("[data-thumb]");t&&Kn(Number(t.dataset.thumb))})}function Ye(){fo.forEach(n=>{l[n]=v("#"+n)}),vo(),l.reader.addEventListener("click",n=>{let t=n.target.closest('a[href^="#/read/local/"]');!t||n.ctrlKey||n.metaKey||n.shiftKey||(n.preventDefault(),location.replace(t.getAttribute("href")))}),document.addEventListener("keydown",yo),G(()=>{l.reader.hidden||_t()})}function Ve(n){let t=String(n||"").replace(/^#\/?/,""),[a,e=""]=t.split("?");return{parts:a.split("/").filter(Boolean).map(r=>{try{return decodeURIComponent(r)}catch{return r}}),params:new URLSearchParams(e)}}var ko={home:{hide:()=>{}},catalog:{hide:ye},book:{hide:Te},shelf:{hide:()=>{}}},Un=null,Xe=!1,Qe="#/";function lt(n){Un!==n&&(Un&&ko[Un].hide(),Un=n,X("main > .view").forEach(t=>{t.hidden=t.id!==`view-${n}`}))}function qo(n){Un||(lt("catalog"),ua(vn(N)),hn("books"));let t={returnHash:Qe,fromApp:Xe};if(n[1]==="local"){let a=ht(n[2]);if(a){Ke(a,Number.parseInt(n[3],10)||0,t);return}}else if(n[1]==="ia"&&En(n[2])&&Ue(n[2],t))return;location.replace("#/books")}async function xo(n){lt("book"),hn("books"),window.scrollTo(0,0),await Ee(n[1],n[2]||"")||location.replace("#/books")}function zo(n){let t=Un==="home";lt("home"),n[0]==="contacts"?(hn("contacts"),requestAnimationFrame(Ft)):(hn("home"),t||window.scrollTo(0,0))}function We(){let{parts:n,params:t}=Ve(location.hash);if(at(),n[0]==="read"){qo(n);return}if(Ge(),Qe=location.hash||"#/",n[0]==="books"||n[0]==="genre"){lt("catalog");let a=Za(n,t);ua(a),hn(a.genre||"books")}else n[0]==="book"&&(n[1]==="local"||n[1]==="ol")?xo(n):n[0]==="shelf"?(lt("shelf"),hn("shelf"),window.scrollTo(0,0),Ce()):zo(n)}function Je(){window.addEventListener("hashchange",()=>{Xe=!0,We()}),We()}function wo(n){let{ru:t,uz:a}=fn,e=M.find(d=>d.id===n.genre),i=n.subjects.flatMap(d=>[d,t["subj."+d]||"",a["subj."+d]||""]),r=e?[e.ru,e.uz,e.subject]:[],u=[t["type."+n.type]||"",a["type."+n.type]||""];return i.concat(r,u).join(" ")}function Ze(){let n=Aa();F.build(n,Ia(),wo),fa(),Gt(),pa(),ha(),da(),Se({onContacts:Ft}),Ae(),Pe(),on.onChange(ma),Qa(),Ye(),be(),qe(),ke(),yn(v("#arrivalsScroller")),G(()=>{pa(),ha(),da(),fa()}),Je()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ze):Ze();})();
