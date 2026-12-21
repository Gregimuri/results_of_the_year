const slides = [
  {
    stop: "Посадка",
    kicker: "Остановка 1",
    title: "Маршрутный лист 2026",
    lead: "Проектный отдел закрыл год выездами и точками. Дальше — остановки по сетям и работам. На каждой остановке видны люди, которые вели эти точки.",
    note: "Считаем календарный 2026."
  },
  {
    stop: "Весь рейс",
    kicker: "Остановка 2 · недельный свод",
    title: "10 814 выходов",
    lead: "За 2026 год в недельном своде запланировали 11 173 выхода и сделали 10 814. Принято 9 808 фотоотчётов.",
    nums: [
      ["11 173", "план выходов"],
      ["10 814", "фактические выходы"],
      ["9 808", "фотоотчёты приняты"]
    ],
    note: "Это свод недель 2026 года. Монтаж Магнита ДП/ПЧ в этот свод не входит и показан на своей остановке. Недели 52 и 53 в выгрузке ещё почти пустые."
  },
  {
    stop: "Пик",
    kicker: "Остановка 3",
    title: "51-я неделя",
    lead: "Самый плотный участок года — 51-я неделя: 519 фактических выходов.",
    nums: [["519", "выходов за неделю"]],
    note: "Цифра из недельного свода 2026."
  },
  {
    stop: "Магнит",
    kicker: "Остановка 4",
    title: "548 точек",
    lead: "В 2026 году на Магните сданы точки, у которых и старт монтажа, и приёмка пришлись на этот год.",
    people: [
      ["Ивашнева Анастасия", "100 точек"],
      ["Казак Светлана", "72 точки"],
      ["Муха Екатерина", "70 точек"]
    ],
    note: "Старты 2025 года в этот итог не входят."
  },
  {
    stop: "Аптеки",
    kicker: "Остановка 5",
    title: "557 аптек",
    lead: "Сданы аптеки Магнита со стартом и приёмкой в 2026 году.",
    people: [
      ["Майшева София", "76 аптек"],
      ["Ивашнева Анастасия", "70 аптек"],
      ["Казак Светлана", "62 аптеки"]
    ]
  },
  {
    stop: "Лента",
    kicker: "Остановка 6",
    title: "177 точек",
    lead: "У точек Ленты старт и дата приёмки стоят в 2026 году. Среди них 115 гипермаркетов и 62 супермаркета.",
    nums: [
      ["115", "ГМ"],
      ["62", "СМ"]
    ],
    people: [
      ["Казак Светлана", "27 точек"],
      ["Оруджев Никита", "25 точек"],
      ["Майшева София", "24 точки"]
    ]
  },
  {
    stop: "Метро и Рамен",
    kicker: "Остановка 7",
    title: "89 и 19",
    lead: "На Метро приняты 89 точек со стартом и приёмкой в 2026 году. На Магнит-Рамен приняты 19 точек с датой приёмки в 2026 году.",
    nums: [
      ["89", "Метро"],
      ["19", "Рамен"]
    ],
    people: [
      ["Ивашнева Анастасия", "Метро, 23 точки"],
      ["Казак Светлана", "Рамен, 7 точек"],
      ["Муха Екатерина", "Рамен, 4 точки"]
    ],
    note: "Точку без даты старта и точку без даты приёмки в итог года не ставили."
  },
  {
    stop: "Фасоль",
    kicker: "Остановка 8",
    title: "389 точек",
    lead: "Приняты точки Фасоли, у которых старт и приёмка относятся к 2026 году.",
    people: [
      ["Муха Екатерина", "78 точек"],
      ["Казак Светлана", "63 точки"],
      ["Носонович Михаил", "47 точек"]
    ]
  },
  {
    stop: "Фасады",
    kicker: "Остановка 9",
    title: "858 точек",
    lead: "Приняты фасадные точки Магнита с датой монтажа и датой приёмки в 2026 году.",
    people: [
      ["Ивашнева Анастасия", "131 точка"],
      ["Большанина Людмила", "103 точки"],
      ["Оруджев Никита", "103 точки"]
    ],
    note: "Две принятые точки без даты приёмки в итог года не вошли."
  },
  {
    stop: "Зал и касса",
    kicker: "Остановка 10",
    title: "426 и 655",
    lead: "Приняты шелфбаннеры и точки ДО ДП ПЧ, закрытые в 2026 году.",
    nums: [
      ["426", "шелфбаннеры"],
      ["655", "ДО ДП ПЧ"]
    ],
    people: [
      ["Большанина Людмила", "шелфбаннеры, 96 точек"],
      ["Казак Светлана", "шелфбаннеры, 65 точек"],
      ["Пузикова Ева", "ДО, 118 точек"]
    ]
  },
  {
    stop: "Сервис",
    kicker: "Остановка 11 · сверка с Магнитом",
    title: "5 661 решено",
    lead: "В сверке с Магнитом в 2026 году созданы 6 890 заявок. С датой закрытия в 2026 решена 5 661 заявка.",
    nums: [
      ["6 890", "созданы в 2026"],
      ["5 661", "решены в 2026"]
    ],
    people: [
      ["Майшева София", "983 заявки"],
      ["Гончарова Диана", "971 заявка"],
      ["Заворотных Мария", "501 заявка"],
      ["Федорцова Карина", "300 заявок"],
      ["Грачев Евгений", "106 заявок"],
      ["Рубцов Егор", "86 заявок"]
    ],
    note: "На маршруте только сверка с Магнитом. Строки без даты создания или закрытия в итог года не вошли."
  },
  {
    stop: "Свои линии",
    kicker: "Остановка 12",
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
      ["Коноверова Алиса", "ДО, 49 точек"],
      ["Плюснина Дарья", "сервис, 61 заявка"],
      ["Симаков Вячеслав", "сервис, 75 заявок"]
    ]
  },
  {
    stop: "Конечная",
    kicker: "Остановка 13",
    title: "Смена закрыта",
    lead: "Спасибо проектному отделу. Год сложился из точек, выездов и людей, которые доводили свою линию до приёмки.",
    note: "Маршрутный лист 2026."
  }
];

const stage = document.getElementById("stage");
const route = document.getElementById("route");
const counter = document.getElementById("counter");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

let index = 0;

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
  prev.disabled = index === 0;
  next.disabled = index === slides.length - 1;
  renderRoute();
}

function go(nextIndex) {
  index = Math.max(0, Math.min(slides.length - 1, nextIndex));
  render();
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

render();
stage.focus();
