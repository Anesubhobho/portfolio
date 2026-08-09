const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

console.log("Menu:", menu);
console.log("Navigation:", nav);

if (menu && nav) {

    menu.addEventListener("click", () => {

        nav.classList.toggle("active");

        if (nav.classList.contains("active")) {
            menu.textContent = "✕";
        } else {
            menu.textContent = "☰";
        }

    });

}