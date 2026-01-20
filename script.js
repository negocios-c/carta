const heart = document.getElementById("heart");

const messages = [
  "“Te amo más de lo que imaginas ❤️”",
  "“Me haces muy feliz ✨”",
  "“Eres mi lugar seguro 💖”",
  "“Pensar en ti me calma 🌙”",
  "“Mi corazón sonríe contigo 💓”",
  "“Siempre tú, sin dudas 💞”"
];

heart.addEventListener("click", () => {
  const wrapper = document.createElement("div");
  wrapper.className = "message-wrapper";

  const msg = document.createElement("div");
  msg.className = "message";
  msg.textContent = messages[Math.floor(Math.random() * messages.length)];

  wrapper.appendChild(msg);

  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  wrapper.style.left = `${centerX + (Math.random() * 300 - 150)}px`;
  wrapper.style.top = `${centerY + (Math.random() * 200 - 100)}px`;

  document.body.appendChild(wrapper);

  setTimeout(() => wrapper.remove(), 3500);
});
