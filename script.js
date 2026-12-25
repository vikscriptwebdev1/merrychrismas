
const snowContainer = document.getElementById("snow");

// Create falling snowflakes
function createSnow() {
    const snowflake = document.createElement("div");

    snowflake.className = "snowflake";
    snowflake.innerHTML = "❄";

    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.fontSize =
        Math.random() * 15 + 10 + "px";

    snowflake.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    snowflake.style.opacity = Math.random();

    snowContainer.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, 10000);
}

setInterval(createSnow, 200);

// Surprise button
const loveButton = document.getElementById("loveButton");
const surprise = document.getElementById("surprise");

loveButton.addEventListener("click", () => {
    surprise.classList.toggle("hidden");

    if (surprise.classList.contains("hidden")) {
        loveButton.textContent = "A little surprise ❤️";
    } else {
        loveButton.textContent = "Sending love! 💕";
    }
});
