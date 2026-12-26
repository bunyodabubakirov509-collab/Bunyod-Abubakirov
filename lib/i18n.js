export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "uz", label: "O‘zbekcha" },
  { code: "ru", label: "Русский" },
];

export const DICTIONARY = {
  en: {
    nav: { home: "Home", matches: "Matches", demo: "Demo Analysis", players: "Player Statistics", steam: "Steam Account", settings: "Settings" },
    tagline: "your game. your vision.",
    home: { title: "Analyze your CS2 demos", body: "Upload a real .dem file and get statistics parsed from the match itself.", cta: "Upload a demo", recent: "Recent demos", empty: "No demos analyzed yet." },
    matches: { title: "Matches", empty: "No matches yet. Upload a demo to see it here.", open: "Open" },
    demo: {
      title: "Demo Analysis", drop: "Drop a .dem file here or click to choose", hint: "CS2 demo files up to 1 GB",
      uploading: "Uploading", parsing: "Parsing demo on the server…", parseNote: "This can take a few minutes for long matches.",
      done: "Analysis complete", retry: "Try another file", choose: "Choose file",
      scoreboard: "Scoreboard", rounds: "Round results", timeline: "Events timeline", map: "Map", roundsPlayed: "Rounds",
      player: "Player", kills: "K", deaths: "D", assists: "A", kd: "K/D", adr: "ADR", hs: "HS%", mvps: "MVP", utility: "Utility dmg", flashes: "Flashes",
      weapons: "Top weapons", winner: "Winner", reason: "Reason", ct: "CT", t: "T", headshot: "HS", noRounds: "No round results were found in this demo.",
      errors: {
        BAD_EXTENSION: "Only .dem files are accepted.", TOO_LARGE: "Demo files must be 1 GB or smaller.", EMPTY_FILE: "The file is empty.",
        INVALID_DEMO: "This does not look like a CS2 demo file.", PARSER_ERROR: "The parser failed on this file. Try another demo.",
        PARSE_FAILED: "The demo could not be parsed.", NETWORK: "Upload failed. Check your connection and try again.", NO_FILE: "No file was received.",
      },
    },
    players: { title: "Player Statistics", empty: "Analyze a demo to see player statistics.", matchesCount: "Demos" },
    steam: {
      title: "Steam Account",
      body: "Steam account linking is not available yet. When it is, you will connect through Steam's official sign-in page. MATCH VISION will never ask for or store your Steam password.",
      status: "Status: not connected",
    },
    settings: { title: "Settings", language: "Language", languageHint: "Interface language", theme: "Theme", themeValue: "Purple (dark)", about: "About", version: "Version" },
    common: { loading: "Loading…", error: "Something went wrong.", retry: "Retry" },
  },
  uz: {
    nav: { home: "Bosh sahifa", matches: "O‘yinlar", demo: "Demo tahlili", players: "O‘yinchi statistikasi", steam: "Steam hisobi", settings: "Sozlamalar" },
    tagline: "sizning o‘yiningiz. sizning ko‘rinishingiz.",
    home: { title: "CS2 demolaringizni tahlil qiling", body: "Haqiqiy .dem faylni yuklang va o‘yinning o‘zidan olingan statistikani ko‘ring.", cta: "Demo yuklash", recent: "So‘nggi demolar", empty: "Hali demo tahlil qilinmagan." },
    matches: { title: "O‘yinlar", empty: "Hali o‘yinlar yo‘q. Demo yuklang.", open: "Ochish" },
    demo: {
      title: "Demo tahlili", drop: ".dem faylni shu yerga tashlang yoki tanlash uchun bosing", hint: "CS2 demo fayllari 1 GB gacha",
      uploading: "Yuklanmoqda", parsing: "Demo serverda tahlil qilinmoqda…", parseNote: "Uzun o‘yinlarda bir necha daqiqa ketishi mumkin.",
      done: "Tahlil yakunlandi", retry: "Boshqa fayl sinash", choose: "Fayl tanlash",
      scoreboard: "Natijalar jadvali", rounds: "Raundlar natijasi", timeline: "Voqealar vaqt chizig‘i", map: "Xarita", roundsPlayed: "Raundlar",
      player: "O‘yinchi", kills: "K", deaths: "O", assists: "Y", kd: "K/O", adr: "ADR", hs: "HS%", mvps: "MVP", utility: "Yordamchi zarar", flashes: "Chaqnoqlar",
      weapons: "Asosiy qurollar", winner: "G‘olib", reason: "Sabab", ct: "CT", t: "T", headshot: "HS", noRounds: "Bu demoda raund natijalari topilmadi.",
      errors: {
        BAD_EXTENSION: "Faqat .dem fayllar qabul qilinadi.", TOO_LARGE: "Demo fayllar 1 GB dan oshmasligi kerak.", EMPTY_FILE: "Fayl bo‘sh.",
        INVALID_DEMO: "Bu CS2 demo fayliga o‘xshamaydi.", PARSER_ERROR: "Bu faylni tahlil qilishda xatolik. Boshqa demo sinab ko‘ring.",
        PARSE_FAILED: "Demoni tahlil qilib bo‘lmadi.", NETWORK: "Yuklash amalga oshmadi. Ulanishni tekshirib, qayta urining.", NO_FILE: "Fayl qabul qilinmadi.",
      },
    },
    players: { title: "O‘yinchi statistikasi", empty: "O‘yinchi statistikasini ko‘rish uchun demo tahlil qiling.", matchesCount: "Demolar" },
    steam: {
      title: "Steam hisobi",
      body: "Steam hisobini ulash hali mavjud emas. Tayyor bo‘lganda, Steamning rasmiy kirish sahifasi orqali ulanasiz. MATCH VISION sizning Steam parolingizni hech qachon so‘ramaydi va saqlamaydi.",
      status: "Holat: ulanmagan",
    },
    settings: { title: "Sozlamalar", language: "Til", languageHint: "Interfeys tili", theme: "Mavzu", themeValue: "Binafsha (qorong‘i)", about: "Ma’lumot", version: "Versiya" },
    common: { loading: "Yuklanmoqda…", error: "Xatolik yuz berdi.", retry: "Qayta urinish" },
  },
  ru: {
    nav: { home: "Главная", matches: "Матчи", demo: "Анализ демо", players: "Статистика игроков", steam: "Аккаунт Steam", settings: "Настройки" },
    tagline: "your game. your vision.",
    home: { title: "Анализируйте демо CS2", body: "Загрузите настоящий .dem файл и получите статистику, разобранную из самого матча.", cta: "Загрузить демо", recent: "Последние демо", empty: "Демо ещё не анализировались." },
    matches: { title: "Матчи", empty: "Матчей пока нет. Загрузите демо, чтобы увидеть его здесь.", open: "Открыть" },
    demo: {
      title: "Анализ демо", drop: "Перетащите .dem файл сюда или нажмите, чтобы выбрать", hint: "Демо CS2 до 1 ГБ",
      uploading: "Загрузка", parsing: "Разбор демо на сервере…", parseNote: "Для длинных матчей это может занять несколько минут.",
      done: "Анализ завершён", retry: "Выбрать другой файл", choose: "Выбрать файл",
      scoreboard: "Таблица результатов", rounds: "Результаты раундов", timeline: "Хронология событий", map: "Карта", roundsPlayed: "Раунды",
      player: "Игрок", kills: "У", deaths: "С", assists: "А", kd: "K/D", adr: "ADR", hs: "HS%", mvps: "MVP", utility: "Урон гранатами", flashes: "Вспышки",
      weapons: "Основное оружие", winner: "Победитель", reason: "Причина", ct: "CT", t: "T", headshot: "HS", noRounds: "В этом демо не найдены результаты раундов.",
      errors: {
        BAD_EXTENSION: "Принимаются только файлы .dem.", TOO_LARGE: "Размер демо не должен превышать 1 ГБ.", EMPTY_FILE: "Файл пуст.",
        INVALID_DEMO: "Это не похоже на демо CS2.", PARSER_ERROR: "Парсер не смог обработать файл. Попробуйте другое демо.",
        PARSE_FAILED: "Не удалось разобрать демо.", NETWORK: "Загрузка не удалась. Проверьте соединение и попробуйте снова.", NO_FILE: "Файл не получен.",
      },
    },
    players: { title: "Статистика игроков", empty: "Проанализируйте демо, чтобы увидеть статистику игроков.", matchesCount: "Демо" },
    steam: {
      title: "Аккаунт Steam",
      body: "Привязка аккаунта Steam пока недоступна. Когда она появится, вход будет через официальную страницу Steam. MATCH VISION никогда не запрашивает и не сохраняет ваш пароль Steam.",
      status: "Статус: не подключён",
    },
    settings: { title: "Настройки", language: "Язык", languageHint: "Язык интерфейса", theme: "Тема", themeValue: "Фиолетовая (тёмная)", about: "О приложении", version: "Версия" },
    common: { loading: "Загрузка…", error: "Что-то пошло не так.", retry: "Повторить" },
  },
};

// Looks up "a.b.c" in the dictionary for a language, falling back to English.
export function translate(lang, key) {
  const get = (dict) => key.split(".").reduce((o, k) => (o == null ? undefined : o[k]), dict);
  const value = get(DICTIONARY[lang] ?? DICTIONARY.en);
  return value ?? get(DICTIONARY.en) ?? key;
}
