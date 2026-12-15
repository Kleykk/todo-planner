"use strict";

function render() {
    list.innerHTML = "";
    for (let i = 0; i < todos.length; i++) {
        let li = document.createElement("li");
        li.textContent = todos[i];
        list.append(li);
    }
}