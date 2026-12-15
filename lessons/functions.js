"use strict";

function isEven(n) {
    return n % 2 === 0;
}

console.log(isEven(4));
console.log(isEven(7));

let count = 0;

for (let i = 1; i <= 50; i++) {
    if (isEven(i)) {
        count++;
    }
}

console.log(count);

// дальше нужно заняться getAgeGroup и подключить к HTML странице