const input = document.getElementById("input");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

addBtn.addEventListener('click', (e) => {
    const li = document.createElement("li");
    li.textContent = input.value;
    list.appendChild(li);
    input.value = "";
});

list.addEventListener('click', (e) => {
    if (e.target.tagName === "LI") {
        console.log("Clicked task:", e.target.textContent);
        if (e.detail === 2) {
            e.target.remove();
        }
    }
})