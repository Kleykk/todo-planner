"use strict";

function describeTask(task) {
    if (task.done) {
        return "✅ " + task.text;
    } else {
        return "⬜ " + task.text;
    }
}

function countDone(tasks) {
    let sum = 0;
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].done) {
            sum++;
        }
    }
    console.log("Выполнено задач " + sum + " из " + tasks.length)
}

const tasks = [
    { text: "Выучить объекты", done: false },
    { text: "Сделать FizzBuzz", done: true },
    { text: "Попить воды", done: true }
];

for (let x = 0; x < tasks.length; x++) {
    console.log(describeTask(tasks[x]));
}

countDone(tasks);