"use strict";

let count = 0;

for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
        count++;
    } else if (i % 3 === 0) {
        console.log("Fizz");
        count++;
    } else if (i % 5 === 0) {
        console.log("Buzz");
        count++;
    } else {
        console.log(i);
    }
}

console.log("Total FizzBuzz, Fizz, and Buzz count: " + count);