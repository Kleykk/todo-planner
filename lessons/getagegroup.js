"use strict";

function getAgeGroup(age) {
    if (age < 0 || isNaN(age)) {
        return "Введите возраст корректно";
    } else if (age < 13) {
        return "Ребенок";
    } else if (age < 18) {
        return "Подросток";
    } else {
        return "Взрослый";
    }
}

let input = document.querySelector("#age-input");
let button = document.querySelector("#check-deleteBtn");
let resultEl = document.querySelector("#result");

button.addEventListener("click", function() {
    let age = parseInt(input.value);
    let result = getAgeGroup(age);
    resultEl.textContent = "Результат: " + result;
});