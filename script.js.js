// ---------- Smooth Scroll ----------
function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

// ---------- Calm Button ----------
document.addEventListener("DOMContentLoaded", () => {
  const calmBtn = document.getElementById("calmBtn");
  const circle = document.querySelector(".breath-circle");
  const text = document.querySelector(".breath-text");

  if (calmBtn && circle && text) {
    calmBtn.addEventListener("click", () => {
      circle.classList.add("active");
      text.textContent = "Just stay with this rhythm for a few moments…";

      setTimeout(() => {
        circle.classList.remove("active");
        text.textContent = "Inhale for 4… hold for 4… exhale for 4…";
      }, 8000);
    });
  }
});

// ---------- CHAT FRONTEND ----------
const chatWindow = document.querySelector(".chat-window");
const inputBox = document.getElementById("chatInput");
const sendBtn = document.querySelector(".primary-btn.small");

function addMessage(text, type) {
  const wrapper = document.createElement("div");
  wrapper.className = `chat-message ${type === "user" ? "user-msg" : "yana-msg"}`;
  wrapper.innerHTML = `
    <span class="badge">${type === "user" ? "You" : "YANA"}</span>
    <p>${text}</p>
  `;
  chatWindow.appendChild(wrapper);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

if (sendBtn && inputBox) {
  sendBtn.addEventListener("click", sendMessage);
  inputBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
  });
}

// ---------- ONLY THIS sendMessage() IS CORRECT ----------
async function sendMessage() {
  const text = inputBox.value.trim();
  if (!text) return;

  // Add user message
  addMessage(text, "user");
  inputBox.value = "";

  // Show typing dots
  const typing = document.querySelector(".typing-indicator");
  if (typing) typing.style.display = "inline-flex";

  try {
    const res = await fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    });

    const data = await res.json();
    addMessage(data.reply, "yana");

  } catch (err) {
    addMessage("⚠️ YANA ne thodi taklif chhe… Try again! 💜", "yana");
  } finally {
    if (typing) typing.style.display = "none";
  }
}
async function sendMessage() {
  const text = inputBox.value.trim();
  if (!text) return;

  addMessage(text, "user");
  inputBox.value = "";

  // Typing indicator ON
  const typing = document.querySelector(".typing-indicator");
  if (typing) typing.style.display = "inline-flex";

  try {
    const res = await fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    });

    const data = await res.json();
    addMessage(data.reply, "yana");

  } catch (err) {
    addMessage("⚠️ YANA failed. Check API route.", "yana");
  } finally {
    if (typing) typing.style.display = "none";
  }
}
