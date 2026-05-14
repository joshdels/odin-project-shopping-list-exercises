const button = document.querySelector("button");
const unorderList = document.querySelector("ul");
const input = document.getElementById("item");

button.addEventListener("click", function (e) {
  e.preventDefault();

  const list = document.createElement("li");
  const span = document.createElement("span");
  const deleteButton = document.createElement("button");

  span.textContent = input.value;
  deleteButton.textContent = "delete";

  list.append(span, deleteButton);
  unorderList.appendChild(list);

  deleteButton.addEventListener("click", function () {
    list.remove();
  });

  input.value = "";
});
