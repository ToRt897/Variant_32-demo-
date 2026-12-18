# 📖 ШПАРГАЛКА: как менять проект, не зная JavaScript

Открывай нужный файл, ищи по `Ctrl+F` слово из рецепта.

## Как устроен проект (за 30 секунд)
- **HTML** (`*.html`) — каркас: какие блоки есть на странице.
- **CSS** (`style.css`) — как блоки выглядят.
- **JS** (`js/*.js`) — что происходит: рисует карточки, ищет, запоминает.
- Всё «сменное» вынесено в **`js/config.js`**. 90% правок — только там.
- Блоки в HTML, к которым привязан JS, найдены по **id** (`id="search"` → селектор `"#search"`)
  или **class** (`class="card"` → селектор `".card"`).

## Рецепты

### 🖼 Сменить картинку карточки
1. Положи файл в `images/` (например, `images/cat.png`).
2. `js/config.js` → в нужной карточке: `image: "images/cat.png",`
3. Картинка на главной: в `index.html` найди `<img class="hero-image" src="images/illustration-4.svg"` и поменяй `src`.

### ➕ Добавить карточку
`js/config.js` → в `CATALOG` скопируй целый блок `{ ... }`, поставь запятую после предыдущего, поменяй тексты.

### ➖ Удалить / переставить карточку
Удали блок `{ ... }` (следи за запятыми) или поменяй блоки местами.

### 🔘 Создать кнопку
`js/config.js` → в `BUTTONS` добавь блок:
```js
,{ id: "btn-new", text: "Моя кнопка", place: "#toolbar", position: "end", action: "myAction", page: "catalog" }
```
Затем в `js/actions.js` добавь действие:
```js
myAction: function () {
  alert("Привет!");
},
```

### ↔️ Переместить кнопку
`js/config.js` → у кнопки поменяй `place` и `position`:
| place | куда попадёт |
|---|---|
| `"#toolbar"` | панель поиска (каталог) |
| `"header nav"` | меню в шапке |
| `"footer"` | подвал |
| `"main"` | основной блок |
| `"#catalog"` | список карточек |

`position`: `"start"` — в начало, `"end"` — в конец, `"before"` — перед блоком, `"after"` — после блока.

### 🗑 Убрать кнопку
Закомментируй блок: поставь `//` в начале каждой его строки (или `Ctrl+/` на выделенном).

### 🎨 Поменять цвета
`style.css`, вверху файла список главных цветов. `Ctrl+H` → заменить `#96384C` на свой цвет везде.

### ✏️ Поменять текст сообщений и счётчика
`js/config.js` → `SETTINGS` (`counterText`, `emptyText` и др.).

### 🔍 Поиск по другим полям
`js/engine.js` → `filterByText` → строка `const haystack = ...`: там перечислено, по чему ищем.
Добавил в CATALOG новое поле `author`? Допиши `+ " " + item.author`.

### 🧩 Новое поле у карточки (например, цена)
1. `config.js`: в каждый блок CATALOG добавь `price: "500 ₽",`
2. `engine.js` → `makeCard`: по образцу `specs` создай `const price = document.createElement("p"); price.textContent = item.price;` и добавь `price` в `card.append(...)`.

### 🐞 Отладка
- `F12` → **Console** — красные ошибки с файлом и строкой (`catalog-page.js:3:21`).
- `catalog.html?debug` — панель «state / поле / localStorage».
- `F12` → **Application → Local Storage** — смотреть и править сохранённое.
- `log("значение:", state.query);` — вывести что угодно в консоль.

## Частые ошибки
| Сообщение | Причина | Лечение |
|---|---|---|
| `Cannot set properties of null` | селектор ничего не нашёл (опечатка в id) | сверить `id` в HTML и `"#id"` в JS |
| `Unexpected token` / `SyntaxError` | пропущена запятая, скобка или кавычка | смотреть строку из ошибки и строку выше |
| `X is not defined` | опечатка в имени или файл не подключён | проверить `<script>` в HTML и порядок |
| Экран отстаёт на шаг | `render()` вызван до `state.query = …` | порядок: state → save → render |
| Кнопка не появилась | неверный `place` или `action` | смотри предупреждение жёлтым в консоли |
| Данные не сохраняются | `file://` / приватный режим | запустить через Live Server или GitHub Pages |

## Словарь: JS для тех, кто знает другие языки
| Что нужно | JS |
|---|---|
| переменная / константа | `let x = 1;` / `const x = 1;` |
| список / словарь | `[1, 2, 3]` / `{ ключ: значение }` |
| условие | `if (a > 1) { ... } else { ... }` |
| цикл по списку | `for (const item of list) { ... }` |
| функция | `function имя(a, b) { return a + b; }` |
| строгое равенство | `===`  (не `==`) |
| «и» / «или» / «не» | `&&` / `\|\|` / `!` |
| склейка текста | `"a" + b` или `` `a ${b}` `` |
| вывод в консоль | `console.log(x)` |
| длина | `list.length`, `text.length` |
| в нижний регистр / обрезать | `text.toLowerCase()` / `text.trim()` |
| содержит ли | `text.includes("ab")` |
| отфильтровать список | `list.filter(function (x) { return x.price < 100; })` |
| перебрать и преобразовать | `list.map(function (x) { return x.title; })` |
| сортировка | `list.sort(function (a, b) { return a.n - b.n; })` |
| число из текста | `Number("12")` |

## Команды работы со страницей (DOM)
| Задача | Команда |
|---|---|
| найти элемент | `document.querySelector("#id")` или `getEl("#id")` |
| найти все | `document.querySelectorAll(".card")` |
| поменять текст | `el.textContent = "текст"` |
| поменять картинку | `img.src = "images/x.png"` |
| поменять стиль | `el.style.color = "red"` |
| класс вкл/выкл | `el.classList.toggle("имя")` / `.add` / `.remove` |
| спрятать / показать | `el.hidden = true` / `false` |
| создать элемент | `document.createElement("div")` |
| вставить | `parent.append(el)` / `parent.prepend(el)` |
| удалить | `el.remove()` |
| реакция на клик | `el.addEventListener("click", function () { ... })` |
| реакция на ввод | `input.addEventListener("input", function () { ... })` |
| значение поля | `input.value`; галочка — `input.checked` |

## localStorage + JSON (задание 26)
```js
localStorage.setItem("ключ", "строка");        // записать
localStorage.getItem("ключ");                  // прочитать (нет записи → null)
localStorage.removeItem("ключ");               // удалить одну запись
JSON.stringify({ query: "мини" });             // объект → '{"query":"мини"}'
JSON.parse('{"query":"мини"}');                // строка → объект (не-JSON → ошибка!)
```
Упаковать ≠ сохранить: `stringify` строку лишь создаёт, записывает `setItem`.

## Схема «интерфейс ↔ логика» (задание 27)
`действие → state → saveSearch → render → (поле + карточки + счётчик)`
Сначала меняем **state**, потом `render()`. `render` — единственное место, которое рисует экран.
Отладка по порядку: **воспроизвести → найти причину → изменить → проверить**.

## Что менять на экзамене — быстрая карта
| Задание | Файл |
|---|---|
| данные, тексты, картинки, кнопки | `js/config.js` |
| что делает кнопка | `js/actions.js` |
| как рисуется карточка | `js/engine.js` → `makeCard` |
| как работает поиск | `js/engine.js` → `filterByText` |
| что запоминать | `js/catalog-page.js` → `state`, `saveSearch`, `loadSearch` |
| внешний вид | `style.css` |
| структура страницы | `*.html` |
