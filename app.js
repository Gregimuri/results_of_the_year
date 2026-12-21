const SHEET_ID = "1VFA_-Uhx8lXfKsE2Aoj6H3WfqrVZBv4Vlwmvs5y1LIs";
const CALLS_SHEET_ID = "1FNv6xdGNAtkAFWt36SqQ3dXAZh4FAvF6_RZj6qgQnuA";
const STORE_KEY = "marshrut-2026-slice";

const ROSTER = new Set([
  "Майшева София", "Заворотных Мария", "Ивашнева Анастасия", "Большанина Людмила",
  "Муха Екатерина", "Оруджев Никита", "Носонович Михаил", "Казак Светлана",
  "Романов Владислав", "Гончарова Диана", "Пузикова Ева", "Шульняев Артур",
  "Быкова Анастасия", "Коноверова Алиса", "Дмитриенко Дарья", "Федорцова Карина",
  "Лыкова Татьяна", "Брилиантов Антон", "Крючкова Полина", "Плюснина Дарья",
  "Колосок Анастасия", "Рубцов Егор", "Симаков Вячеслав", "Грачев Евгений"
]);

const SHEETS = {
  weekly: "Сводный отчет",
  magnet: "Магнит",
  apteka: "Магнит-Аптеки",
  lenta: "Лента",
  metro: "Метро",
  fasol: "Фасоль",
  ramen: "Магнит-Рамен",
  facade: "Фасадники Магнит",
  shelf: "Шелфбанеры",
  extra: "ДО ДППЧ",
  service: "Сервисные выезды (Сверка из магнита)"
};

const snapshot = {
  weekly: { plan: 11173, fact: 10814, accepted: 9808, peakWeek: 51, peakFact: 519, week52: 4, week53: 3 },
  magnet: { total: 548, people: { "Ивашнева Анастасия": 100, "Казак Светлана": 72, "Муха Екатерина": 70 } },
  apteka: { total: 557, people: { "Майшева София": 76, "Ивашнева Анастасия": 70, "Казак Светлана": 62 } },
  lenta: { total: 177, gm: 115, sm: 62, people: { "Казак Светлана": 27, "Оруджев Никита": 25, "Майшева София": 24 } },
  metro: { total: 89, people: { "Ивашнева Анастасия": 23 } },
  ramen: { total: 19, people: { "Казак Светлана": 7, "Муха Екатерина": 4 } },
  fasol: { total: 389, people: { "Муха Екатерина": 78, "Казак Светлана": 63, "Носонович Михаил": 47 } },
  facade: { total: 858, people: { "Ивашнева Анастасия": 131, "Большанина Людмила": 103, "Оруджев Никита": 103 } },
  shelf: { total: 426, people: { "Большанина Людмила": 96, "Казак Светлана": 65 } },
  extra: { total: 655, people: { "Пузикова Ева": 118, "Коноверова Алиса": 49 } },
  service: {
    created: 6890,
    resolved: 5661,
    people: {
      "Майшева София": 983, "Гончарова Диана": 971, "Заворотных Мария": 501,
      "Федорцова Карина": 300, "Грачев Евгений": 106, "Рубцов Егор": 86,
      "Плюснина Дарья": 61, "Симаков Вячеслав": 75
    }
  },
  calls: {
    successful: 15516,
    incoming: 7098,
    outgoing: 8418,
    tasksDone: 12099,
    people: {
      "Казак Светлана": { calls: 3007, tasks: 1046 },
      "Большанина Людмила": { calls: 2842, tasks: 651 },
      "Заворотных Мария": { calls: 1733, tasks: 1118 },
      "Майшева София": { calls: 1498, tasks: 1815 }
    }
  }
};

let slides = buildSlides(snapshot);
let sourceNote = "Показан сохранённый срез.";

const stage = document.getElementById("stage");
const route = document.getElementById("route");
const counter = document.getElementById("counter");
const source = document.getElementById("source");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

let index = 0;

function fmt(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function plural(n, one, few, many) {
  const n10 = n % 10;
  const n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return `${fmt(n)} ${one}`;
  if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return `${fmt(n)} ${few}`;
  return `${fmt(n)} ${many}`;
}

function points(n) { return plural(n, "точка", "точки", "точек"); }
function pharmacies(n) { return plural(n, "аптека", "аптеки", "аптек"); }
function requests(n) { return plural(n, "заявка", "заявки", "заявок"); }
function callsWord(n) { return plural(n, "звонок", "звонка", "звонков"); }
function tasksWord(n) { return plural(n, "задача", "задачи", "задач"); }

function weekLabel(n) {
  return `${n}-я неделя`;
}

function buildSlides(data) {
  data = { ...data, calls: data.calls || snapshot.calls };
  const w = data.weekly;
  const weekTail = `Неделя 52: факт ${fmt(w.week52)}. Неделя 53: факт ${fmt(w.week53)}.`;
  return [
    {
      stop: "Посадка",
      kicker: "Остановка 1",
      title: "Маршрутный лист 2026",
      lead: "НПК ЭДТЕХ СОЛЮШНС, проектный отдел. Год закрыт выездами и точками. Дальше — остановки по сетям и работам. На каждой остановке видны люди, которые вели эти точки.",
      note: "Считаем календарный 2026."
    },
    {
      stop: "Весь рейс",
      kicker: "Остановка 2 · недельный свод",
      title: `${fmt(w.fact)} выходов`,
      lead: `За 2026 год в недельном своде запланировали ${fmt(w.plan)} выхода и сделали ${fmt(w.fact)}. Принято ${fmt(w.accepted)} фотоотчётов.`,
      nums: [
        [fmt(w.plan), "план выходов"],
        [fmt(w.fact), "фактические выходы"],
        [fmt(w.accepted), "фотоотчёты приняты"]
      ],
      note: `Это свод недель 2026 года. Монтаж Магнита ДП/ПЧ в этот свод не входит и показан на своей остановке. ${weekTail}`
    },
    {
      stop: "Пик",
      kicker: "Остановка 3",
      title: weekLabel(w.peakWeek),
      lead: `Самый плотный участок года — ${weekLabel(w.peakWeek)}: ${fmt(w.peakFact)} фактических выходов.`,
      nums: [[fmt(w.peakFact), "выходов за неделю"]],
      note: "Цифра из недельного свода 2026."
    },
    {
      stop: "Магнит",
      kicker: "Остановка 4",
      title: points(data.magnet.total),
      lead: "В 2026 году на Магните сданы точки, у которых и старт монтажа, и приёмка пришлись на этот год.",
      people: [
        ["Ивашнева Анастасия", points(data.magnet.people["Ивашнева Анастасия"])],
        ["Казак Светлана", points(data.magnet.people["Казак Светлана"])],
        ["Муха Екатерина", points(data.magnet.people["Муха Екатерина"])]
      ],
      note: "Старты 2025 года в этот итог не входят."
    },
    {
      stop: "Аптеки",
      kicker: "Остановка 5",
      title: pharmacies(data.apteka.total),
      lead: "Сданы аптеки Магнита со стартом и приёмкой в 2026 году.",
      people: [
        ["Майшева София", pharmacies(data.apteka.people["Майшева София"])],
        ["Ивашнева Анастасия", pharmacies(data.apteka.people["Ивашнева Анастасия"])],
        ["Казак Светлана", pharmacies(data.apteka.people["Казак Светлана"])]
      ]
    },
    {
      stop: "Лента",
      kicker: "Остановка 6",
      title: points(data.lenta.total),
      lead: `У точек Ленты старт и дата приёмки стоят в 2026 году. Среди них ${fmt(data.lenta.gm)} гипермаркетов и ${fmt(data.lenta.sm)} супермаркетов.`,
      nums: [
        [fmt(data.lenta.gm), "ГМ"],
        [fmt(data.lenta.sm), "СМ"]
      ],
      people: [
        ["Казак Светлана", points(data.lenta.people["Казак Светлана"])],
        ["Оруджев Никита", points(data.lenta.people["Оруджев Никита"])],
        ["Майшева София", points(data.lenta.people["Майшева София"])]
      ]
    },
    {
      stop: "Метро и Рамен",
      kicker: "Остановка 7",
      title: `${fmt(data.metro.total)} и ${fmt(data.ramen.total)}`,
      lead: `На Метро приняты ${points(data.metro.total)} со стартом и приёмкой в 2026 году. На Магнит-Рамен приняты ${points(data.ramen.total)} с датой приёмки в 2026 году.`,
      nums: [
        [fmt(data.metro.total), "Метро"],
        [fmt(data.ramen.total), "Рамен"]
      ],
      people: [
        ["Ивашнева Анастасия", `Метро, ${points(data.metro.people["Ивашнева Анастасия"])}`],
        ["Казак Светлана", `Рамен, ${points(data.ramen.people["Казак Светлана"])}`],
        ["Муха Екатерина", `Рамен, ${points(data.ramen.people["Муха Екатерина"])}`]
      ],
      note: "Точку без даты старта и точку без даты приёмки в итог года не ставили."
    },
    {
      stop: "Фасоль",
      kicker: "Остановка 8",
      title: points(data.fasol.total),
      lead: "Приняты точки Фасоли, у которых старт и приёмка относятся к 2026 году.",
      people: [
        ["Муха Екатерина", points(data.fasol.people["Муха Екатерина"])],
        ["Казак Светлана", points(data.fasol.people["Казак Светлана"])],
        ["Носонович Михаил", points(data.fasol.people["Носонович Михаил"])]
      ]
    },
    {
      stop: "Фасады",
      kicker: "Остановка 9",
      title: points(data.facade.total),
      lead: "Приняты фасадные точки Магнита с датой монтажа и датой приёмки в 2026 году.",
      people: [
        ["Ивашнева Анастасия", points(data.facade.people["Ивашнева Анастасия"])],
        ["Большанина Людмила", points(data.facade.people["Большанина Людмила"])],
        ["Оруджев Никита", points(data.facade.people["Оруджев Никита"])]
      ],
      note: "Принятые точки без даты приёмки в итог года не входят."
    },
    {
      stop: "Зал и касса",
      kicker: "Остановка 10",
      title: `${fmt(data.shelf.total)} и ${fmt(data.extra.total)}`,
      lead: "Приняты шелфбаннеры и точки ДО ДП ПЧ, закрытые в 2026 году.",
      nums: [
        [fmt(data.shelf.total), "шелфбаннеры"],
        [fmt(data.extra.total), "ДО ДП ПЧ"]
      ],
      people: [
        ["Большанина Людмила", `шелфбаннеры, ${points(data.shelf.people["Большанина Людмила"])}`],
        ["Казак Светлана", `шелфбаннеры, ${points(data.shelf.people["Казак Светлана"])}`],
        ["Пузикова Ева", `ДО, ${points(data.extra.people["Пузикова Ева"])}`]
      ]
    },
    {
      stop: "Сервис",
      kicker: "Остановка 11 · сверка с Магнитом",
      title: `${fmt(data.service.resolved)} решено`,
      lead: `В сверке с Магнитом в 2026 году созданы ${requests(data.service.created)}. С датой закрытия в 2026 решена ${requests(data.service.resolved)}.`,
      nums: [
        [fmt(data.service.created), "созданы в 2026"],
        [fmt(data.service.resolved), "решены в 2026"]
      ],
      people: [
        ["Майшева София", requests(data.service.people["Майшева София"])],
        ["Гончарова Диана", requests(data.service.people["Гончарова Диана"])],
        ["Заворотных Мария", requests(data.service.people["Заворотных Мария"])],
        ["Федорцова Карина", requests(data.service.people["Федорцова Карина"])],
        ["Грачев Евгений", requests(data.service.people["Грачев Евгений"])],
        ["Рубцов Егор", requests(data.service.people["Рубцов Егор"])]
      ],
      note: "На маршруте только сверка с Магнитом. Строки без даты создания или закрытия в итог года не вошли."
    },
    {
      stop: "Связь",
      kicker: "Остановка 12 · таблица звонков и задач",
      title: `${fmt(data.calls.successful)} звонков`,
      lead: `За месяцы 2026 года в справочнике звонков у менеджеров текущего списка ${fmt(data.calls.successful)} успешных звонков и ${fmt(data.calls.tasksDone)} выполненных задач. Это другой источник, не фотоотчёты первой таблицы.`,
      nums: [
        [fmt(data.calls.incoming), "входящие успешные"],
        [fmt(data.calls.outgoing), "исходящие успешные"],
        [fmt(data.calls.tasksDone), "задачи выполнены"]
      ],
      people: [
        ["Казак Светлана", `${callsWord(data.calls.people["Казак Светлана"].calls)}, ${tasksWord(data.calls.people["Казак Светлана"].tasks)}`],
        ["Большанина Людмила", `${callsWord(data.calls.people["Большанина Людмила"].calls)}, ${tasksWord(data.calls.people["Большанина Людмила"].tasks)}`],
        ["Заворотных Мария", `${callsWord(data.calls.people["Заворотных Мария"].calls)}, ${tasksWord(data.calls.people["Заворотных Мария"].tasks)}`],
        ["Майшева София", `${callsWord(data.calls.people["Майшева София"].calls)}, ${tasksWord(data.calls.people["Майшева София"].tasks)}`]
      ],
      note: "Считаются месячные строки января–декабря 2026. Декабрь в выгрузке дошёл до 21 декабря. На остановке названы менеджеры текущего списка."
    },
    {
      stop: "Свои линии",
      kicker: "Остановка 13",
      title: "У каждого свой участок",
      lead: "Это не общий зачёт. Ниже — линии, которые в 2026 году видны по закрытым точкам и заявкам.",
      people: [
        ["Ивашнева Анастасия", "Магнит, аптеки, Метро, фасады"],
        ["Казак Светлана", "Магнит, Лента, Фасоль, Рамен"],
        ["Муха Екатерина", "Фасоль и Магнит"],
        ["Майшева София", "аптеки и сервис"],
        ["Гончарова Диана", "сервис"],
        ["Большанина Людмила", "шелфбаннеры и фасады"],
        ["Пузикова Ева", "ДО ДП ПЧ"],
        ["Оруджев Никита", "фасады и Лента"],
        ["Носонович Михаил", "Фасоль и ДО"],
        ["Коноверова Алиса", `ДО, ${points(data.extra.people["Коноверова Алиса"])}`],
        ["Плюснина Дарья", `сервис, ${requests(data.service.people["Плюснина Дарья"])}`],
        ["Симаков Вячеслав", `сервис, ${requests(data.service.people["Симаков Вячеслав"])}`]
      ]
    },
    {
      stop: "Конечная",
      kicker: "Остановка 14",
      title: "Смена закрыта",
      lead: "Спасибо проектному отделу. Год сложился из точек, выездов и людей, которые доводили свою линию до приёмки.",
      note: "Маршрутный лист 2026."
    }
  ];
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else if (ch !== "\r") {
      cell += ch;
    }
  }
  if (cell.length || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

function yearOf(value) {
  const text = String(value || "").trim();
  if (!text || text.startsWith("#")) return null;
  let match = text.match(/^(\d{2})\.(\d{2})\.(\d{4})/);
  if (match) return Number(match[3]);
  match = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) return Number(match[1]);
  return null;
}

function headerMap(header) {
  const map = {};
  header.forEach((name, i) => {
    const key = String(name || "").trim();
    if (key && map[key] === undefined) map[key] = i;
  });
  return map;
}

function col(map, name) {
  if (map[name] !== undefined) return map[name];
  const found = Object.keys(map).find((key) => key.startsWith(name));
  if (found === undefined) throw new Error(`Нет колонки ${name}`);
  return map[found];
}

function cell(row, index) {
  return index < row.length ? row[index] : "";
}

function num(value) {
  const text = String(value || "").trim().replace(/\s/g, "").replace(",", ".");
  if (!text) return 0;
  const n = Number(text);
  if (!Number.isFinite(n)) throw new Error(`Не число: ${value}`);
  return n;
}

function normName(value) {
  const text = String(value || "").trim();
  const parts = text.split(/\s+/);
  if (parts.length === 2) {
    const flipped = `${parts[1]} ${parts[0]}`;
    if (ROSTER.has(flipped)) return flipped;
    if (ROSTER.has(text)) return text;
  }
  return text;
}

function countProject(rows, spec) {
  const map = headerMap(rows[0]);
  const start = col(map, spec.start);
  const accept = col(map, spec.accept);
  const manager = col(map, spec.manager);
  const status = spec.status ? col(map, spec.status) : null;
  const extra = spec.extra ? col(map, spec.extra) : null;
  const people = {};
  const extraCount = {};
  let total = 0;
  rows.slice(1).forEach((row) => {
    if (status !== null && cell(row, status).trim() !== spec.statusValue) return;
    if (yearOf(cell(row, start)) !== 2026 || yearOf(cell(row, accept)) !== 2026) return;
    total += 1;
    const name = normName(cell(row, manager));
    people[name] = (people[name] || 0) + 1;
    if (extra !== null) {
      const key = cell(row, extra).trim();
      extraCount[key] = (extraCount[key] || 0) + 1;
    }
  });
  return { total, people, extraCount };
}

function pick(people, names) {
  const out = {};
  names.forEach((name) => {
    out[name] = people[name] || 0;
  });
  return out;
}

function readWeekly(rows) {
  const header = rows[0].map((name) => String(name || "").trim());
  const byLabel = {};
  rows.forEach((row) => {
    byLabel[String(row[0] || "").trim()] = row;
  });
  const plan = byLabel["План (было запланировано)"];
  const fact = byLabel["Реальные выходы (сколько было)"];
  const accepted = byLabel["ФО (отправленные и принятые)"];
  if (!plan || !fact || !accepted) throw new Error("Недельный свод неполный");
  const totalIndex = header.indexOf("ИТОГ") >= 0 ? header.indexOf("ИТОГ") : 1;
  const weeks = [];
  header.forEach((name, i) => {
    if (/^\d+$/.test(name)) weeks.push({ week: Number(name), index: i });
  });
  if (!weeks.length) throw new Error("В своде нет недель");
  let peakWeek = weeks[0].week;
  let peakFact = -1;
  weeks.forEach(({ week, index }) => {
    const value = num(fact[index]);
    if (value > peakFact) {
      peakFact = value;
      peakWeek = week;
    }
  });
  const weekIndex = (week) => {
    const found = weeks.find((item) => item.week === week);
    if (!found) throw new Error(`Нет недели ${week}`);
    return found.index;
  };
  return {
    plan: num(plan[totalIndex]),
    fact: num(fact[totalIndex]),
    accepted: num(accepted[totalIndex]),
    peakWeek,
    peakFact,
    week52: num(fact[weekIndex(52)]),
    week53: num(fact[weekIndex(53)])
  };
}

function readService(rows) {
  const map = headerMap(rows[0]);
  const createdCol = col(map, "Дата создания задачи");
  const closeCol = col(map, "Дата закрытия задачи");
  const bmcCol = col(map, "Дата закрытия в BMC");
  const acceptCol = col(map, "Приемка");
  const managerCol = col(map, "Менеджер");
  const people = {};
  let created = 0;
  let resolved = 0;
  rows.slice(1).forEach((row) => {
    if (yearOf(cell(row, createdCol)) === 2026) created += 1;
    const closeYear = yearOf(cell(row, closeCol)) || yearOf(cell(row, bmcCol));
    if (cell(row, acceptCol).trim() === "Решен" && closeYear === 2026) {
      resolved += 1;
      const name = normName(cell(row, managerCol));
      people[name] = (people[name] || 0) + 1;
    }
  });
  return { created, resolved, people };
}

function sheetUrl(name, sheetId = SHEET_ID) {
  return `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(name)}`;
}

function canonCallName(value) {
  const text = String(value || "").trim();
  if (text === "Егор Рубцов") return "Рубцов Егор";
  return normName(text);
}

function readCalls(rows) {
  const people = {};
  let successful = 0;
  let incoming = 0;
  let outgoing = 0;
  let tasksDone = 0;
  const months = new Set();
  rows.forEach((row) => {
    if (cell(row, 0).trim() !== "month") return;
    const period = cell(row, 1).trim();
    if (!period.endsWith("2026")) return;
    months.add(period);
    const name = canonCallName(cell(row, 2));
    if (!ROSTER.has(name)) return;
    const calls = num(cell(row, 3));
    const taskCount = num(cell(row, 12));
    successful += calls;
    incoming += num(cell(row, 4));
    outgoing += num(cell(row, 5));
    tasksDone += taskCount;
    if (!people[name]) people[name] = { calls: 0, tasks: 0 };
    people[name].calls += calls;
    people[name].tasks += taskCount;
  });
  if (months.size < 12) throw new Error("В справочнике звонков нет всех месяцев 2026");
  const shown = ["Казак Светлана", "Большанина Людмила", "Заворотных Мария", "Майшева София"];
  const picked = {};
  shown.forEach((name) => {
    picked[name] = people[name] || { calls: 0, tasks: 0 };
  });
  return { successful, incoming, outgoing, tasksDone, people: picked };
}

async function loadSheet(name, sheetId = SHEET_ID) {
  const response = await fetch(sheetUrl(name, sheetId), { cache: "no-store" });
  if (!response.ok) throw new Error(`Таблица ответила ${response.status}`);
  const text = await response.text();
  if (!text || text.includes("<html")) throw new Error("Таблица вернула не CSV");
  return parseCsv(text);
}

async function loadLiveSlice() {
  const entries = await Promise.all(Object.entries(SHEETS).map(async ([key, name]) => {
    const rows = await loadSheet(name);
    if (rows.length < 2) throw new Error(`Пустой лист ${name}`);
    return [key, rows];
  }));
  const sheets = Object.fromEntries(entries);
  const magnet = countProject(sheets.magnet, {
    status: "Сводный отчет", statusValue: "Сдано",
    start: "Дата старта монтажа", accept: "Дата приемки ФО", manager: "Менеджер"
  });
  const apteka = countProject(sheets.apteka, {
    status: "Статус ТТ", statusValue: "Сдан",
    start: "Дата старта монтажа", accept: "Дата приемки ФО", manager: "Менеджер"
  });
  const lenta = countProject(sheets.lenta, {
    start: "Дата старта монтажа", accept: "Дата приемки ФО", manager: "Менеджер", extra: "ГМ/СМ"
  });
  const metro = countProject(sheets.metro, {
    status: "Статус ТТ", statusValue: "Принят",
    start: "Дата старта монтажа", accept: "Дата приемки ФО", manager: "Менеджер"
  });
  const fasol = countProject(sheets.fasol, {
    status: "Статус ТТ", statusValue: "Принят",
    start: "Дата старта монтажа", accept: "Дата приемки ФО", manager: "Менеджер"
  });
  const ramen = countProject(sheets.ramen, {
    status: "Принятие объекта", statusValue: "Принят",
    start: "Дата Монтажа", accept: "Дата приемки ФО", manager: "Менеджер"
  });
  const facade = countProject(sheets.facade, {
    status: "Принятие объекта", statusValue: "Принят",
    start: "Дата Монтажа", accept: "Дата приемки ФО", manager: "Менеджер"
  });
  const shelf = countProject(sheets.shelf, {
    status: "Принятие объекта", statusValue: "Принят",
    start: "Дата Монтажа экранов", accept: "Дата приемки ФО", manager: "Менеджер"
  });
  const extra = countProject(sheets.extra, {
    status: "Принятие объекта", statusValue: "Принят",
    start: "Дата Монтажа", accept: "Дата приемки ФО", manager: "Менеджер"
  });
  const service = readService(sheets.service);
  const callRows = await loadSheet("СПРАВОЧНИК", CALLS_SHEET_ID);
  if (callRows.length < 3) throw new Error("Пустой справочник звонков");
  return {
    weekly: readWeekly(sheets.weekly),
    magnet: { total: magnet.total, people: pick(magnet.people, ["Ивашнева Анастасия", "Казак Светлана", "Муха Екатерина"]) },
    apteka: { total: apteka.total, people: pick(apteka.people, ["Майшева София", "Ивашнева Анастасия", "Казак Светлана"]) },
    lenta: {
      total: lenta.total,
      gm: lenta.extraCount["ГМ"] || 0,
      sm: lenta.extraCount["СМ"] || 0,
      people: pick(lenta.people, ["Казак Светлана", "Оруджев Никита", "Майшева София"])
    },
    metro: { total: metro.total, people: pick(metro.people, ["Ивашнева Анастасия"]) },
    ramen: { total: ramen.total, people: pick(ramen.people, ["Казак Светлана", "Муха Екатерина"]) },
    fasol: { total: fasol.total, people: pick(fasol.people, ["Муха Екатерина", "Казак Светлана", "Носонович Михаил"]) },
    facade: { total: facade.total, people: pick(facade.people, ["Ивашнева Анастасия", "Большанина Людмила", "Оруджев Никита"]) },
    shelf: { total: shelf.total, people: pick(shelf.people, ["Большанина Людмила", "Казак Светлана"]) },
    extra: { total: extra.total, people: pick(extra.people, ["Пузикова Ева", "Коноверова Алиса"]) },
    service: {
      created: service.created,
      resolved: service.resolved,
      people: pick(service.people, [
        "Майшева София", "Гончарова Диана", "Заворотных Мария", "Федорцова Карина",
        "Грачев Евгений", "Рубцов Егор",         "Плюснина Дарья", "Симаков Вячеслав"
      ])
    },
    calls: readCalls(callRows)
  };
}

function renderRoute() {
  route.innerHTML = "";
  slides.forEach((slide, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = slide.stop;
    button.setAttribute("aria-current", i === index ? "true" : "false");
    button.addEventListener("click", () => go(i));
    route.appendChild(button);
  });
}

function render() {
  const slide = slides[index];
  const nums = (slide.nums || []).map(([value, label]) =>
    `<div class="num"><b>${value}</b><span>${label}</span></div>`
  ).join("");
  const people = (slide.people || []).map(([name, detail]) =>
    `<div class="person"><b>${name}</b><span>${detail}</span></div>`
  ).join("");

  stage.innerHTML = `
    <article class="slide" data-stop="${slide.stop}">
      <p class="kicker">${slide.kicker}</p>
      <h1>${slide.title}</h1>
      <p class="lead">${slide.lead}</p>
      ${nums ? `<div class="nums">${nums}</div>` : ""}
      ${people ? `<div class="people">${people}</div>` : ""}
      ${slide.note ? `<p class="note">${slide.note}</p>` : ""}
    </article>
  `;
  counter.textContent = `${index + 1} / ${slides.length}`;
  source.textContent = sourceNote;
  prev.disabled = index === 0;
  next.disabled = index === slides.length - 1;
  renderRoute();
}

function go(nextIndex) {
  index = Math.max(0, Math.min(slides.length - 1, nextIndex));
  render();
}

function applySlice(data, note) {
  slides = buildSlides(data);
  sourceNote = note;
  render();
}

function readStoredSlice() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.weekly || !parsed.magnet || !parsed.service) return null;
    return parsed;
  } catch (error) {
    return null;
  }
}

prev.addEventListener("click", () => go(index - 1));
next.addEventListener("click", () => go(index + 1));

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === " " || event.key === "PageDown") {
    event.preventDefault();
    go(index + 1);
  }
  if (event.key === "ArrowLeft" || event.key === "PageUp") {
    event.preventDefault();
    go(index - 1);
  }
  if (event.key === "Home") go(0);
  if (event.key === "End") go(slides.length - 1);
});

let touchX = null;
stage.addEventListener("touchstart", (event) => {
  touchX = event.changedTouches[0].clientX;
}, { passive: true });
stage.addEventListener("touchend", (event) => {
  if (touchX === null) return;
  const dx = event.changedTouches[0].clientX - touchX;
  if (dx < -40) go(index + 1);
  if (dx > 40) go(index - 1);
  touchX = null;
}, { passive: true });

const stored = readStoredSlice();
applySlice(stored || snapshot, stored ? "Показан последний сохранённый срез. Проверяю сводные таблицы…" : "Показан сохранённый срез. Проверяю сводные таблицы…");
stage.focus();

loadLiveSlice().then((live) => {
  localStorage.setItem(STORE_KEY, JSON.stringify(live));
  applySlice(live, "Цифры обновлены из сводных таблиц.");
}).catch(() => {
  const fallback = readStoredSlice() || snapshot;
  applySlice(fallback, "Таблица недоступна. Показан последний сохранённый срез.");
});
