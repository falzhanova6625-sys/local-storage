// 1. Создаем переменные разных типов
let myString = "Привет";
let myNumber = 42;
let myBoolean = true;
let myArray = [1, 2, 3, 4];
let myObject = { name: "Fariza", age: 25 };

// 2. Сохраняем в localStorage
localStorage.setItem("myString", myString);
localStorage.setItem("myNumber", myNumber);
localStorage.setItem("myBoolean", myBoolean);
localStorage.setItem("myArray", JSON.stringify(myArray));
localStorage.setItem("myObject", JSON.stringify(myObject));

// 3. Получаем из localStorage
let getString = localStorage.getItem("myString");
let getNumber = Number(localStorage.getItem("myNumber"));
let getBoolean = localStorage.getItem("myBoolean") === "true";
let getArray = JSON.parse(localStorage.getItem("myArray"));
let getObject = JSON.parse(localStorage.getItem("myObject"));

// Проверяем типы
console.log(getString, typeof getString);
console.log(getNumber, typeof getNumber);
console.log(getBoolean, typeof getBoolean);
console.log(getArray, typeof getArray);
console.log(getObject, typeof getObject);