/**
 * chatbot.js
 * ══════════
 * Handles the FitBot floating chat panel.
 * Draggable, closeable, fitness-only AI chatbot.
 */

let chatOpen = false;

// Conversation history sent to the AI for context
const chatHistory = [];

// ── Drag state ────────────────────────────────────────
let isDragging  = false;
let dragOffsetX = 0;
let dragOffsetY = 0;
let chatPosX    = null;   // null = use CSS default (bottom:96px right:28px)
let chatPosY    = null;

function initDrag() {
  const panel  = document.getElementById("chatbot");
  const header = document.getElementById("chatHeader");
  if (!panel || !header) return;

  header.style.cursor = "grab";

  header.addEventListener("mousedown", (e) => {
    if (e.target.classList.contains("chat-close")) return;
    isDragging  = true;
    const rect  = panel.getBoundingClientRect();
    dragOffsetX = e.clientX - rect.left;
    dragOffsetY = e.clientY - rect.top;
    header.style.cursor = "grabbing";
    panel.style.transition = "none";
    e.preventDefault();
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const x = e.clientX - dragOffsetX;
    const y = e.clientY - dragOffsetY;

    // Keep panel within viewport bounds
    const maxX = window.innerWidth  - panel.offsetWidth;
    const maxY = window.innerHeight - panel.offsetHeight;
    chatPosX   = Math.max(0, Math.min(x, maxX));
    chatPosY   = Math.max(0, Math.min(y, maxY));

    panel.style.left   = chatPosX + "px";
    panel.style.top    = chatPosY + "px";
    panel.style.right  = "auto";
    panel.style.bottom = "auto";
  });

  document.addEventListener("mouseup", () => {
    if (isDragging) {
      isDragging = false;
      header.style.cursor = "grab";
      panel.style.transition = "";
    }
  });

  // Touch support for mobile
  header.addEventListener("touchstart", (e) => {
    if (e.target.classList.contains("chat-close")) return;
    const touch = e.touches[0];
    isDragging  = true;
    const rect  = panel.getBoundingClientRect();
    dragOffsetX = touch.clientX - rect.left;
    dragOffsetY = touch.clientY - rect.top;
    panel.style.transition = "none";
  }, { passive: true });

  document.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    const x = touch.clientX - dragOffsetX;
    const y = touch.clientY - dragOffsetY;
    const maxX = window.innerWidth  - panel.offsetWidth;
    const maxY = window.innerHeight - panel.offsetHeight;
    chatPosX   = Math.max(0, Math.min(x, maxX));
    chatPosY   = Math.max(0, Math.min(y, maxY));
    panel.style.left   = chatPosX + "px";
    panel.style.top    = chatPosY + "px";
    panel.style.right  = "auto";
    panel.style.bottom = "auto";
  }, { passive: true });

  document.addEventListener("touchend", () => { isDragging = false; });
}

// ── Toggle open/close ─────────────────────────────────

function toggleChat() {
  chatOpen = !chatOpen;
  const panel = document.getElementById("chatbot");
  const fab   = document.getElementById("chatFab");

  panel.classList.toggle("open", chatOpen);

  fab.innerHTML = chatOpen
    ? `&#10005;<span class="fab-dot" id="fabDot"></span>`
    : `&#129302;<span class="fab-dot" id="fabDot"></span>`;

  if (chatOpen) {
    const dot = document.getElementById("fabDot");
    if (dot) dot.classList.remove("show");
    const box = document.getElementById("chatMessages");
    if (box) box.scrollTop = box.scrollHeight;
    // Init drag on first open
    setTimeout(initDrag, 50);
  }
}

// ── Message helpers ───────────────────────────────────

function getTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function appendMessage(text, role) {
  const box = document.getElementById("chatMessages");
  const formatted = text.replace(/\n/g, "<br>");
  const div = document.createElement("div");
  div.className = `msg msg-${role}`;
  div.innerHTML = `<div class="msg-bubble">${formatted}</div><div class="msg-time">${getTime()}</div>`;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;

  if (!chatOpen && role === "bot") {
    const dot = document.getElementById("fabDot");
    if (dot) dot.classList.add("show");
  }
}

function setTyping(visible) {
  const el = document.getElementById("typingWrap");
  if (!el) return;
  el.classList.toggle("show", visible);
  if (visible) {
    const box = document.getElementById("chatMessages");
    if (box) box.scrollTop = 999999;
  }
}

// ── Send message ──────────────────────────────────────

function sendChat() {
  const input = document.getElementById("chatInput");
  const msg   = input.value.trim();
  if (!msg) return;

  input.value = "";
  appendMessage(msg, "user");
  chatHistory.push({ role: "user", content: msg });
  setTyping(true);

  fetch("/chat", {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify({ message: msg, history: chatHistory.slice(-6) }),
  })
    .then(r => r.json())
    .then(data => {
      setTyping(false);
      const reply = data.reply || "Sorry, I did not get a response.";
      appendMessage(reply, "bot");
      chatHistory.push({ role: "assistant", content: reply });
    })
    .catch(() => {
      setTyping(false);
      appendMessage("Could not reach the server. Make sure app.py is running.", "bot");
    });
}

function quickAsk(text) {
  if (!chatOpen) toggleChat();
  document.getElementById("chatInput").value = text;
  sendChat();
}