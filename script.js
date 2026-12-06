// ------------------------------
// هدیه قبلی سایت؛ رفتار آن حفظ شده
// ------------------------------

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


// ------------------------------
// قلب‌های شناور قبلی سایت
// ------------------------------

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


// ------------------------------
// آسمان پرستاره جدید
// ------------------------------

const canvas = document.getElementById("starry-sky");
const ctx = canvas.getContext("2d");

let stars = [];
let shootingStars = [];
let lastShootingStar = 0;
let animationFrameId = null;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    stars = [];

    const starCount = Math.min(
        180,
        Math.floor((width * height) / 6500)
    );

    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.5 + 0.3,
            phase: Math.random() * Math.PI * 2,
            speed: Math.random() * 0.012 + 0.003,
            baseOpacity: Math.random() * 0.35 + 0.25
        });
    }
}

function createShootingStar() {
    const width = window.innerWidth;

    shootingStars.push({
        x: Math.random() * width * 0.75 + width * 0.15,
        y: Math.random() * window.innerHeight * 0.35,
        length: Math.random() * 75 + 45,
        speed: Math.random() * 3 + 4,
        opacity: 1
    });
}

function drawStars() {
    for (const star of stars) {
        star.phase += star.speed;

        const twinkle =
            0.55 + Math.abs(Math.sin(star.phase)) * 0.45;

        const opacity = star.baseOpacity * twinkle;

        ctx.beginPath();
        ctx.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.shadowBlur = 7;
        ctx.shadowColor = "rgba(255, 180, 220, 0.8)";
        ctx.fill();
    }

    ctx.shadowBlur = 0;
}

function drawShootingStars() {
    for (let i = shootingStars.length - 1; i >= 0; i--) {
        const star = shootingStars[i];

        const gradient = ctx.createLinearGradient(
            star.x,
            star.y,
            star.x - star.length,
            star.y - star.length * 0.65
        );

        gradient.addColorStop(0, `rgba(255,255,255,${star.opacity})`);
        gradient.addColorStop(1, "rgba(255,255,255,0)");

        ctx.beginPath();
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.7;
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(
            star.x - star.length,
            star.y - star.length * 0.65
        );
        ctx.stroke();

        star.x -= star.speed;
        star.y += star.speed * 0.65;
        star.opacity -= 0.012;

        if (
            star.opacity <= 0 ||
            star.x < -star.length ||
            star.y > window.innerHeight + star.length
        ) {
            shootingStars.splice(i, 1);
        }
    }
}

function animateSky(timestamp = 0) {
    const width = window.innerWidth;
    const height = window.innerHeight;

    ctx.clearRect(0, 0, width, height);

    drawStars();

    if (!reducedMotion) {
        drawShootingStars();

        if (timestamp - lastShootingStar > 4200) {
            createShootingStar();
            lastShootingStar = timestamp;
        }
    }

    animationFrameId = requestAnimationFrame(animateSky);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
animateSky();
