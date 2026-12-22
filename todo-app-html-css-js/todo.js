const form = document.querySelector("form");
const input = form.querySelector("input");
const list = document.querySelector("ul");
const left = document.querySelector("p");

function add(text) {
  const li = document.createElement("li");
  li.textContent = text;
  li.onclick = () => {
    li.classList.toggle("done");
    count();
  };
  list.append(li);
  count();
}

function count() {
  const todo = list.querySelectorAll(
    "li:not(.done)");
  left.textContent = todo.length + " left";
}

form.onsubmit = (event) => {
  event.preventDefault();
  add(input.value);
  input.value = "";
};

// demo: add three tasks, tick them off
["Gym", "Groceries", "Ship the app"]
  .forEach((task, i) => setTimeout(
    () => add(task), 300 + i * 450));
const tick = i => list.children[i].click();
setTimeout(() => tick(0), 2000);
setTimeout(() => tick(1), 2600);
setTimeout(() => tick(2), 4400);
