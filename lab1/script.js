const items = document.querySelectorAll("ul li");

items.forEach(function(li) {
    li.textContent = "Hello world!";
});

const button = document.querySelector("#btn");

button.ondblclick = function() {
    console.error("Лукавецький Богдан");
};