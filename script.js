/* =========================
   SCROLL REVEAL
========================= */
function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


/* =========================
   LIVE CRYPTO PRICES
========================= */
async function loadCrypto() {
    try {
        const btcEl = document.getElementById("btc");
        const ethEl = document.getElementById("eth");

        if (!btcEl || !ethEl) return;

        const res = await fetch(
            "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd"
        );

        const data = await res.json();

        btcEl.textContent = "$" + data.bitcoin.usd.toLocaleString();
        ethEl.textContent = "$" + data.ethereum.usd.toLocaleString();

    } catch (error) {
        console.log("Crypto API error:", error);
    }
}

loadCrypto();
setInterval(loadCrypto, 60000); // refresh every 60s


/* =========================
   LOGIN MODAL
========================= */
function openLogin() {
    const modal = document.getElementById("loginModal");
    if (modal) modal.style.display = "flex";
}

function closeLogin() {
    const modal = document.getElementById("loginModal");
    if (modal) modal.style.display = "none";
}

/* Close modal when clicking outside */
window.addEventListener("click", function(e) {
    const modal = document.getElementById("loginModal");
    if (modal && e.target === modal) {
        modal.style.display = "none";
    }
});


/* =========================
   CHATBOT TOGGLE
========================= */
function toggleChat() {
    const box = document.getElementById("chatBox");
    if (!box) return;

    box.style.display = box.style.display === "block" ? "none" : "block";
}


/* =========================
   PARTICLE BACKGROUND
========================= */
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particlesArray = [];
const numberOfParticles = 120;

function initParticles() {
    particlesArray = [];

    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 1,
            speedY: Math.random() * 0.8 + 0.2,
            speedX: (Math.random() - 0.5) * 0.3
        });
    }
}

initParticles();

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particlesArray.forEach(p => {

        p.y += p.speedY;
        p.x += p.speedX;

        // Reset particle when leaving screen
        if (p.y > canvas.height) {
            p.y = 0;
            p.x = Math.random() * canvas.width;
        }

        if (p.x > canvas.width) p.x = 0;
        if (p.x < 0) p.x = canvas.width;

        ctx.fillStyle = "#00ffcc";
        ctx.fillRect(p.x, p.y, p.size, p.size);
    });

    requestAnimationFrame(animateParticles);
}

animateParticles();
