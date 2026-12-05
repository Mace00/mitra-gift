
let opened = false;

function openGift() {
    if (opened) return;

    opened = true;

    const lid = document.querySelector(".gift-lid");
    const gift = document.querySelector(".gift");
    const message = document.getElementById("message");
    const hint = document.getElementById("hint");

    lid.style.transform = "translateY(-90px) rotate(-20deg)";

    gift.style.transform = "scale(0.8)";

    hint.textContent = "یک سورپرایز برای تو... ❤️";

    setTimeout(() => {
        message.classList.add("show");
        message.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        hint.textContent = "امیدواریم دوستش داشته باشی! 🌷";
    }, 900);
}

// ساخت قلب های شناور
function createHeart() {
    const heart = document.createElement("span");

    const symbols = ["❤️", "💕", "💗", "🌸", "💖"];

    heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 700);
