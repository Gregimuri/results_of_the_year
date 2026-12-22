const SHEET_ID = "1VFA_-Uhx8lXfKsE2Aoj6H3WfqrVZBv4Vlwmvs5y1LIs";
const CALLS_SHEET_ID = "1FNv6xdGNAtkAFWt36SqQ3dXAZh4FAvF6_RZj6qgQnuA";
const STORE_KEY = "itogi-2026-accept";

const ROSTER_LIST = [
  "Майшева София", "Заворотных Мария", "Ивашнева Анастасия", "Большанина Людмила",
  "Муха Екатерина", "Оруджев Никита", "Носонович Михаил", "Казак Светлана",
  "Романов Владислав", "Гончарова Диана", "Пузикова Ева", "Шульняев Артур",
  "Быкова Анастасия", "Коноверова Алиса", "Федорцова Карина",
  "Лыкова Татьяна", "Брилиантов Антон", "Крючкова Полина", "Плюснина Дарья",
  "Колосок Анастасия"
];
const ROSTER = new Set(ROSTER_LIST);
const MONTHS = ["", "январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"];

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
  weekly: {
    year: 2026,
    plan: 11173, fact: 10814, accepted: 9808, peakWeek: 51, peakFact: 519, week52: 4, week53: 3,
    facts: [0, 4, 32, 61, 46, 70, 91, 67, 71, 85, 58, 40, 27, 14, 32, 102, 179, 197, 156, 173, 197, 165, 117, 133, 172, 228, 244, 355, 272, 186, 153, 222, 271, 293, 405, 357, 377, 421, 421, 458, 371, 360, 180, 204, 180, 336, 445, 422, 432, 406, 519, 4, 3]
  },
  callMonths: { 1: 324, 2: 392, 3: 323, 4: 724, 5: 980, 6: 1448, 7: 1997, 8: 2045, 9: 2095, 10: 1822, 11: 2238, 12: 1128 },
  magnet: {
    total: 726,
    people: {
      "Майшева София": 39, "Заворотных Мария": 51, "Ивашнева Анастасия": 125, "Большанина Людмила": 34,
      "Муха Екатерина": 95, "Оруджев Никита": 28, "Носонович Михаил": 53, "Казак Светлана": 88,
      "Романов Владислав": 15, "Гончарова Диана": 6, "Пузикова Ева": 43, "Шульняев Артур": 10,
      "Быкова Анастасия": 18, "Коноверова Алиса": 25, "Лыкова Татьяна": 7,
      "Брилиантов Антон": 10, "Крючкова Полина": 2
    }
  },
  apteka: {
    total: 572,
    people: {
      "Майшева София": 79, "Заворотных Мария": 32, "Ивашнева Анастасия": 70, "Большанина Людмила": 20,
      "Муха Екатерина": 55, "Оруджев Никита": 39, "Носонович Михаил": 46, "Казак Светлана": 65,
      "Романов Владислав": 40, "Гончарова Диана": 11, "Пузикова Ева": 4, "Шульняев Артур": 12,
      "Быкова Анастасия": 6, "Коноверова Алиса": 4, "Лыкова Татьяна": 1,
      "Брилиантов Антон": 6, "Крючкова Полина": 2
    }
  },
  lenta: {
    total: 192, gm: 126, sm: 66,
    people: {
      "Майшева София": 26, "Заворотных Мария": 1, "Ивашнева Анастасия": 7, "Большанина Людмила": 7,
      "Муха Екатерина": 14, "Оруджев Никита": 29, "Носонович Михаил": 23, "Казак Светлана": 28,
      "Романов Владислав": 3, "Гончарова Диана": 1, "Пузикова Ева": 1, "Шульняев Артур": 12,
      "Крючкова Полина": 3
    }
  },
  metro: {
    total: 90,
    people: {
      "Майшева София": 9, "Заворотных Мария": 7, "Ивашнева Анастасия": 23, "Большанина Людмила": 3,
      "Муха Екатерина": 8, "Оруджев Никита": 6, "Носонович Михаил": 6, "Казак Светлана": 9,
      "Романов Владислав": 5, "Пузикова Ева": 1, "Шульняев Артур": 1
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
    total: 658,
    people: {
      "Майшева София": 20, "Заворотных Мария": 23, "Ивашнева Анастасия": 19, "Большанина Людмила": 41,
      "Муха Екатерина": 58, "Оруджев Никита": 35, "Носонович Михаил": 48, "Казак Светлана": 48,
      "Романов Владислав": 22, "Гончарова Диана": 31, "Пузикова Ева": 118, "Шульняев Артур": 23,
      "Быкова Анастасия": 31, "Коноверова Алиса": 49, "Федорцова Карина": 4,
      "Лыкова Татьяна": 15, "Брилиантов Антон": 16, "Крючкова Полина": 3, "Колосок Анастасия": 5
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
  pointMonths: { 1: 288, 2: 476, 3: 307, 4: 120, 5: 218, 6: 400, 7: 376, 8: 239, 9: 370, 10: 356, 11: 492, 12: 288 },
  decemberPeople: {
    "Носонович Михаил": 36, "Казак Светлана": 35, "Пузикова Ева": 33, "Муха Екатерина": 27,
    "Большанина Людмила": 26, "Ивашнева Анастасия": 24, "Брилиантов Антон": 19, "Быкова Анастасия": 15,
    "Коноверова Алиса": 15, "Оруджев Никита": 12, "Майшева София": 9,
    "Лыкова Татьяна": 8, "Шульняев Артур": 7, "Романов Владислав": 5, "Колосок Анастасия": 5,
    "Крючкова Полина": 2, "Федорцова Карина": 1
  },
  serviceSeptemberPeople: {
    "Гончарова Диана": 242, "Муха Екатерина": 107, "Заворотных Мария": 99, "Майшева София": 84,
    "Казак Светлана": 41, "Пузикова Ева": 36, "Большанина Людмила": 31, "Носонович Михаил": 28,
    "Оруджев Никита": 26, "Романов Владислав": 19, "Ивашнева Анастасия": 4
  },
  lentaGmPeople: {
    "Майшева София": 24, "Носонович Михаил": 18, "Оруджев Никита": 15, "Муха Екатерина": 12,
    "Казак Светлана": 10, "Большанина Людмила": 7, "Шульняев Артур": 6, "Романов Владислав": 3,
    "Крючкова Полина": 3, "Ивашнева Анастасия": 3, "Заворотных Мария": 1, "Гончарова Диана": 1,
    "Пузикова Ева": 1
  },
  pointRegions: {
    "пермский край": { "Оруджев Никита": 119, "Заворотных Мария": 41, "Пузикова Ева": 2 },
    "нижегородская область": { "Заворотных Мария": 80, "Быкова Анастасия": 5 },
    "татарстан": { "Романов Владислав": 33, "Майшева София": 25, "Брилиантов Антон": 10 },
    "башкортостан": { "Коноверова Алиса": 29, "Романов Владислав": 24, "Носонович Михаил": 4, "Ивашнева Анастасия": 2 },
    "астраханская область": { "Брилиантов Антон": 7 }
  },
  sheetRegions: {
    "lenta:кемеровская область": { "Шульняев Артур": 12, "Муха Екатерина": 2 },
    "apteka:волгоградская область": { "Носонович Михаил": 1 },
    "extra:ставропольский край": { "Быкова Анастасия": 9, "Муха Екатерина": 3 }
  },
  serviceRegions: {
    "санкт-петербург": {
      "Федорцова Карина": 222, "Казак Светлана": 212, "Майшева София": 38, "Гончарова Диана": 24,
      "Брилиантов Антон": 6, "Плюснина Дарья": 4, "Большанина Людмила": 1
    },
    "новосибирская область": {
      "Плюснина Дарья": 41, "Казак Светлана": 24, "Майшева София": 3, "Пузикова Ева": 2, "Оруджев Никита": 1
    }
  },
  calls: {
    successful: 15516,
    incoming: 7098,
    outgoing: 8418,
    tasksDone: 11723,
    people: {
      "Майшева София": { calls: 1498, incoming: 865, outgoing: 633, tasks: 1815 },
      "Заворотных Мария": { calls: 1733, incoming: 831, outgoing: 902, tasks: 1118 },
      "Ивашнева Анастасия": { calls: 1318, incoming: 648, outgoing: 670, tasks: 789 },
      "Большанина Людмила": { calls: 2842, incoming: 1059, outgoing: 1783, tasks: 651 },
      "Муха Екатерина": { calls: 1435, incoming: 621, outgoing: 814, tasks: 1138 },
      "Оруджев Никита": { calls: 1280, incoming: 659, outgoing: 621, tasks: 827 },
      "Носонович Михаил": { calls: 522, incoming: 311, outgoing: 211, tasks: 781 },
      "Казак Светлана": { calls: 3007, incoming: 1300, outgoing: 1707, tasks: 1046 },
      "Романов Владислав": { calls: 481, incoming: 252, outgoing: 229, tasks: 569 },
      "Гончарова Диана": { calls: 275, incoming: 178, outgoing: 97, tasks: 1299 },
      "Пузикова Ева": { calls: 0, incoming: 0, outgoing: 0, tasks: 462 },
      "Шульняев Артур": { calls: 270, incoming: 82, outgoing: 188, tasks: 182 },
      "Быкова Анастасия": { calls: 0, incoming: 0, outgoing: 0, tasks: 166 },
      "Коноверова Алиса": { calls: 738, incoming: 225, outgoing: 513, tasks: 122 },
      "Федорцова Карина": { calls: 0, incoming: 0, outgoing: 0, tasks: 480 },
      "Лыкова Татьяна": { calls: 4, incoming: 2, outgoing: 2, tasks: 69 },
      "Брилиантов Антон": { calls: 113, incoming: 65, outgoing: 48, tasks: 83 },
      "Крючкова Полина": { calls: 0, incoming: 0, outgoing: 0, tasks: 32 },
      "Плюснина Дарья": { calls: 0, incoming: 0, outgoing: 0, tasks: 94 }
    }
  }
};

let slides = [];
let index = 0;
let motion = "next";

const stage = document.getElementById("stage");
const garland = document.getElementById("garland");
const counter = document.getElementById("counter");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const welcome = document.getElementById("welcome");
const show = document.getElementById("show");
const startButton = document.getElementById("start");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let started = false;

function fmt(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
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

function rankedPeople(people, format, valueOf) {
  return ROSTER_LIST
    .filter((name) => people && valueOf(people[name]))
    .sort((a, b) => valueOf(people[b]) - valueOf(people[a]) || a.localeCompare(b, "ru"))
    .map((name) => [name, format(valueOf(people[name])), valueOf(people[name])]);
}

function projectPeople(people, format, total) {
  const cards = ROSTER_LIST
    .filter((name) => people && people[name])
    .sort((a, b) => people[b] - people[a] || a.localeCompare(b, "ru"))
    .map((name) => [name, format(people[name]), people[name]]);
  const shown = cards.reduce((sum, card) => sum + card[2], 0);
  const other = (total || 0) - shown;
  if (other > 0) cards.push(["Другие менеджеры", format(other), other]);
  return cards;
}

function sumPeople(maps) {
  const out = {};
  maps.forEach((people) => {
    Object.keys(people || {}).forEach((name) => {
      if (!ROSTER.has(name)) return;
      out[name] = (out[name] || 0) + people[name];
    });
  });
  return out;
}

function leaders(people, pickValue) {
  let best = 0;
  ROSTER_LIST.forEach((name) => {
    const value = pickValue(people[name]);
    if (value > best) best = value;
  });
  const names = ROSTER_LIST
    .filter((name) => best > 0 && pickValue(people[name]) === best)
    .sort((a, b) => a.localeCompare(b, "ru"));
  return { value: best, names };
}

function joinNames(names) {
  if (names.length <= 1) return names[0] || "";
  return `${names.slice(0, -1).join(", ")} и ${names[names.length - 1]}`;
}

function awardSlide(tone, title, result, format, praise) {
  const names = joinNames(result.names);
  const figure = format(result.value);
  return {
    tone,
    award: true,
    kicker: "Новогодняя номинация",
    title,
    hero: result.value,
    lead: names,
    people: result.names.map((name) => [name, figure]),
    note: praise
  };
}

function ownAward(tone, title, name, value, format, praise) {
  if (!value) return null;
  return awardSlide(tone, title, { value, names: [name] }, format, praise);
}

function callValue(data, name, field) {
  const item = data.calls && data.calls.people && data.calls.people[name];
  return (item && item[field]) || 0;
}

const MONTH_SHORT = ["", "янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];

function chartPeak(values) {
  let peak = 0;
  values.forEach((value) => {
    if (value > peak) peak = value;
  });
  return peak;
}

function barChart(items, kind) {
  const peak = chartPeak(items.map((item) => item.value));
  const cols = items.map((item, i) => {
    const height = peak ? Math.max(item.value ? 4 : 0, Math.round((item.value / peak) * 100)) : 0;
    const peakClass = item.value === peak && peak > 0 ? " is-peak" : "";
    const showValue = kind !== "weeks" || peakClass;
    const week = Number(item.label);
    const nearPeak = kind === "weeks" && items.some((other) => other.value === peak && peak > 0 && Math.abs(Number(other.label) - week) === 1);
    const showLabel = kind !== "weeks" || item.label === "1" || (week % 5 === 0 && !nearPeak) || peakClass;
    return `<div class="chart-col${peakClass}" style="animation-delay:${0.035 * i}s" title="${item.title}">
      <span class="chart-value">${showValue ? fmt(item.value) : ""}</span>
      <span class="chart-track"><span class="chart-bar" style="height:${height}%"></span></span>
      <span class="chart-label">${showLabel ? item.label : ""}</span>
    </div>`;
  }).join("");
  return `<div class="chart chart-${kind}" role="img" aria-label="${kind === "weeks" ? "Фактические выходы по неделям 2026 года" : "Значения по месяцам 2026 года"}"><div class="chart-plot">${cols}</div></div>`;
}

function weeklyChart(weekly) {
  const facts = Array.isArray(weekly.facts) ? weekly.facts : snapshot.weekly.facts;
  return barChart(facts.map((value, i) => ({
    value,
    label: String(i + 1),
    title: `Неделя ${i + 1}: ${fmt(value)}`
  })), "weeks");
}

function monthChart(months) {
  return barChart(Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    const value = Number((months && months[month]) || 0);
    return {
      value,
      label: MONTH_SHORT[month],
      title: `${MONTHS[month]}: ${fmt(value)}`
    };
  }), "months");
}

slides = buildSlides(snapshot);

function nominationSlides(data) {
  const pointTotals = sumPeople([
    data.magnet.people, data.apteka.people, data.lenta.people, data.metro.people, data.ramen.people,
    data.fasol.people, data.facade.people, data.shelf.people, data.extra.people
  ]);
  const months = data.pointMonths || {};
  let bestMonthValue = 0;
  Object.keys(months).forEach((month) => {
    const value = months[month];
    if (value > bestMonthValue) bestMonthValue = value;
  });
  const monthNames = Object.keys(months)
    .filter((month) => months[month] === bestMonthValue && bestMonthValue > 0)
    .map((month) => MONTHS[Number(month)]);
  return [
    {
      tone: "gold",
      kicker: "Праздничный блок",
      title: "Именные огоньки",
      story: true,
      hero: null,
      lead: "Дальше зажигаем номинации. В каждой — человек и его собственная цифра. Общего зачёта нет, сравнивать никого не будем: просто скажем спасибо за закрытую работу."
    },
    awardSlide("gold", "Самый большой урожай точек", leaders(pointTotals, (value) => value || 0), points, "Закрытые точки без сервиса с приёмкой в 2026 году. Спасибо за этот урожай."),
    awardSlide("berry", "Сервисный огонёк года", leaders(data.service.people, (value) => value || 0), requests, "Больше всего решённых сервисных заявок сверки с Магнитом, с датой закрытия в 2026. Спасибо, что доводили выезды до решения."),
    {
      tone: "pine",
      award: true,
      kicker: "Новогодняя номинация",
      title: "Самый продуктивный месяц",
      hero: bestMonthValue,
      feature: true,
      featureTitle: monthNames.join(" и "),
      featureLabel: "закрытых точек"
    },
    awardSlide("ice", "Самый звонкий голос года", leaders(data.calls.people, (item) => (item && item.calls) || 0), callsWord, "Больше всего успешных звонков за месяцы 2026 года. Спасибо, что держали связь."),
    awardSlide("gold", "Огни Магнита", leaders(data.magnet.people, (value) => value || 0), points, "Больше всего сданных точек Магнита с приёмкой в 2026. Спасибо за эти открытия."),
    awardSlide("pine", "Аптечная гирлянда", leaders(data.apteka.people, (value) => value || 0), pharmacies, "Больше всего сданных аптек Магнита с приёмкой в 2026. Спасибо за эту заботливую работу."),
    awardSlide("berry", "Тёплые точки Фасоли", leaders(data.fasol.people, (value) => value || 0), points, "Больше всего принятых точек Фасоли с приёмкой в 2026. Спасибо за этот результат."),
    awardSlide("ice", "Фасадный блеск", leaders(data.facade.people, (value) => value || 0), points, "Больше всего принятых фасадов с приёмкой в 2026. Спасибо, фасады засияли."),
    awardSlide("gold", "Полки в огоньках", leaders(data.shelf.people, (value) => value || 0), points, "Больше всего принятых шелфбаннеров в 2026. Спасибо за зал, который собрали до приёмки."),
    awardSlide("pine", "Касса, которая зажглась", leaders(data.extra.people, (value) => value || 0), points, "Больше всего принятых точек ДО ДП ПЧ в 2026. Спасибо за закрытые кассовые точки."),
    awardSlide("berry", "Гипермаркеты Ленты", leaders(data.lentaGmPeople || {}, (value) => value || 0), points, "Больше всего точек Ленты формата ГМ с приёмкой в 2026. Спасибо за эти большие открытия."),
    awardSlide("ice", "Исходящий праздничный звонок", leaders(data.calls.people, (item) => (item && item.outgoing) || 0), callsWord, "Больше всего успешных исходящих звонков за 2026 год. Спасибо, что сами выходили на связь."),
    awardSlide("gold", "Задачи, доведённые до конца", leaders(data.calls.people, (item) => (item && item.tasks) || 0), tasksWord, "Больше всего выполненных задач во второй таблице за 2026 год. Это не фотоотчёты первой таблицы. Спасибо за доведённые дела."),
    ownAward("pine", "Свой кассовый результат", "Быкова Анастасия", (data.extra.people && data.extra.people["Быкова Анастасия"]) || 0, points, `${points((data.extra.people && data.extra.people["Быкова Анастасия"]) || 0)} ДО ДП ПЧ с приёмкой в 2026. Это её собственный результат. Спасибо за эти закрытые точки.`),
    ownAward("ice", "Своя линия связи", "Коноверова Алиса", callValue(data, "Коноверова Алиса", "calls"), callsWord, `${callsWord(callValue(data, "Коноверова Алиса", "calls"))} за месяцы 2026 года. Это её собственная связь. Спасибо, что держала линию.`),
    ownAward("berry", "Свой сервисный огонёк", "Федорцова Карина", (data.service.people && data.service.people["Федорцова Карина"]) || 0, requests, `${requests((data.service.people && data.service.people["Федорцова Карина"]) || 0)} с датой закрытия в 2026. Это её собственный сервис. Спасибо, что доводила выезды до решения.`),
    ownAward("gold", "Свои открытия Магнита", "Лыкова Татьяна", (data.magnet.people && data.magnet.people["Лыкова Татьяна"]) || 0, points, `${points((data.magnet.people && data.magnet.people["Лыкова Татьяна"]) || 0)} Магнита с приёмкой в 2026. Это её собственный результат. Спасибо за эти открытия.`),
    ownAward("ice", "Свой выход на связь", "Брилиантов Антон", callValue(data, "Брилиантов Антон", "calls"), callsWord, `${callsWord(callValue(data, "Брилиантов Антон", "calls"))} за месяцы 2026 года. Это его собственная связь. Спасибо, что был на связи.`),
    ownAward("gold", "Свои закрытые задачи", "Крючкова Полина", callValue(data, "Крючкова Полина", "tasks"), tasksWord, `${tasksWord(callValue(data, "Крючкова Полина", "tasks"))} во второй таблице за 2026 год. Это её собственные задачи. Спасибо за доведённые дела.`),
    ownAward("pine", "Свой задачный результат", "Плюснина Дарья", callValue(data, "Плюснина Дарья", "tasks"), tasksWord, `${tasksWord(callValue(data, "Плюснина Дарья", "tasks"))} во второй таблице за 2026 год. Это её собственные задачи. Спасибо за доведённые дела.`),
    ownAward("berry", "Свои сервисные решения", "Колосок Анастасия", (data.service.people && data.service.people["Колосок Анастасия"]) || 0, requests, `${requests((data.service.people && data.service.people["Колосок Анастасия"]) || 0)} с датой закрытия в 2026. Это её собственный сервис. Спасибо за эти решения.`)
  ].filter(Boolean);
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
    return [name, bits.join(" · ") || "своих закрытых цифр пока нет — спасибо, что вы в команде"];
  });
}

function buildSlides(data) {
  data = {
    ...data,
    calls: rosterCalls(data.calls || snapshot.calls),
    weekly: data.weekly && data.weekly.year === 2026 && Array.isArray(data.weekly.facts) ? data.weekly : snapshot.weekly,
    callMonths: data.callMonths || snapshot.callMonths,
    pointMonths: data.pointMonths || snapshot.pointMonths,
    lentaGmPeople: data.lentaGmPeople || snapshot.lentaGmPeople
  };
  const w = data.weekly;
  return [
    {
      tone: "gold",
      opening: true,
      kicker: "НПК ЭДТЕХ СОЛЮШНС",
      title: "Итоги года 2026",
      hero: null
    },
    {
      tone: "pine",
      kicker: "Недельный свод",
      title: "Год в цифрах",
      roomy: true,
      hero: w.fact,
      lead: `Какой год получился. В недельном своде запланировали ${fmt(w.plan)} выхода и сделали ${fmt(w.fact)}. Принято ${fmt(w.accepted)} фотоотчётов. Спасибо всей команде за эти выходы.`,
      nums: [
        [w.plan, "план выходов"],
        [w.fact, "фактические выходы"],
        [w.accepted, "фотоотчёты приняты"]
      ]
    },
    {
      tone: "berry",
      kicker: "Недельный свод",
      title: "Самая яркая неделя",
      hero: w.peakFact,
      feature: true,
      featureTitle: weekLabel(w.peakWeek),
      featureLabel: "выходов за неделю",
      featureNote: `Самая плотная неделя года — ${weekLabel(w.peakWeek)}: ${fmt(w.peakFact)} фактических выходов. Вот это был ритм.`
    },
    {
      tone: "ice",
      kicker: "Недельный свод",
      title: "Ритм выходов",
      hero: null,
      lead: "Так отдел шёл по неделям 2026 года. Каждый столбик — фактические выходы одной недели.",
      chart: weeklyChart(w)
    },
    {
      tone: "gold",
      kicker: "Точки 2026",
      title: "Магнит",
      hero: data.magnet.total,
      lead: "Сданы точки Магнита с приёмкой в 2026 году. У каждого своя цифра — просто чтобы сказать спасибо.",
      rankPeople: true,
      people: projectPeople(data.magnet.people, points, data.magnet.total)
    },
    {
      tone: "pine",
      kicker: "Точки 2026",
      title: "Аптеки",
      hero: data.apteka.total,
      lead: "Сданы аптеки Магнита с приёмкой в 2026 году. Спасибо всем, кто довёл аптеку до сдачи.",
      rankPeople: true,
      people: projectPeople(data.apteka.people, pharmacies, data.apteka.total)
    },
    {
      tone: "ice",
      kicker: "Точки 2026",
      title: "Лента",
      hero: data.lenta.total,
      lead: `У точек Ленты дата приёмки стоит в 2026 году. Среди них ${fmt(data.lenta.gm)} гипермаркетов и ${fmt(data.lenta.sm)} супермаркетов. Спасибо за эти открытия.`,
      nums: [
        [data.lenta.gm, "ГМ"],
        [data.lenta.sm, "СМ"]
      ],
      rankPeople: true,
      people: projectPeople(data.lenta.people, points, data.lenta.total)
    },
    {
      tone: "berry",
      kicker: "Точки 2026",
      title: "Метро",
      hero: data.metro.total,
      lead: "Приняты точки Метро с приёмкой в 2026 году. Спасибо за эти открытия.",
      rankPeople: true,
      people: projectPeople(data.metro.people, points, data.metro.total)
    },
    {
      tone: "gold",
      kicker: "Точки 2026",
      title: "Рамен",
      hero: data.ramen.total,
      lead: "Приняты точки Магнит-Рамен с датой приёмки в 2026 году. Спасибо за эти свои результаты.",
      rankPeople: true,
      people: projectPeople(data.ramen.people, points, data.ramen.total)
    },
    {
      tone: "gold",
      kicker: "Точки 2026",
      title: "Фасоль",
      hero: data.fasol.total,
      lead: "Приняты точки Фасоли с приёмкой в 2026 году. Спасибо за каждую закрытую точку.",
      rankPeople: true,
      people: projectPeople(data.fasol.people, points, data.fasol.total)
    },
    {
      tone: "pine",
      kicker: "Точки 2026",
      title: "Фасады",
      hero: data.facade.total,
      lead: "Приняты фасадные точки Магнита с датой приёмки в 2026 году. Спасибо, фасады этого года уже приняты.",
      rankPeople: true,
      people: projectPeople(data.facade.people, points, data.facade.total)
    },
    {
      tone: "ice",
      kicker: "Точки 2026",
      title: "Шелфбаннеры",
      hero: data.shelf.total,
      lead: "Приняты шелфбаннеры, закрытые в 2026 году. Спасибо за зал, который довели до приёмки.",
      rankPeople: true,
      people: projectPeople(data.shelf.people, points, data.shelf.total)
    },
    {
      tone: "berry",
      kicker: "Точки 2026",
      title: "ДО ДП ПЧ",
      hero: data.extra.total,
      lead: "Приняты точки ДО ДП ПЧ, закрытые в 2026 году. Спасибо за кассу, которую довели до приёмки.",
      rankPeople: true,
      people: projectPeople(data.extra.people, points, data.extra.total)
    },
    {
      tone: "gold",
      kicker: "Точки 2026",
      title: "Точки по месяцам",
      hero: null,
      lead: "Закрытые точки календарного 2026 по месяцу приёмки. Сервис в этот ритм не входит.",
      chart: monthChart(data.pointMonths)
    },
    {
      tone: "pine",
      kicker: "Сверка с Магнитом",
      title: "Сервис",
      hero: data.service.resolved,
      lead: `В сверке с Магнитом в 2026 году созданы ${requests(data.service.created)}. С датой закрытия в 2026 решена ${requests(data.service.resolved)}. Спасибо за выезды, которые дошли до решения.`,
      nums: [
        [data.service.created, "созданы в 2026"],
        [data.service.resolved, "решены в 2026"]
      ],
      rankPeople: true,
      people: rankedPeople(data.service.people, requests, (value) => value || 0)
    },
    {
      tone: "gold",
      kicker: "Таблица звонков и задач",
      title: "Звонки",
      hero: data.calls.successful,
      lead: `За месяцы 2026 года у менеджеров текущего списка ${fmt(data.calls.successful)} успешных звонков. Это таблица связи, не фотоотчёты. Спасибо, что были на связи.`,
      nums: [
        [data.calls.incoming, "входящие успешные"],
        [data.calls.outgoing, "исходящие успешные"]
      ],
      rankPeople: true,
      people: rankedPeople(data.calls.people, callsWord, (item) => (item && item.calls) || 0)
    },
    {
      tone: "pine",
      kicker: "Таблица звонков и задач",
      title: "Звонки по месяцам",
      hero: null,
      lead: "Успешные звонки менеджеров текущего списка по месяцам 2026 года. Это связь, не фотоотчёты.",
      chart: monthChart(data.callMonths)
    },
    {
      tone: "ice",
      kicker: "Битрикс",
      title: "Задачи в Битриксе",
      hero: data.calls.tasksDone,
      lead: `За месяцы 2026 года у менеджеров текущего списка выполнены ${tasksWord(data.calls.tasksDone)} в Битриксе. Это не фотоотчёты первой таблицы. Спасибо за доведённые дела.`,
      rankPeople: true,
      people: rankedPeople(data.calls.people, tasksWord, (item) => (item && item.tasks) || 0)
    },
    ...nominationSlides(data),
    {
      tone: "pine",
      kicker: "Текущий список",
      title: "Свои цифры",
      hero: null,
      lead: "Это не общий зачёт и не сравнение. У каждого менеджера — только свои закрытые точки, заявки и задачи 2026 года. Спасибо каждому за свою часть года.",
      people: personalCards(data)
    },
    {
      tone: "berry",
      kicker: "Финал",
      title: "С Новым годом",
      story: true,
      hero: null,
      lead: "Спасибо проектному отделу. Год сложился из точек, выездов, звонков и людей, которые по-доброму доводили свою работу до закрытия. С Новым годом, пусть следующий будет тёплым.",
      note: "НПК ЭДТЕХ СОЛЮШНС итоги 2026"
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

function monthOf(value) {
  const text = String(value || "").trim();
  if (!text || text.startsWith("#")) return null;
  let match = text.match(/^(\d{2})\.(\d{2})\.(\d{4})/);
  if (match) return Number(match[2]);
  match = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) return Number(match[2]);
  return null;
}

function regionKey(value) {
  const text = String(value || "").trim().toLowerCase().replace(/ё/g, "е").replace(/[.,]/g, " ").replace(/\s+/g, " ").trim();
  const aliases = {
    "респ татарстан": "татарстан",
    "татарстан респ": "татарстан",
    "республика татарстан": "татарстан",
    "татарстан": "татарстан",
    "респ башкортостан": "башкортостан",
    "башкортостан респ": "башкортостан",
    "республика башкортостан": "башкортостан",
    "башкортостан": "башкортостан",
    "нижегородская обл": "нижегородская область",
    "нижегородская область": "нижегородская область",
    "нижний новгород": "нижегородская область",
    "санкт петербург г": "санкт-петербург",
    "санкт-петербург г": "санкт-петербург",
    "санкт петербург": "санкт-петербург",
    "санкт-петербург": "санкт-петербург",
    "кемеровская обл": "кемеровская область",
    "кемеровская область": "кемеровская область",
    "новосибирская обл": "новосибирская область",
    "новосибирская область": "новосибирская область",
    "астраханская обл": "астраханская область",
    "астраханская область": "астраханская область",
    "волгоградская обл": "волгоградская область",
    "волгоградская область": "волгоградская область",
    "пермский край": "пермский край",
    "ставропольский край": "ставропольский край"
  };
  return aliases[text] || text;
}

function addRegion(map, region, name) {
  if (!map[region]) map[region] = {};
  map[region][name] = (map[region][name] || 0) + 1;
}

function rosterRegions(map) {
  const out = {};
  Object.keys(map || {}).forEach((region) => {
    const people = rosterOnly(map[region]);
    if (Object.keys(people).length) out[region] = people;
  });
  return out;
}

function mergeRegions(parts) {
  const out = {};
  parts.forEach((part) => {
    Object.keys(part.regionPeople || {}).forEach((region) => {
      if (!out[region]) out[region] = {};
      Object.keys(part.regionPeople[region]).forEach((name) => {
        out[region][name] = (out[region][name] || 0) + part.regionPeople[region][name];
      });
    });
  });
  return rosterRegions(out);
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
  const accept = col(map, spec.accept);
  const manager = col(map, spec.manager);
  const status = spec.status ? col(map, spec.status) : null;
  const extra = spec.extra ? col(map, spec.extra) : null;
  const region = col(map, "Регион");
  const people = {};
  const extraCount = {};
  const extraPeople = {};
  const months = {};
  const monthPeople = {};
  const regionPeople = {};
  let total = 0;
  rows.slice(1).forEach((row) => {
    if (status !== null && cell(row, status).trim() !== spec.statusValue) return;
    if (yearOf(cell(row, accept)) !== 2026) return;
    total += 1;
    const name = normName(cell(row, manager));
    people[name] = (people[name] || 0) + 1;
    addRegion(regionPeople, regionKey(cell(row, region)), name);
    const month = monthOf(cell(row, accept));
    if (month) {
      months[month] = (months[month] || 0) + 1;
      if (!monthPeople[month]) monthPeople[month] = {};
      monthPeople[month][name] = (monthPeople[month][name] || 0) + 1;
    }
    if (extra !== null) {
      const key = cell(row, extra).trim();
      extraCount[key] = (extraCount[key] || 0) + 1;
      if (key === "ГМ") extraPeople[name] = (extraPeople[name] || 0) + 1;
    }
  });
  return { total, people, extraCount, extraPeople, months, monthPeople, regionPeople };
}

function mergeMonths(parts) {
  const out = {};
  parts.forEach((part) => {
    Object.keys(part.months || {}).forEach((month) => {
      out[month] = (out[month] || 0) + part.months[month];
    });
  });
  return out;
}

function mergeMonthPeople(parts, month) {
  const people = {};
  parts.forEach((part) => {
    const source = (part.monthPeople && part.monthPeople[month]) || {};
    Object.keys(source).forEach((name) => {
      people[name] = (people[name] || 0) + source[name];
    });
  });
  return rosterOnly(people);
}

function rosterOnly(people) {
  const out = {};
  ROSTER_LIST.forEach((name) => {
    if (people[name]) out[name] = people[name];
  });
  return out;
}

function rosterCalls(calls) {
  const people = {};
  let successful = 0;
  let incoming = 0;
  let outgoing = 0;
  let tasksDone = 0;
  ROSTER_LIST.forEach((name) => {
    const item = calls && calls.people && calls.people[name];
    if (!item) return;
    people[name] = item;
    successful += item.calls || 0;
    incoming += item.incoming || 0;
    outgoing += item.outgoing || 0;
    tasksDone += item.tasks || 0;
  });
  return { successful, incoming, outgoing, tasksDone, people };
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
  let year = null;
  rows.forEach((row) => {
    const match = String(row[0] || "").trim().match(/^(202\d)/);
    if (match) year = Number(match[1]);
  });
  return {
    year,
    plan: num(plan[totalIndex]),
    fact: num(fact[totalIndex]),
    accepted: num(accepted[totalIndex]),
    peakWeek,
    peakFact,
    week52: num(fact[weekIndex(52)]),
    week53: num(fact[weekIndex(53)]),
    facts: weeks.map(({ index }) => num(fact[index]))
  };
}

function readService(rows) {
  const map = headerMap(rows[0]);
  const createdCol = col(map, "Дата создания задачи");
  const closeCol = col(map, "Дата закрытия задачи");
  const bmcCol = col(map, "Дата закрытия в BMC");
  const acceptCol = col(map, "Приемка");
  const managerCol = col(map, "Менеджер");
  const regionCol = col(map, "Регион");
  const people = {};
  const monthPeople = {};
  const regionPeople = {};
  let created = 0;
  let resolved = 0;
  rows.slice(1).forEach((row) => {
    if (yearOf(cell(row, createdCol)) === 2026) created += 1;
    const closeValue = yearOf(cell(row, closeCol)) ? cell(row, closeCol) : cell(row, bmcCol);
    const closeYear = yearOf(closeValue);
    if (cell(row, acceptCol).trim() === "Решен" && closeYear === 2026) {
      resolved += 1;
      const name = normName(cell(row, managerCol));
      people[name] = (people[name] || 0) + 1;
      addRegion(regionPeople, regionKey(cell(row, regionCol)), name);
      const month = monthOf(closeValue);
      if (month) {
        if (!monthPeople[month]) monthPeople[month] = {};
        monthPeople[month][name] = (monthPeople[month][name] || 0) + 1;
      }
    }
  });
  return { created, resolved, people, monthPeople, regionPeople };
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
  const callMonths = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0, 10: 0, 11: 0, 12: 0 };
  rows.forEach((row) => {
    if (cell(row, 0).trim() !== "month") return;
    const period = cell(row, 1).trim();
    if (!period.endsWith("2026")) return;
    months.add(period);
    const name = canonCallName(cell(row, 2));
    if (!ROSTER.has(name)) return;
    const calls = num(cell(row, 3));
    const taskCount = num(cell(row, 12));
    const monthName = period.split(/\s+/)[0].toLowerCase();
    const month = MONTHS.indexOf(monthName);
    if (month > 0) callMonths[month] += calls;
    successful += calls;
    incoming += num(cell(row, 4));
    outgoing += num(cell(row, 5));
    tasksDone += taskCount;
    if (!people[name]) people[name] = { calls: 0, incoming: 0, outgoing: 0, tasks: 0 };
    people[name].calls += calls;
    people[name].incoming += num(cell(row, 4));
    people[name].outgoing += num(cell(row, 5));
    people[name].tasks += taskCount;
  });
  if (months.size < 12) throw new Error("В справочнике звонков нет всех месяцев 2026");
  return { successful, incoming, outgoing, tasksDone, people, months: callMonths };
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
    accept: "Дата приемки ФО", manager: "Менеджер"
  });
  const apteka = countProject(sheets.apteka, {
    status: "Статус ТТ", statusValue: "Сдан",
    accept: "Дата приемки ФО", manager: "Менеджер"
  });
  const lenta = countProject(sheets.lenta, {
    accept: "Дата приемки ФО", manager: "Менеджер", extra: "ГМ/СМ"
  });
  const metro = countProject(sheets.metro, {
    status: "Статус ТТ", statusValue: "Принят",
    accept: "Дата приемки ФО", manager: "Менеджер"
  });
  const fasol = countProject(sheets.fasol, {
    status: "Статус ТТ", statusValue: "Принят",
    accept: "Дата приемки ФО", manager: "Менеджер"
  });
  const ramen = countProject(sheets.ramen, {
    status: "Принятие объекта", statusValue: "Принят",
    accept: "Дата приемки ФО", manager: "Менеджер"
  });
  const facade = countProject(sheets.facade, {
    status: "Принятие объекта", statusValue: "Принят",
    accept: "Дата приемки ФО", manager: "Менеджер"
  });
  const shelf = countProject(sheets.shelf, {
    status: "Принятие объекта", statusValue: "Принят",
    accept: "Дата приемки ФО", manager: "Менеджер"
  });
  const extra = countProject(sheets.extra, {
    status: "Принятие объекта", statusValue: "Принят",
    accept: "Дата приемки ФО", manager: "Менеджер"
  });
  const service = readService(sheets.service);
  const callRows = await loadSheet("СПРАВОЧНИК", CALLS_SHEET_ID);
  if (callRows.length < 3) throw new Error("Пустой справочник звонков");
  const calls = readCalls(callRows);
  let weeklySaved = false;
  let weekly;
  try {
    weekly = readWeekly(sheets.weekly);
    if (weekly.year !== 2026 || !Array.isArray(weekly.facts) || weekly.facts.length < 52) {
      throw new Error("Недельный свод не на 2026 годе");
    }
  } catch (error) {
    weekly = snapshot.weekly;
    weeklySaved = true;
  }
  return {
    weekly,
    weeklySaved,
    magnet: { total: magnet.total, people: rosterOnly(magnet.people) },
    apteka: { total: apteka.total, people: rosterOnly(apteka.people) },
    lenta: {
      total: lenta.total,
      gm: lenta.extraCount["ГМ"] || 0,
      sm: lenta.extraCount["СМ"] || 0,
      people: rosterOnly(lenta.people)
    },
    lentaGmPeople: rosterOnly(lenta.extraPeople),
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
    calls: { successful: calls.successful, incoming: calls.incoming, outgoing: calls.outgoing, tasksDone: calls.tasksDone, people: calls.people },
    callMonths: calls.months,
    pointMonths: mergeMonths([magnet, apteka, lenta, metro, fasol, ramen, facade, shelf, extra])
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
    const duration = 1800;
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
    `<div class="num" style="animation-delay:${0.08 * i}s"><b data-count="${value}">${fmt(value)}</b><span>${label}</span></div>`
  ).join("");
  const topValue = slide.rankPeople && slide.people && slide.people.length ? slide.people[0][2] : null;
  const people = (slide.people || []).map(([name, detail, value], i) => {
    const leader = slide.rankPeople && name !== "Другие менеджеры" && value === topValue;
    return `<div class="person${leader ? " is-leader" : ""}" style="animation-delay:${0.06 * i}s">${leader ? `<svg class="crown" viewBox="0 0 24 18" aria-hidden="true"><path d="M2 15.2 3.4 6.2 8.2 10.4 12 3.2 15.8 10.4 20.6 6.2 22 15.2Z"/><rect x="2" y="14.4" width="20" height="2.4" rx="1"/></svg>` : ""}<b>${name}</b><span>${detail}</span></div>`;
  }).join("");
  const hero = slide.hero == null ? "" : `<p class="hero-number" data-count="${slide.hero}">${fmt(slide.hero)}</p>`;

  const peopleCount = (slide.people || []).length;
  const fewPeople = peopleCount > 0 && peopleCount <= 12;
  const feature = !!(slide.feature || slide.monthFeature);
  const roomy = !!(!feature && !slide.story && (slide.roomy || (!slide.award && !slide.chart && !slide.opening && fewPeople)));
  const featureTitle = slide.featureTitle || slide.lead || "";
  const featureLabel = slide.featureLabel || (slide.nums && slide.nums[0] ? slide.nums[0][1] : "закрытых точек");
  const awardPeople = slide.award && slide.people ? slide.people.map(([name, detail]) => `<div class="award-person"><b>${name}</b><span>${detail}</span></div>`).join("") : "";
  const plaqueLights = `<div class="plaque-lights" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>`;
  const longPeople = (slide.people || []).some(([, detail]) => String(detail || "").length > 28);
  const peopleClass = !slide.award && peopleCount ? ` has-people${longPeople ? " people-wide" : peopleCount <= 6 ? " people-few" : peopleCount <= 12 ? " people-mid" : " people-many"}` : "";
  const yearSlide = !!(slide.roomy && slide.nums && slide.nums.length && !peopleCount && !slide.award && !feature && !slide.story);
  document.body.classList.toggle("is-opening", !!slide.opening);
  stage.innerHTML = `
    <article class="card enter-${motion}${slide.award ? " is-award" : ""}${feature ? " is-feature" : ""}${slide.story ? " is-story" : ""}${roomy ? " is-roomy" : ""}${yearSlide ? " is-year" : ""}${peopleClass}${slide.nums && slide.nums.length ? " has-nums" : ""}${slide.chart ? " is-chart" : ""}${slide.opening ? " is-opening" : ""}" data-card="${slide.title}">
      ${slide.opening ? `<div class="opening-lights" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>` : ""}
      <p class="kicker">${slide.kicker}</p>
      ${yearSlide ? "" : `<h1>${slide.title}</h1>`}
      ${feature ? `<div class="month-board"><div class="month-figure">${plaqueLights}${hero}<span>${featureLabel}</span></div><div class="month-side">${plaqueLights}<b>${featureTitle}</b><span>${featureLabel}</span>${slide.featureNote ? `<p class="note">${slide.featureNote}</p>` : ""}</div></div>` : ""}
      ${slide.award && !feature ? `<div class="award-board"><div class="award-figure">${plaqueLights}${hero}</div><div class="award-winner">${plaqueLights}${awardPeople}${slide.note ? `<p class="note">${slide.note}</p>` : ""}</div></div>` : ""}
      ${slide.story ? `<div class="story-board">${plaqueLights}${slide.lead ? `<p class="lead">${slide.lead}</p>` : ""}${slide.note ? `<p class="note">${slide.note}</p>` : ""}</div>` : ""}
      ${yearSlide ? `<div class="year-copy"><h1>${slide.title}</h1>${hero}${slide.lead ? `<p class="lead">${slide.lead}</p>` : ""}</div><div class="nums">${nums}</div>` : ""}
      ${!slide.award && !feature && !slide.story && !yearSlide ? `${hero}${slide.lead ? `<p class="lead">${slide.lead}</p>` : ""}${nums ? `<div class="nums">${nums}</div>` : ""}${slide.chart || ""}${people ? `<div class="people">${people}</div>` : ""}${slide.note ? `<p class="note">${slide.note}</p>` : ""}` : ""}
      ${slide.opening ? `<div class="opening-lights opening-lights-low" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>` : ""}
    </article>
  `;
  counter.textContent = `${index + 1} / ${slides.length}`;
  prev.disabled = index === 0;
  next.disabled = index === slides.length - 1;
  renderGarland();
  animateCounts(stage);
  if (slide.award || slide.opening) burstSparks();
}

function companyNameZones() {
  return [".brand", ".welcome-brand", ".card.is-opening .kicker"]
    .map((selector) => document.querySelector(selector))
    .filter(Boolean)
    .map((node) => {
      const box = node.getBoundingClientRect();
      return { left: box.left - 8, right: box.right + 28, top: box.top - 8, bottom: box.bottom + 8 };
    });
}

function overCompanyName(x, y, zones, radius) {
  return zones.some((zone) => x + radius >= zone.left && x - radius <= zone.right && y + radius >= zone.top && y - radius <= zone.bottom);
}

function burstSparks() {
  const canvas = document.getElementById("spark");
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const bits = Array.from({ length: 28 }, () => ({
    x: canvas.width * (0.35 + Math.random() * 0.3),
    y: canvas.height * 0.28,
    vx: (Math.random() - 0.5) * 2.2,
    vy: -0.8 - Math.random() * 1.4,
    life: 1,
    color: ["#f0c36a", "#ff7a70", "#3dbe86", "#8fd4ff"][Math.floor(Math.random() * 4)]
  }));
  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const zones = companyNameZones();
    let alive = false;
    bits.forEach((bit) => {
      bit.x += bit.vx;
      bit.y += bit.vy;
      bit.vy += 0.035;
      bit.life -= 0.011;
      if (bit.life <= 0) return;
      alive = true;
      if (overCompanyName(bit.x, bit.y, zones, 2.4)) return;
      ctx.globalAlpha = Math.max(0, bit.life);
      ctx.fillStyle = bit.color;
      ctx.beginPath();
      ctx.arc(bit.x, bit.y, 2.4, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    if (alive) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
  tick();
}

function go(nextIndex) {
  if (!started) return;
  const bounded = Math.max(0, Math.min(slides.length - 1, nextIndex));
  motion = bounded < index ? "prev" : "next";
  index = bounded;
  render();
}

function applySlice(data) {
  slides = buildSlides(data);
  if (started) render();
}

function enterFullscreen() {
  const root = document.documentElement;
  const request = root.requestFullscreen || root.webkitRequestFullscreen || root.msRequestFullscreen;
  if (!request) return;
  try {
    const result = request.call(root);
    if (result && typeof result.catch === "function") result.catch(() => {});
  } catch (error) {}
}

function beginShow() {
  if (started) return;
  started = true;
  enterFullscreen();
  welcome.hidden = true;
  show.hidden = false;
  document.body.classList.add("is-show");
  index = 0;
  motion = "next";
  render();
  stage.focus();
}

function readStoredSlice() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.weekly || !parsed.magnet || !parsed.service || !parsed.calls) return null;
    if (parsed.weekly.year !== 2026 || !Array.isArray(parsed.weekly.facts)) {
      parsed.weekly = snapshot.weekly;
      parsed.weeklySaved = true;
    }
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
    s: 0.28 + Math.random() * 0.42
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
    const zones = companyNameZones();
    flakes.forEach((flake) => {
      flake.y += flake.s / canvas.height * 1.15;
      flake.x += Math.sin(flake.y * 5) * 0.00028;
      if (flake.y > 1) flake.y = -0.02;
      const x = flake.x * canvas.width;
      const y = flake.y * canvas.height;
      if (overCompanyName(x, y, zones, flake.r)) return;
      ctx.beginPath();
      ctx.arc(x, y, flake.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  };
  draw();
}

prev.addEventListener("click", () => go(index - 1));
next.addEventListener("click", () => go(index + 1));
startButton.addEventListener("click", beginShow);

document.addEventListener("keydown", (event) => {
  if (!started) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      beginShow();
    }
    return;
  }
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
applySlice(stored || snapshot);

loadLiveSlice().then((live) => {
  localStorage.setItem(STORE_KEY, JSON.stringify(live));
  applySlice(live);
}).catch(() => {
  const fallback = readStoredSlice() || snapshot;
  applySlice(fallback);
});
