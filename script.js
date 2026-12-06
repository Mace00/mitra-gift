
/* =================================
   STAR SYSTEM
================================= */

const canvas = document.getElementById("starCanvas");
const ctx = canvas.getContext("2d");

let stars = [];
let shootingStars = [];

function resizeCanvas() {

    const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createStars();
}

function createStars() {

    stars = [];

    const amount = Math.floor(
        (window.innerWidth * window.innerHeight) / 1800
    );

    for (let i = 0; i < amount; i++) {

        stars.push({

            x: Math.random() * window.innerWidth,

            y: Math.random() * window.innerHeight,

            radius: Math.random() * 1.5 + 0.3,

            alpha: Math.random(),

            speed: Math.random() * 0.02 + 0.005

        });
    }
}

/* Shooting Stars */

function createShootingStar() {

    shootingStars.push({

        x: Math.random() * window.innerWidth,

        y: Math.random() * window.innerHeight * 0.5,

        length: Math.random() * 100 + 50,

        speed: Math.random() * 8 + 7,

        life: 1

    });
}

/* Animation */

function animateStars() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    // Draw Stars

    stars.forEach(star => {

        star.alpha += star.speed;

        if (star.alpha >= 1 || star.alpha <= 0.2) {
            star.speed *= -1;
        }

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(255,255,255,${star.alpha})`;

        ctx.shadowBlur = 8;
        ctx.shadowColor = "#b8d7ff";

        ctx.fill();
    });

    ctx.shadowBlur = 0;

    // Draw Shooting Stars

    shootingStars.forEach((star, index) => {

        ctx.beginPath();

        const gradient = ctx.createLinearGradient(
            star.x,
            star.y,
            star.x - star.length,
            star.y + star.length * 0.4
        );

        gradient.addColorStop(
            0,
            "rgba(255,255,255,0.9)"
        );

        gradient.addColorStop(
            1,
            "rgba(255,255,255,0)"
        );

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;

        ctx.moveTo(star.x, star.y);

        ctx.lineTo(
            star.x - star.length,
            star.y + star.length * 0.4
        );

        ctx.stroke();

        star.x += star.speed;
        star.y += star.speed * 0.4;

        star.life -= 0.015;

        if (star.life <= 0) {
            shootingStars.splice(index, 1);
        }
    });

    requestAnimationFrame(animateStars);
}

/* Start Sky */

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
animateStars();

/* Create Shooting Stars */

setInterval(() => {

    if (Math.random() > 0.35) {
        createShootingStar();
    }

}, 2200);


/* =================================
   GIFT OPENING SYSTEM
================================= */

let giftOpened = false;

function openGift() {

    if (giftOpened) return;

    giftOpened = true;

    const gift = document.getElementById("gift");

    const message = document.getElementById("message");

    const hint = document.getElementById("hint");

    gift.classList.add("open");

    hint.textContent = "هدیه‌ات باز شد! ❤️";

    setTimeout(() => {

        message.classList.add("show");

        message.scrollIntoView({

            behavior: "smooth",

            block: "center"

        });

        createHearts(20);

    }, 850);
}


/* =================================
   FLOATING HEARTS SYSTEM
================================= */

function createHearts(amount = 1) {

    const container = document.getElementById("hearts");

    for (let i = 0; i < amount; i++) {

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.textContent = [
            "❤️",
            "💗",
            "💕",
            "💖"
        ][Math.floor(Math.random() * 4)];

        heart.style.left =
            Math.random() * 100 + "%";

        heart.style.animationDuration =
            (Math.random() * 4 + 5) + "s";

        heart.style.fontSize =
            (Math.random() * 15 + 15) + "px";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 9500);
    }
}

/* Background Hearts */

setInterval(() => {

    createHearts(1);

}, 1800);
