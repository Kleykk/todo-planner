"use strict";

const input = document.querySelector("#todo-input"); // Подключение к переменной инпут из ДОМ элемент с id todo-input
const button = document.querySelector("#add-btn"); // Подключение к переменной баттон из ДОМ элемент с id add-btn
const list = document.querySelector("#todo-list"); // Подключение к переменной list из ДОМ элемент с id todo-list (для отображения задач) // создаем массив (выступает в роли хранителя задач)

function describeTask(task) {
    if (task.done) {
        return " ✅ " + task.text;
    } else {
        return " ⬜ " + task.text;
    }
}

function saveTodos() {
    const packed = JSON.stringify(todos);
    localStorage.setItem("todos", packed);
}

let getArrow = localStorage.getItem("todos");
let todos = JSON.parse(getArrow) || [];


function render() { // функция отображения задач
    list.innerHTML = ""; // очищает список на странице
    for (let i = 0; i < todos.length; i++) {
        let li = document.createElement("li");
        li.classList.add("todo-item");
        li.classList.toggle("done", todos[i].done);

        let deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn");

        let editBtn = document.createElement("button");
        editBtn.classList.add("edit-btn");

        let isDoneBtn = document.createElement("button");
        isDoneBtn.classList.add("done-btn");

        li.textContent = (i + 1) + describeTask(todos[i]);
        console.log(todos[i].text);
        deleteBtn.textContent = "✕";
        editBtn.textContent = "✎";
        isDoneBtn.textContent = "✓";
        li.append(deleteBtn);
        li.append(editBtn);
        li.append(isDoneBtn);

        deleteBtn.addEventListener("click", () => {
            todos.splice(i, 1);
            saveTodos();
            render();
            console.log(todos);
        });

        editBtn.addEventListener("click", () => {
            let editWord = prompt("Изменить слово", todos[i].text);
            if (editWord === null) {
                return;
            }
            let clearText = editWord.trim();
            if (clearText === "") {
                return;
            }
            todos[i].text = clearText;
            saveTodos();
            render();
            console.log(todos);
        });

        isDoneBtn.addEventListener("click", () => {
            todos[i].done = !todos[i].done;
            saveTodos();
            render();
            console.log(todos[i]);
        });
        list.append(li);
    }
}


button.addEventListener("click", () => {
    let newWord = {
        text: input.value.trim(),
        done: false
    };
    if (newWord.text === "") {
        return;
    }
    todos.push(newWord);
    saveTodos();
    render();
    input.value = "";
    console.log(todos);
});

render();