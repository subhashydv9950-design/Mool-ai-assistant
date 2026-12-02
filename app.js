"use strict";

const $ = (selector, root = document) => root.querySelector(selector);
const promptInput = $("#promptInput");
const responseMessage = $("#responseMessage");
const conversation = $("#conversation");
const welcome = $("#welcome");
const suggestions = $("#suggestions");
const sidebar = $("#sidebar");
const sidebarScrim = $("#sidebarScrim");
const toast = $("#toast");

const STORAGE_KEY = "mool-ai-chat-history-v1";
const MAX_CHATS = 40;
let chats = [];
let activeChatId = null;
let toastTimer = null;

function safeReadChats() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    const parsed = value ? JSON.parse(value) : [];
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter((chat) => chat && typeof chat.id === "string" && Array.isArray(chat.messages))
      .map((chat) => {
        const messages = chat.messages
          .filter((message) => message && typeof message.text === "string")
          .map((message) => ({
            text: message.text.slice(0, 20000),
            createdAt: Number(message.createdAt) || Date.now(),
            mode: typeof message.mode === "string" ? message.mode : "auto"
          }));
        const firstText = messages[0]?.text || "Untitled chat";
        return {
          id: chat.id,
          title: typeof chat.title === "string" && chat.title.trim()
            ? chat.title.slice(0, 60)
            : makeTitle(firstText),
          updatedAt: Number(chat.updatedAt) || Date.now(),
          messages
        };
      })
      .filter((chat) => chat.messages.length > 0)
      .sort((a, b) => b.updatedAt - a.updatedAt)
      .slice(0, MAX_CHATS);
  } catch {
    return [];
  }
}

function persistChats() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chats.slice(0, MAX_CHATS)));
    return true;
  } catch {
    responseMessage.textContent =
      "This browser could not save chat history. Your current chat may be lost when this page closes.";
    return false;
  }
}

function makeTitle(text) {
  const clean = text.trim().replace(/\s+/g, " ");
  return clean.length > 42 ? clean.slice(0, 39) + "…" : clean || "New chat";
}

function makeId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return "chat-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function renderMessage(text) {
  const message = document.createElement("div");
  message.className = "message user";
  message.style.setProperty("--message-order", String(conversation.children.length));
  message.textContent = text;
  conversation.append(message);
}

function renderChat(chat) {
  conversation.replaceChildren();

  const hasMessages = Boolean(chat && chat.messages.length);
   welcome.hidden = hasMessages;
  suggestions.hidden = hasMessages;
  document.body.classList.toggle("chat-active", hasMessages);
  $("#activeChatTitle").textContent = hasMessages ? chat.title : "New chat";

  if (!hasMessages) {
    responseMessage.textContent =
      "Prototype mode: messages can be saved in this browser, but live AI responses are not connected yet.";
    return;
  }

  chat.messages.forEach((message) => renderMessage(message.text));
  requestAnimationFrame(() => { conversation.scrollTop = conversation.scrollHeight; });
  const lastMessage = chat.messages[chat.messages.length - 1];
  if (lastMessage?.mode) $("#modelSelect").value = lastMessage.mode;
  responseMessage.textContent =
    "This is a locally saved conversation. MOOL AI has not generated a reply because the secure AI backend is not connected.";
}

function renderHistory() {
  const list = $("#historyList");
  const search = $("#historySearch");
  const query = search.value.trim().toLocaleLowerCase();
  const filtered = chats.filter((chat) => chat.title.toLocaleLowerCase().includes(query));

  $("#historyCount").textContent = String(chats.length);
  list.replaceChildren();

  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "history-empty";
    empty.textContent = query ? "No matching chats." : "Your recent chats will appear here.";
    list.append(empty);
    return;
  }

  filtered.forEach((chat) => {
    const row = document.createElement("div");
    row.className = "history-row";

    const open = document.createElement("button");
    open.type = "button";
    open.className = "history-item" + (chat.id === activeChatId ? " active" : "");
    open.setAttribute("aria-label", "Open chat: " + chat.title);

    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "◷";

    const title = document.createElement("span");
    title.textContent = chat.title;
    open.append(icon, title);
    open.addEventListener("click", () => {
      activeChatId = chat.id;
      renderChat(chat);
      renderHistory();
      closeSidebar();
    });

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "history-delete";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Delete chat: " + chat.title);
    remove.addEventListener("click", () => {
      chats = chats.filter((item) => item.id !== chat.id);
      if (activeChatId === chat.id) {
        activeChatId = null;
        renderChat(null);
      }
      persistChats();
      renderHistory();
      showToast("Chat deleted from this browser.");
    });

    row.append(open, remove);
    list.append(row);
  });
}

function createChat(firstMessage) {
  const chat = {
    id: makeId(),
    title: makeTitle(firstMessage),
    updatedAt: Date.now(),
    messages: []
  };
  chats.unshift(chat);
  activeChatId = chat.id;
  return chat;
}

function submitPrompt() {
  const prompt = promptInput.value.trim();
  if (!prompt) {
    promptInput.focus();
    responseMessage.textContent = "Type a message to get started.";
    return;
  }

  let chat = chats.find((item) => item.id === activeChatId);
  if (!chat) chat = createChat(prompt);

  chat.messages.push({
    text: prompt,
    createdAt: Date.now(),
    mode: $("#modelSelect").value
  });
  if (chat.messages.length === 1) chat.title = makeTitle(prompt);
  chat.updatedAt = Date.now();

  chats = [chat, ...chats.filter((item) => item.id !== chat.id)]
    .slice(0, MAX_CHATS);

  const saved = persistChats();
  renderChat(chat);
  renderHistory();

  promptInput.value = "";
  resizeComposer();
  responseMessage.textContent = saved
    ? "Message saved in this browser. AI replies are not available until the secure backend is connected."
    : "Message is visible for this session, but browser storage failed and it may not be saved.";
}

function resizeComposer() {
  promptInput.style.height = "auto";
  promptInput.style.height = Math.min(promptInput.scrollHeight, 190) + "px";
}

function startNewChat() {
  activeChatId = null;
  renderChat(null);
  promptInput.value = "";
  resizeComposer();
  promptInput.focus();
  renderHistory();
  closeSidebar();
}

function openSidebar() {
  sidebar.classList.add("open");
  sidebarScrim.classList.add("show");
  $("#menuToggle").setAttribute("aria-expanded", "true");
}

function closeSidebar() {
  sidebar.classList.remove("open");
  sidebarScrim.classList.remove("show");
  $("#menuToggle").setAttribute("aria-expanded", "false");
}

function showComingSoon(name) {
  showToast(name + " is planned but is not available in this build yet.");
}

chats = safeReadChats();
renderHistory();
renderChat(null);

$("#sendButton").addEventListener("click", submitPrompt);
promptInput.addEventListener("input", resizeComposer);
promptInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    submitPrompt();
  }
});

$("#newChatButton").addEventListener("click", startNewChat);
$("#menuToggle").addEventListener("click", openSidebar);
$("#closeSidebar").addEventListener("click", closeSidebar);
sidebarScrim.addEventListener("click", closeSidebar);
$("#historySearch").addEventListener("input", renderHistory);

document.querySelectorAll(".sidebar .nav-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = link.getAttribute("href");
    if (link.dataset.feature) {
      event.preventDefault();
      showComingSoon(link.dataset.feature);
    } else if (link.dataset.comingSoon === "settings" || target === "#projects") {
      event.preventDefault();
      showComingSoon(link.dataset.comingSoon === "settings" ? "Settings" : "Projects");
    }
    closeSidebar();
  });
});

document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => {
    promptInput.value = button.dataset.prompt || "";
    promptInput.focus();
    resizeComposer();
  });
});

$("#attachButton").addEventListener("click", () => $("#fileInput").click());
$("#fileInput").addEventListener("change", (event) => {
  const file = event.target.files && event.target.files[0];
  if (file) {
    responseMessage.textContent =
      "Selected " + file.name + ". This prototype does not upload or process files yet.";
  }
});

$("#toolsButton").addEventListener("click", () => showComingSoon("Tool integrations"));
$("#addProjectButton").addEventListener("click", () => showComingSoon("Project workspaces"));
$("#shareButton").addEventListener("click", () => showComingSoon("Secure chat sharing"));

$("#modelSelect").addEventListener("change", (event) => {
  const descriptions = {
    auto: "MOOL Auto is intended to choose a suitable model for the task.",
    quick: "MOOL Quick is intended for fast everyday requests.",
    balanced: "MOOL Balanced is intended for general work and analysis.",
    deep: "MOOL Deep Reasoning is intended for complex multi-step tasks.",
    code: "MOOL Code is intended for programming and debugging.",
    vision: "MOOL Vision is intended for image understanding."
  };
  responseMessage.textContent =
    descriptions[event.target.value] + " These are UI modes only; provider models are not connected.";
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    startNewChat();
  }
  if (event.key === "Escape") closeSidebar();
});

document.querySelectorAll(".feature-card").forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    const title = card.querySelector("b")?.textContent || "This tool";
    showComingSoon(title);
  });
});
