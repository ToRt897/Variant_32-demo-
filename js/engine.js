/* =====================================================================
   engine.js — «ДВИЖОК-КОНСТРУКТОР». Набор готовых кирпичиков.
   =====================================================================
   Обычно этот файл ТРОГАТЬ НЕ НАДО: меняй config.js (данные, кнопки)
   и actions.js (что делают кнопки). Но если захочешь — всё прокомментировано.

   СОДЕРЖАНИЕ (каждый «кирпичик» — это функция):

   БЛОК A. Поиск элементов и сообщения
     getEl(selector)            — найти элемент или понятно сообщить об ошибке
     showStatus(text)           — показать сообщение пользователю (#status)
     clearStatus()              — убрать сообщение
     log(...)                   — вывести строку в консоль (F12)

   БЛОК B. Кнопки и перемещение элементов
     createButton(def)          — создать ОДНУ кнопку по описанию из BUTTONS
     buildButtons(list, actions, page) — создать ВСЕ кнопки из списка
     insertAt(el, target, pos)  — вставить элемент в нужное место
     moveElement(sel, target, pos) — ПЕРЕМЕСТИТЬ уже существующий элемент
     setText(selector, text)    — поменять текст элемента
     setImage(selector, src, alt) — поменять картинку

   БЛОК C. Каталог (карточки)
     makeCard(item)             — собрать HTML одной карточки из данных
     renderCatalog(items)       — нарисовать список карточек + счётчик
     filterByText(list, query)  — отобрать карточки по тексту запроса

   БЛОК D. Хранилище (localStorage + JSON)
     saveJSON(key, object)      — упаковать в JSON и записать
     loadJSON(key)              — прочитать и распаковать (с защитой)

   БЛОК E. Форма
     bindFormAutosave(form, key) — запоминать введённое в форме

   БЛОК F. Диагностика
     showDebugPanel(state)      — панель «что сейчас в состоянии и в памяти»
     (+ автоматический показ ошибок скрипта на странице)
   ===================================================================== */


/* =====================================================================
   БЛОК A. Поиск элементов и сообщения
   ===================================================================== */

// log — печатает в консоль браузера (открыть: F12 → вкладка Console).
// Пригодится, чтобы «подсмотреть» значения: log("query =", state.query);
function log(...parts) {
  console.log("[движок]", ...parts);
}

// getEl — находит ОДИН элемент на странице по CSS-селектору.
//   "#search"   — элемент с id="search"      (решётка = id)
//   ".card"     — первый элемент с class="card" (точка = class)
//   "header nav"— <nav> внутри <header>
// Если элемента нет — это ошибка из задания 27.6 (опечатка в id: "#serch").
// Обычный querySelector тогда молча вернул бы null и всё сломалось бы
// позже, в непонятном месте. Здесь мы сразу говорим, в чём дело.
function getEl(selector) {
  const element = document.querySelector(selector);
  if (element === null) {
    throw new Error(
      "Не найден элемент «" + selector + "». " +
      "Проверь: id/class в HTML совпадает с селектором в JS? (решётка # = id, точка . = class)"
    );
  }
  return element;
}

// showStatus — показывает сообщение в блоке <p id="status">.
// Если такого блока на странице нет — просто пишет в консоль.
function showStatus(text) {
  const box = document.querySelector("#status");
  if (box === null) { log("статус:", text); return; }
  box.textContent = text;   // textContent — безопасно: текст, а не HTML
  box.hidden = false;       // hidden = false → блок виден
}

// clearStatus — прячет сообщение.
function clearStatus() {
  const box = document.querySelector("#status");
  if (box !== null) { box.textContent = ""; box.hidden = true; }
}

// Если в любом скрипте случится ошибка выполнения, покажем её на странице,
// чтобы не открывать консоль. Формат повторяет консоль: файл:строка:столбец.
window.addEventListener("error", function (event) {
  const where = (event.filename || "").split("/").pop() + ":" + event.lineno + ":" + event.colno;
  showStatus("Ошибка скрипта: " + event.message + " (" + where + ")");
});


/* =====================================================================
   БЛОК B. Кнопки и перемещение элементов
   ===================================================================== */

// insertAt — вставляет элемент `el` рядом с элементом `target`.
//   position:
//     "end"    — внутрь target, в КОНЕЦ      (по умолчанию)
//     "start"  — внутрь target, в НАЧАЛО
//     "before" — СНАРУЖИ, перед target
//     "after"  — СНАРУЖИ, после target
function insertAt(el, target, position) {
  if (position === "start")       { target.prepend(el); }
  else if (position === "before") { target.before(el); }
  else if (position === "after")  { target.after(el); }
  else                            { target.append(el); }   // "end" и всё остальное
}

// createButton — создаёт кнопку по описанию (объект из списка BUTTONS в config.js).
// Возвращает созданную кнопку или null, если вставить некуда.
function createButton(def, actions) {
  const place = document.querySelector(def.place);
  if (place === null) {
    console.warn("Кнопка «" + def.id + "»: не найден контейнер «" + def.place + "». Проверь поле place в config.js.");
    return null;
  }
  const action = actions[def.action];
  if (typeof action !== "function") {
    console.warn("Кнопка «" + def.id + "»: в actions.js нет действия «" + def.action + "». Проверь поле action.");
    return null;
  }

  const button = document.createElement("button");  // создали <button>
  button.type = "button";          // «просто кнопка» (не отправляет форму)
  button.id = def.id;              // id из описания
  button.className = "engine-button";  // класс для оформления в style.css
  button.textContent = def.text;   // надпись
  button.addEventListener("click", action);  // «по клику выполнить действие»

  insertAt(button, place, def.position);
  return button;
}

// buildButtons — проходит по списку BUTTONS и создаёт каждую кнопку.
//   pageName — "catalog" / "form" (берётся из <body data-page="...">).
//   Кнопки с page:"all" показываются везде.
function buildButtons(list, actions, pageName) {
  for (const def of list) {            // «для каждого описания из списка»
    if (def.page !== "all" && def.page !== pageName) { continue; }  // не наша страница — пропускаем
    createButton(def, actions);
  }
}

// moveElement — ПЕРЕМЕЩАЕТ уже существующий элемент (кнопку, картинку, блок).
// Пример:  moveElement("#btn-clear", "header nav", "end");
// В DOM один и тот же элемент не может быть в двух местах: вставка = перенос.
function moveElement(selector, targetSelector, position) {
  insertAt(getEl(selector), getEl(targetSelector), position);
}

// setText — меняет текст внутри элемента.  setText("h1", "Новый заголовок");
function setText(selector, text) {
  getEl(selector).textContent = text;
}

// setImage — меняет картинку (файл должен лежать в папке images/).
// Пример:  setImage(".hero-image", "images/my-photo.png", "Моё фото");
function setImage(selector, src, alt) {
  const img = getEl(selector);
  img.src = src;
  if (alt !== undefined) { img.alt = alt; }
}


/* =====================================================================
   БЛОК C. Каталог (карточки)
   ===================================================================== */

// makeCard — собирает карточку-<article> из данных (одного блока CATALOG).
// Получается ровно такая же разметка, как была в catalog.html вручную:
//   <article class="card"><h2/><img/><p class="specs"/><p class="description"/></article>
function makeCard(item) {
  const card = document.createElement("article");
  card.className = "card";

  const title = document.createElement("h2");
  title.textContent = item.title;

  const image = document.createElement("img");
  image.src = item.image;
  image.alt = item.imageAlt || item.title;

  const specs = document.createElement("p");
  specs.className = "specs";
  specs.textContent = item.specs;

  const description = document.createElement("p");
  description.className = "description";
  description.textContent = item.description;

  card.append(title, image, specs, description);  // собрали всё внутри article
  return card;
}

// filterByText — берёт список карточек и возвращает ТОЛЬКО подходящие.
//   • регистр не важен («Мини» = «мини»)
//   • пробелы по краям запроса убираются
//   • пустой запрос → подходят ВСЕ
//   • ищем в заголовке, плашке specs и описании
// Исходный список НЕ меняется (filter создаёт новый).
function filterByText(list, query) {
  const needle = query.trim().toLowerCase();
  if (needle === "") { return list; }
  return list.filter(function (item) {
    const haystack = (item.title + " " + item.specs + " " + item.description).toLowerCase();
    return haystack.includes(needle);
  });
}

// renderCatalog — рисует переданные карточки и подпись-счётчик.
// Счётчик ВЫЧИСЛЯЕТСЯ (не хранится): «Показано: <видно> из <всего>».
function renderCatalog(items) {
  const container = getEl("#catalog");
  container.replaceChildren();               // 1. очистили старые карточки
  for (const item of items) {                // 2. добавили новые
    container.append(makeCard(item));
  }

  const counter = getEl("#counter");         // 3. обновили подпись
  counter.textContent = SETTINGS.counterText
    .replace("{shown}", items.length)
    .replace("{total}", CATALOG.length);

  const empty = document.querySelector("#empty-message");   // 4. «ничего не найдено»
  if (empty !== null) {
    empty.textContent = SETTINGS.emptyText;
    empty.hidden = items.length > 0;         // скрыт, если что-то нашлось
  }
}


/* =====================================================================
   БЛОК D. Хранилище (localStorage + JSON)
   =====================================================================
   localStorage хранит ТОЛЬКО строки: ключ → строка.
   JSON.stringify(объект) → строка      (упаковать)
   JSON.parse(строка)     → объект      (распаковать, может упасть с ошибкой!)
   localStorage.setItem(ключ, строка)   (записать)
   localStorage.getItem(ключ)           (прочитать; если нет — null)
   localStorage.removeItem(ключ)        (удалить)
   ===================================================================== */

// saveJSON — упаковывает объект и записывает. Возвращает true/false (получилось ли).
// try/catch — «попробуй; если ошибка — не падай, а выполни catch».
function saveJSON(key, object) {
  try {
    const text = JSON.stringify(object);   // объект → строка
    localStorage.setItem(key, text);       // строка → хранилище
    return true;
  } catch (error) {
    console.warn("Не удалось записать в localStorage:", error);
    return false;
  }
}

// loadJSON — читает и распаковывает. Всегда возвращает объект вида
//   { status: "...", value: ... }
// status:
//   "empty"       — записи нет (getItem вернул null) — это НОРМА при первом открытии
//   "ok"          — запись прочитана и разобрана, данные в value
//   "broken"      — в записи не JSON (например, «не json»)
//   "unavailable" — браузер не даёт обращаться к хранилищу
function loadJSON(key) {
  let raw;
  try {
    raw = localStorage.getItem(key);       // прочитали строку (или null)
  } catch (error) {
    return { status: "unavailable", value: null };
  }
  if (raw === null) { return { status: "empty", value: null }; }

  try {
    return { status: "ok", value: JSON.parse(raw) };   // строка → объект
  } catch (error) {
    return { status: "broken", value: null };          // JSON.parse упал
  }
}


/* =====================================================================
   БЛОК E. Форма — запоминание введённого
   =====================================================================
   bindFormAutosave("form.request-form", "form-draft-v1");
   • при каждом вводе записывает значения всех полей в localStorage (JSON);
   • при открытии страницы возвращает значения в поля;
   • после отправки формы черновик удаляется.
   Поля находятся по атрибуту name="..." в HTML.
   ===================================================================== */
function bindFormAutosave(formSelector, key) {
  const form = getEl(formSelector);

  // Собрать значения всех полей в один объект { имя: значение }.
  function collect() {
    const data = {};
    for (const field of form.elements) {
      if (!field.name) { continue; }                       // кнопки без name пропускаем
      data[field.name] = (field.type === "checkbox") ? field.checked : field.value;
    }
    return data;
  }

  // Вернуть значения в поля.
  const saved = loadJSON(key);
  if (saved.status === "ok" && saved.value !== null && typeof saved.value === "object") {
    for (const field of form.elements) {
      if (!field.name || !(field.name in saved.value)) { continue; }
      if (field.type === "checkbox") { field.checked = saved.value[field.name] === true; }
      else                           { field.value = String(saved.value[field.name]); }
    }
  }

  form.addEventListener("input",  function () { saveJSON(key, collect()); });
  form.addEventListener("change", function () { saveJSON(key, collect()); });
  form.addEventListener("submit", function () {
    try { localStorage.removeItem(key); } catch (error) { /* ничего */ }
  });
}


/* =====================================================================
   БЛОК F. Диагностика
   ===================================================================== */

// showDebugPanel — рисует под каталогом блок с текущим состоянием и
// «сырой» строкой из localStorage. Включение: SETTINGS.debugPanel = true
// или откройте страницу с ?debug:  catalog.html?debug
function showDebugPanel(state) {
  const enabled = SETTINGS.debugPanel || window.location.search.includes("debug");
  if (!enabled) { return; }

  let panel = document.querySelector("#debug-panel");
  if (panel === null) {
    panel = document.createElement("pre");
    panel.id = "debug-panel";
    getEl("main").append(panel);
  }

  let raw;
  try { raw = localStorage.getItem(SETTINGS.storageKey); } catch (error) { raw = "(недоступно)"; }

  panel.textContent =
    "state = " + JSON.stringify(state) + "\n" +
    "поле  = " + JSON.stringify(getEl("#search").value) + "\n" +
    "localStorage[" + SETTINGS.storageKey + "] = " + (raw === null ? "нет записи" : raw);
}
