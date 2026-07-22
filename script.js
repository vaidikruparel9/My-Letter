const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(".hidden").forEach(el => {

    observer.observe(el);

});

const snowContainer = document.getElementById("snow-container");

for (let i = 0; i < 50; i++) {

    const flake = document.createElement("img");

    flake.src = "assets/snowfinal.svg";

    flake.className = "snowflake";

    // Random horizontal position
    flake.style.left = Math.random() * window.innerWidth + "px";

    // Random size (16px - 30px)
    const size = 12 + Math.random() * 24;
    flake.style.width = size + "px";
    flake.style.height = size + "px";
    flake.style.maxWidth = size + "px";
    flake.style.maxHeight = size + "px";

    // Random opacity
    flake.style.opacity = 0.35 + Math.random() * 0.55;

    // Random animation duration
    const duration = 24 - (size * 0.25) + Math.random() * 4;

    flake.style.animationDuration = duration + "s";

    // Random start delay
    flake.style.animationDelay = -(Math.random() * 24) + "s";

    snowContainer.appendChild(flake);

}
const scrollIndicator = document.querySelector(".scroll-indicator");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        scrollIndicator.classList.add("hidden");

    } else {

        scrollIndicator.classList.remove("hidden");

    }

});