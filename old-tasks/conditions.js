// Расчёт времени последовательных индивидуальных занятий учебного клуба.

// Название выбранной темы.
const itemName = "Код по шагам";

// Количество участников хранится как текст, как будто оно пришло из поля формы.
const quantityText = "3";

// Длительность одного индивидуального занятия, минут.
const unitValue = 90;

// Время общей подготовки перед всеми занятиями, минут (учитывается один раз).
const extraValue = 5;

// Признак учебных данных; в формуле не участвует.
const isTraining = true;

console.log("Расчёт моего приложения");
console.log("Название темы: " + itemName);
console.log("Количество участников (текст): " + quantityText);
console.log("Время одного занятия: " + unitValue + " минут");
console.log("Общая подготовка: " + extraValue + " минут");
console.log("Учебные данные: " + isTraining);
console.log("Тип quantityText: " + typeof quantityText);
console.log("Тип unitValue: " + typeof unitValue);

// Проверяет количество и возвращает сообщение с общим временем либо причину отказа.
function getResult(quantityText, unitAmount, extraAmount) {
  // Сначала проверяем пустой текст и строку из пробелов.
  if (quantityText.trim() === "") {
    return "Ошибка: укажите количество";
  }

  // Преобразуем текст количества в число.
  const quantity = Number(quantityText);

  // Отказываем, если получилось не конечное число.
  if (!Number.isFinite(quantity)) {
    return "Ошибка: введите число";
  }

  // Количество должно быть положительным.
  if (quantity <= 0) {
    return "Ошибка: нужно положительное целое количество";
  }

  // Количество должно быть целым.
  if (!Number.isInteger(quantity)) {
    return "Ошибка: нужно положительное целое количество";
  }

  // Общее время: длительность занятия * количество участников + общая подготовка один раз.
  const totalAmount = unitAmount * quantity + extraAmount;

  return "Итого: " + totalAmount;
}

// Основной расчёт для исходных данных варианта.
const resultMessage = getResult(quantityText, unitValue, extraValue);
console.log("Мой вариант: " + resultMessage + " минут");

// Одиннадцать обязательных испытаний.
console.log("Одна единица: " + getResult("1", unitValue, extraValue) + " минут");
console.log("Три единицы: " + getResult("3", unitValue, extraValue) + " минут");
console.log("Пустое поле: " + getResult("", unitValue, extraValue));
console.log("Только пробелы: " + getResult(" ", unitValue, extraValue));
console.log("Слово: " + getResult("два", unitValue, extraValue));
console.log("Бесконечность: " + getResult("Infinity", unitValue, extraValue));
console.log("Ноль: " + getResult("0", unitValue, extraValue));
console.log("Отрицательное: " + getResult("-1", unitValue, extraValue));
console.log("Дробное: " + getResult("1.5", unitValue, extraValue));
console.log("Пробелы вокруг числа: " + getResult(" 2 ", unitValue, extraValue) + " минут");

// Два дополнительных испытания для двух участников.
// Исходные unitValue и extraValue выше не изменяются.
console.log("Величина на единицу больше на 10: " + getResult("2", 100, 5) + " минут");
console.log("Общая добавка больше на 10: " + getResult("2", 90, 15) + " минут");
