
const themeBtn = document.getElementById("themeBtn");

themeBtn.onclick = function () {
    document.body.classList.toggle("light");

    themeBtn.textContent =
        document.body.classList.contains("light")
        ? "🌙 Dark Mode"
        : "☀️ Light Mode";
};


