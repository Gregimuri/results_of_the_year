const SHEET_ID = "1VFA_-Uhx8lXfKsE2Aoj6H3WfqrVZBv4Vlwmvs5y1LIs";
const CALLS_SHEET_ID = "1FNv6xdGNAtkAFWt36SqQ3dXAZh4FAvF6_RZj6qgQnuA";
const STORE_KEY = "itogi-2026-slice";

const ROSTER_LIST = [
  "Майшева София", "Заворотных Мария", "Ивашнева Анастасия", "Большанина Людмила",
  "Муха Екатерина", "Оруджев Никита", "Носонович Михаил", "Казак Светлана",
  "Романов Владислав", "Гончарова Диана", "Пузикова Ева", "Шульняев Артур",
  "Быкова Анастасия", "Коноверова Алиса", "Дмитриенко Дарья", "Федорцова Карина",
  "Лыкова Татьяна", "Брилиантов Антон", "Крючкова Полина", "Плюснина Дарья",
  "Колосок Анастасия"
];
const ROSTER = new Set(ROSTER_LIST);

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
  magnet: {
    total: 548,
    people: {
      "Майшева София": 32, "Заворотных Мария": 30, "Ивашнева Анастасия": 100, "Большанина Людмила": 31,
      "Муха Екатерина": 70, "Оруджев Никита": 24, "Носонович Михаил": 32, "Казак Светлана": 72,
      "Романов Владислав": 9, "Гончарова Диана": 1, "Пузикова Ева": 34, "Шульняев Артур": 9,
      "Быкова Анастасия": 17, "Коноверова Алиса": 19, "Дмитриенко Дарья": 9, "Лыкова Татьяна": 7,
      "Брилиантов Антон": 10, "Крючкова Полина": 2
    }
  },
  apteka: {
    total: 557,
    people: {
      "Майшева София": 76, "Заворотных Мария": 32, "Ивашнева Анастасия": 70, "Большанина Людмила": 20,
      "Муха Екатерина": 50, "Оруджев Никита": 36, "Носонович Михаил": 45, "Казак Светлана": 62,
      "Романов Владислав": 40, "Гончарова Диана": 11, "Пузикова Ева": 4, "Шульняев Артур": 12,
      "Быкова Анастасия": 6, "Коноверова Алиса": 4, "Дмитриенко Дарья": 10, "Лыкова Татьяна": 1,
      "Брилиантов Антон": 6, "Крючкова Полина": 2
    }
  },
  lenta: {
    total: 177, gm: 115, sm: 62,
    people: {
      "Майшева София": 24, "Заворотных Мария": 1, "Ивашнева Анастасия": 3, "Большанина Людмила": 7,
      "Муха Екатерина": 14, "Оруджев Никита": 25, "Носонович Михаил": 20, "Казак Светлана": 27,
      "Романов Владислав": 3, "Гончарова Диана": 1, "Пузикова Ева": 1, "Шульняев Артур": 12,
      "Дмитриенко Дарья": 1, "Крючкова Полина": 3
    }
  },
  metro: {
    total: 89,
    people: {
      "Майшева София": 9, "Заворотных Мария": 7, "Ивашнева Анастасия": 23, "Большанина Людмила": 3,
      "Муха Екатерина": 8, "Оруджев Никита": 6, "Носонович Михаил": 5, "Казак Светлана": 9,
      "Романов Владислав": 5, "Пузикова Ева": 1, "Шульняев Артур": 1, "Дмитриенко Дарья": 1
    }
  },
  ramen: {
    total: 19,
    people: {
      "Майшева София": 3, "Ивашнева Анастасия": 2, "Муха Екатерина": 4, "Оруджев Никита": 1, "Казак Светлана": 7
    }
  },
  fasol: {
    total: 389,
    people: {
      "Майшева София": 46, "Заворотных Мария": 21, "Ивашнева Анастасия": 16, "Большанина Людмила": 29,
      "Муха Екатерина": 78, "Оруджев Никита": 31, "Носонович Михаил": 47, "Казак Светлана": 63,
      "Романов Владислав": 20
    }
  },
  facade: {
    total: 858,
    people: {
      "Майшева София": 100, "Заворотных Мария": 77, "Ивашнева Анастасия": 131, "Большанина Людмила": 103,
      "Муха Екатерина": 102, "Оруджев Никита": 103, "Носонович Михаил": 32, "Казак Светлана": 71,
      "Романов Владислав": 57
    }
  },
  shelf: {
    total: 426,
    people: {
      "Майшева София": 22, "Заворотных Мария": 28, "Ивашнева Анастасия": 21, "Большанина Людмила": 96,
      "Муха Екатерина": 28, "Оруджев Никита": 35, "Носонович Михаил": 16, "Казак Светлана": 65,
      "Романов Владислав": 42, "Гончарова Диана": 24, "Пузикова Ева": 4, "Быкова Анастасия": 9,
      "Федорцова Карина": 1, "Брилиантов Антон": 9
    }
  },
  extra: {
    total: 655,
    people: {
      "Майшева София": 20, "Заворотных Мария": 23, "Ивашнева Анастасия": 19, "Большанина Людмила": 41,
      "Муха Екатерина": 58, "Оруджев Никита": 35, "Носонович Михаил": 48, "Казак Светлана": 47,
      "Романов Владислав": 22, "Гончарова Диана": 31, "Пузикова Ева": 118, "Шульняев Артур": 23,
      "Быкова Анастасия": 31, "Коноверова Алиса": 49, "Дмитриенко Дарья": 24, "Федорцова Карина": 4,
      "Лыкова Татьяна": 14, "Брилиантов Антон": 16, "Крючкова Полина": 2, "Колосок Анастасия": 5
    }
  },
  service: {
    created: 6890,
    resolved: 5661,
    people: {
      "Майшева София": 983, "Заворотных Мария": 501, "Ивашнева Анастасия": 29, "Большанина Людмила": 100,
      "Муха Екатерина": 280, "Оруджев Никита": 231, "Носонович Михаил": 141, "Казак Светлана": 313,
      "Романов Владислав": 45, "Гончарова Диана": 971, "Пузикова Ева": 189, "Шульняев Артур": 44,
      "Быкова Анастасия": 4, "Федорцова Карина": 300, "Брилиантов Антон": 8, "Крючкова Полина": 1,
      "Плюснина Дарья": 61, "Колосок Анастасия": 6
    }
  },
  calls: {
    successful: 15516,
    incoming: 7098,
    outgoing: 8418,
    tasksDone: 11820,
    people: {
      "Майшева София": { calls: 1498, tasks: 1815 },
      "Заворотных Мария": { calls: 1733, tasks: 1118 },
      "Ивашнева Анастасия": { calls: 1318, tasks: 789 },
      "Большанина Людмила": { calls: 2842, tasks: 651 },
      "Муха Екатерина": { calls: 1435, tasks: 1138 },
      "Оруджев Никита": { calls: 1280, tasks: 827 },
      "Носонович Михаил": { calls: 522, tasks: 781 },
      "Казак Светлана": { calls: 3007, tasks: 1046 },
      "Романов Владислав": { calls: 481, tasks: 569 },
      "Гончарова Диана": { calls: 275, tasks: 1299 },
      "Пузикова Ева": { calls: 0, tasks: 462 },
      "Шульняев Артур": { calls: 270, tasks: 182 },
      "Быкова Анастасия": { calls: 0, tasks: 166 },
      "Коноверова Алиса": { calls: 738, tasks: 122 },
      "Дмитриенко Дарья": { calls: 0, tasks: 97 },
      "Федорцова Карина": { calls: 0, tasks: 480 },
      "Лыкова Татьяна": { calls: 4, tasks: 69 },
      "Брилиантов Антон": { calls: 113, tasks: 83 },
      "Крючкова Полина": { calls: 0, tasks: 32 },
      "Плюснина Дарья": { calls: 0, tasks: 94 }
    }
  }
};

let slides = buildSlides(snapshot);
let sourceNote = "Показан сохранённый срез.";
let index = 0;
let motion = "next";

const stage = document.getElementById("stage");
const garland = document.getElementById("garland");
const counter = document.getElementById("counter");
const source = document.getElementById("source");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

function rosterPeople(people, format) {
  return ROSTER_LIST
    .filter((name) => people && people[name])
    .sort((a, b) => a.localeCompare(b, "ru"))
    .map((name) => [name, format(people[name])]);
}

function personalCards(data) {
  return ROSTER_LIST.slice().sort((a, b) => a.localeCompare(b, "ru")).map((name) => {
    const bits = [];
    const add = (label, value, format) => {
      if (value) bits.push(`${label}: ${format(value)}`);
    };
    add("Магнит", data.magnet.people[name], points);
    add("аптеки", data.apteka.people[name], pharmacies);
    add("Лента", data.lenta.people[name], points);
    add("Метро", data.metro.people[name], points);
    add("Рамен", data.ramen.people[name], points);
    add("Фасоль", data.fasol.people[name], points);
    add("фасады", data.facade.people[name], points);
    add("шелфбаннеры", data.shelf.people[name], points);
    add("ДО", data.extra.people[name], points);
    add("сервис", data.service.people[name], requests);
    const call = data.calls.people[name];
    if (call && call.calls) bits.push(callsWord(call.calls));
    if (call && call.tasks) bits.push(tasksWord(call.tasks));
    return [name, bits.join(" · ") || "своих закрытых цифр в этом срезе нет"];
  });
}

function buildSlides(data) {
  data = { ...data, calls: data.calls || snapshot.calls };
  const w = data.weekly;
  const weekTail = `Неделя 52: факт ${fmt(w.week52)}. Неделя 53: факт ${fmt(w.week53)}.`;
  return [
    {
      tone: "gold",
      kicker: "НПК ЭДТЕХ СОЛЮШНС · проектный отдел",
      title: "Итоги года 2026",
      hero: null,
      lead: "Ёлка уже горит, а мы открываем год по одной карточке. Здесь только календарный 2026 и свои закрытые результаты.",
      note: "Дальше — цифры отдела и имена менеджеров текущего списка."
    },
    {
      tone: "pine",
      kicker: "Недельный свод",
      title: "Год в цифрах",
      hero: w.fact,
      lead: `За 2026 год в недельном своде запланировали ${fmt(w.plan)} выхода и сделали ${fmt(w.fact)}. Принято ${fmt(w.accepted)} фотоотчётов.`,
      nums: [
        [w.plan, "план выходов"],
        [w.fact, "фактические выходы"],
        [w.accepted, "фотоотчёты приняты"]
      ],
      note: `Это свод недель 2026 года. Монтаж Магнита ДП/ПЧ в этот свод не входит. ${weekTail}`
    },
    {
      tone: "berry",
      kicker: "Недельный свод",
      title: weekLabel(w.peakWeek),
      hero: w.peakFact,
      lead: `Самая плотная неделя года — ${weekLabel(w.peakWeek)}: ${fmt(w.peakFact)} фактических выходов.`,
      nums: [[w.peakFact, "выходов за неделю"]],
      note: "Цифра из недельного свода 2026."
    },
    {
      tone: "gold",
      kicker: "Точки 2026",
      title: "Магнит",
      hero: data.magnet.total,
      lead: "Сданы точки, у которых и старт монтажа, и приёмка пришлись на 2026 год.",
      people: rosterPeople(data.magnet.people, points),
      note: "Старты 2025 года в этот итог не входят. У каждого своя цифра, без общего зачёта."
    },
    {
      tone: "pine",
      kicker: "Точки 2026",
      title: "Аптеки",
      hero: data.apteka.total,
      lead: "Сданы аптеки Магнита со стартом и приёмкой в 2026 году.",
      people: rosterPeople(data.apteka.people, pharmacies)
    },
    {
      tone: "ice",
      kicker: "Точки 2026",
      title: "Лента",
      hero: data.lenta.total,
      lead: `У точек Ленты старт и дата приёмки стоят в 2026 году. Среди них ${fmt(data.lenta.gm)} гипермаркетов и ${fmt(data.lenta.sm)} супермаркетов.`,
      nums: [
        [data.lenta.gm, "ГМ"],
        [data.lenta.sm, "СМ"]
      ],
      people: rosterPeople(data.lenta.people, points)
    },
    {
      tone: "berry",
      kicker: "Точки 2026",
      title: "Метро и Рамен",
      hero: null,
      lead: `На Метро приняты ${points(data.metro.total)} со стартом и приёмкой в 2026 году. На Магнит-Рамен приняты ${points(data.ramen.total)} с датой приёмки в 2026 году.`,
      nums: [
        [data.metro.total, "Метро"],
        [data.ramen.total, "Рамен"]
      ],
      people: rosterPeople(data.metro.people, (n) => `Метро, ${points(n)}`).concat(
        rosterPeople(data.ramen.people, (n) => `Рамен, ${points(n)}`)
      ),
      note: "Точку без даты старта и точку без даты приёмки в итог года не ставили."
    },
    {
      tone: "gold",
      kicker: "Точки 2026",
      title: "Фасоль",
      hero: data.fasol.total,
      lead: "Приняты точки Фасоли, у которых старт и приёмка относятся к 2026 году.",
      people: rosterPeople(data.fasol.people, points)
    },
    {
      tone: "pine",
      kicker: "Точки 2026",
      title: "Фасады",
      hero: data.facade.total,
      lead: "Приняты фасадные точки Магнита с датой монтажа и датой приёмки в 2026 году.",
      people: rosterPeople(data.facade.people, points),
      note: "Принятые точки без даты приёмки в итог года не входят."
    },
    {
      tone: "ice",
      kicker: "Точки 2026",
      title: "Зал и касса",
      hero: null,
      lead: "Приняты шелфбаннеры и точки ДО ДП ПЧ, закрытые в 2026 году.",
      nums: [
        [data.shelf.total, "шелфбаннеры"],
        [data.extra.total, "ДО ДП ПЧ"]
      ],
      people: rosterPeople(data.shelf.people, (n) => `шелфбаннеры, ${points(n)}`).concat(
        rosterPeople(data.extra.people, (n) => `ДО, ${points(n)}`)
      )
    },
    {
      tone: "berry",
      kicker: "Сверка с Магнитом",
      title: "Сервис",
      hero: data.service.resolved,
      lead: `В сверке с Магнитом в 2026 году созданы ${requests(data.service.created)}. С датой закрытия в 2026 решена ${requests(data.service.resolved)}.`,
      nums: [
        [data.service.created, "созданы в 2026"],
        [data.service.resolved, "решены в 2026"]
      ],
      people: rosterPeople(data.service.people, requests),
      note: "Показана только сверка с Магнитом. Строки без даты создания или закрытия в итог года не вошли."
    },
    {
      tone: "gold",
      kicker: "Таблица звонков и задач",
      title: "Связь",
      hero: data.calls.successful,
      lead: `За месяцы 2026 года у менеджеров текущего списка ${fmt(data.calls.successful)} успешных звонков и ${fmt(data.calls.tasksDone)} выполненных задач. Это другой источник, не фотоотчёты первой таблицы.`,
      nums: [
        [data.calls.incoming, "входящие успешные"],
        [data.calls.outgoing, "исходящие успешные"],
        [data.calls.tasksDone, "задачи выполнены"]
      ],
      people: ROSTER_LIST
        .filter((name) => data.calls.people[name] && (data.calls.people[name].calls || data.calls.people[name].tasks))
        .sort((a, b) => a.localeCompare(b, "ru"))
        .map((name) => {
          const item = data.calls.people[name];
          const bits = [];
          if (item.calls) bits.push(callsWord(item.calls));
          if (item.tasks) bits.push(tasksWord(item.tasks));
          return [name, bits.join(", ")];
        }),
      note: "Считаются месячные строки января–декабря 2026. Декабрь в выгрузке дошёл до 21 декабря."
    },
    {
      tone: "pine",
      kicker: "Текущий список",
      title: "Свои цифры",
      hero: null,
      lead: "Это не общий зачёт. У каждого менеджера — только свои закрытые точки, заявки и задачи 2026 года.",
      people: personalCards(data)
    },
    {
      tone: "berry",
      kicker: "Финал",
      title: "С Новым годом",
      hero: null,
      lead: "Спасибо проектному отделу. Год сложился из точек, выездов и людей, которые доводили свою работу до закрытия.",
      note: "НПК ЭДТЕХ СОЛЮШНС · итоги 2026"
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

function rosterOnly(people) {
  const out = {};
  ROSTER_LIST.forEach((name) => {
    if (people[name]) out[name] = people[name];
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
  return normName(value);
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
  return { successful, incoming, outgoing, tasksDone, people };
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
    magnet: { total: magnet.total, people: rosterOnly(magnet.people) },
    apteka: { total: apteka.total, people: rosterOnly(apteka.people) },
    lenta: {
      total: lenta.total,
      gm: lenta.extraCount["ГМ"] || 0,
      sm: lenta.extraCount["СМ"] || 0,
      people: rosterOnly(lenta.people)
    },
    metro: { total: metro.total, people: rosterOnly(metro.people) },
    ramen: { total: ramen.total, people: rosterOnly(ramen.people) },
    fasol: { total: fasol.total, people: rosterOnly(fasol.people) },
    facade: { total: facade.total, people: rosterOnly(facade.people) },
    shelf: { total: shelf.total, people: rosterOnly(shelf.people) },
    extra: { total: extra.total, people: rosterOnly(extra.people) },
    service: {
      created: service.created,
      resolved: service.resolved,
      people: rosterOnly(service.people)
    },
    calls: readCalls(callRows)
  };
}

function renderGarland() {
  garland.innerHTML = "";
  slides.forEach((slide, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.tone = slide.tone;
    button.title = slide.title;
    button.setAttribute("aria-label", slide.title);
    button.setAttribute("aria-current", i === index ? "true" : "false");
    if (i <= index) button.classList.add("is-lit");
    button.addEventListener("click", () => go(i));
    garland.appendChild(button);
  });
}

function animateCounts(root) {
  if (reduceMotion) return;
  root.querySelectorAll("[data-count]").forEach((node) => {
    const target = Number(node.dataset.count);
    if (!Number.isFinite(target)) return;
    const start = performance.now();
    const duration = 700;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      node.textContent = fmt(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick);
    };
    node.textContent = "0";
    requestAnimationFrame(tick);
  });
}

function render() {
  const slide = slides[index];
  const nums = (slide.nums || []).map(([value, label], i) =>
    `<div class="num" style="animation-delay:${0.04 * i}s"><b data-count="${value}">${fmt(value)}</b><span>${label}</span></div>`
  ).join("");
  const people = (slide.people || []).map(([name, detail], i) =>
    `<div class="person" style="animation-delay:${0.03 * i}s"><b>${name}</b><span>${detail}</span></div>`
  ).join("");
  const hero = slide.hero == null ? "" : `<p class="hero-number" data-count="${slide.hero}">${fmt(slide.hero)}</p>`;

  stage.innerHTML = `
    <article class="card enter-${motion}" data-card="${slide.title}">
      <p class="kicker">${slide.kicker}</p>
      <h1>${slide.title}</h1>
      ${hero}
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
  renderGarland();
  animateCounts(stage);
}

function go(nextIndex) {
  const bounded = Math.max(0, Math.min(slides.length - 1, nextIndex));
  motion = bounded < index ? "prev" : "next";
  index = bounded;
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
    if (!parsed || !parsed.weekly || !parsed.magnet || !parsed.service || !parsed.calls) return null;
    return parsed;
  } catch (error) {
    return null;
  }
}

function startSnow() {
  const canvas = document.getElementById("snow");
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext("2d");
  const flakes = Array.from({ length: 70 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1 + Math.random() * 2.2,
    s: 0.3 + Math.random() * 0.8
  }));
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);
  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255,255,255,.78)";
    flakes.forEach((flake) => {
      flake.y += flake.s / canvas.height * 8;
      flake.x += Math.sin(flake.y * 12) * 0.0008;
      if (flake.y > 1) flake.y = -0.02;
      ctx.beginPath();
      ctx.arc(flake.x * canvas.width, flake.y * canvas.height, flake.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  };
  draw();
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

startSnow();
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
