const emojis = ["💸", "💰", "🧾", "💳", "📊"];

for (let i = 0; i < 15; i++) {
    const span = document.createElement("span");
    span.className = "emoji";
    span.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    span.style.left = Math.random() * 100 + "vw";
    span.style.animationDuration = (6 + Math.random() * 6) + "s";
    document.body.appendChild(span);
}
