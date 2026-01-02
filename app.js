const elForm = document.querySelector(".form");
const elInput = document.querySelector(".input");
const elParent = document.querySelector(".todos");

let count = 0;

elForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const value = elInput.value.trim();
  if (!value) return;

  const elItem = document.createElement("li");
  elItem.className = "todo";
  elItem.textContent = `${++count}. ${value}`;

  const elTrash = document.createElement("i");
  elTrash.className = "bi bi-trash3";

  elItem.appendChild(elTrash);
  elParent.appendChild(elItem);

  elItem.addEventListener("click", () => {
    elItem.classList.toggle("done");
  });

  elTrash.addEventListener("click", (e) => {
    elItem.remove();
  });

  elInput.value = "";
});
