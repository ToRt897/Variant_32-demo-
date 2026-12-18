const itemName = "Код по шагам";
let quantityText = "3";
const unitValue = 90;
const extraValue = 5;
const isTraining = true;

const quantity = Number(quantityText);
const total = unitValue * quantity + extraValue;

console.log("Название: " + itemName);
console.log("Учебные данные: " + isTraining);
console.log("Количество участников: " + quantity);
console.log("Общее время: " + total + " минут");
console.log("Тип строки количества: " + typeof quantityText);
console.log("Тип количества после преобразования: " + typeof quantity);
console.log("Тип итога: " + typeof total);
console.log("Тип учебного признака: " + typeof isTraining);
