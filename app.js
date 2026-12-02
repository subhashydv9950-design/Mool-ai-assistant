const $ = (selector) => document.querySelector(selector);
const promptInput = $("#promptInput");
const responseMessage = $("#responseMessage");
const conversation = $("#conversation");
const welcome = $("#welcome");
const suggestions = $("#suggestions");
const sidebar = $("#sidebar");
const sidebarScrim = $("#sidebarScrim");
const toast = $("#toast");
const STORAGE_KEY = "mool-ai-chat-history-v1";
let chats = [];
let activeChatId = null;
let toastTimer;

function safeReadChats() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed.filter((chat) => chat && typeof chat.id === "string" && Array.isArray(chat.messages)) : [];
  } catch {
    return [];
  }
}
function persistChats() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chats.slice(0, 40)));
    return true;
  } catch {
    responseMessage.textContent = "Browser storage is unavailable. This conversation may not remain after you close the page.";
    return false;
  }
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}
function makeId() {
  return window.crypto && typeof window.crypto.randomUUID === "function"
    ? window.crypto.randomUUID()
    : `chat-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function selectedModeName() {
  const select = $("#modelSelect");
  return select.options[select.selectedIndex].text;
}
function renderMessage(role, text) {
  const message = document.createElement("div");
  message.className = `message ${role}`;
  message.textContent = text;
  conversation.append(message);
  return message;
}
function renderChat(chat) {
  conversation.replaceChildren();
  if (!chat || !chat.messages.length) {
    welcome.hidden = false;
    suggestions.hidden = false;
    $("#activeChatTitle").textContent = "New chat";
    return;
  }
  welcome.hidden = true;
  suggestions.hidden = true;
  $("#activeChatTitle").textContent = chat.title;
  chat.messages.forEach((item) => renderMessage("user", item.text));
  renderMessage("assistant", "MOOL AI's secure model service is not connected yet. Your message is saved in this browser only; no AI response has been generated.");
}
function renderHistory() {
  const list = $("#historyList");
  const query = $("#historySearch").value.trim().toLowerCase();
  const filtered = chats.filter((chat) => chat.title.toLowerCase().includes(query));
  $("#historyCount").textContent = String(chats.length);
  list.replaceChildren();
  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "history-empty";
    empty.textContent = query ? "No matching chats." : "Your recent chats will appear here.";
    list.append(empty);
    return;
  }
  filtered.slice(0, 40).forEach((chat) => {
    const row = document.createElement("div");
    row.className = "history-row";
    const open = document.createElement("button");
    open.type = "button";
    open.className = `history-item${chat.id === activeChatId ? " active" : ""}`;
    open.setAttribute("aria-label", `Open chat: ${chat.title}`);
    const icon = document.createElement("span");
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
    remove.setAttribute("aria-label", `Delete chat: ${chat.title}`);
    remove.addEventListener("click", () => {
      chats = chats.filter((item) => item.id !== chat.id);
      if (activeChatId === chat.id) {
        activeChatId = null;
        renderChat(null);
      }
      persistChats();
      renderHistory();
    });
    row.append(open, remove);
    list.append(row);
  });
}
function createChat(firstMessage) {
  const chat = {
    id: makeId(),
    title: firstMessage.length > 42 ? `${firstMessage.slice(0, 39)}…` : firstMessage,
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
  chat.messages.push({ text: prompt, createdAt: Date.now(), mode: $("#modelSelect").value });
  chat.updatedAt = Date.now();
  chats.sort((a, b) => b.updatedAt - a.updatedAt);
  persistChats();
  renderChat(chat);
  renderHistory();
  promptInput.value = "";
  promptInput.style.height = "auto";
  responseMessage.textContent = `${selectedModeName()} selected. Live AI responses are not enabled until the backend is connected.`;
}
function startNewChat() {
  activeChatId = null;
  renderChat(null);
  promptInput.value = "";
  promptInput.style.height = "auto";
  responseMessage.textContent = "Start a new conversation. Chat history is stored locally in this browser.";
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

chats = safeReadChats().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
renderHistory();
$("#sendButton").addEventListener("click", submitPrompt);
promptInput.addEventListener("input", () => {
  promptInput.style.height = "auto";
  promptInput.style.height = `${Math.min(promptInput.scrollHeight, 190)}px`;
});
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
    if (link.dataset.comingSoon === "settings" || target === "#projects") {
      event.preventDefault();
      showToast(link.dataset.comingSoon === "settings" ? "Account settings will be added in the account phase." : "Project workspaces are planned for a later phase.");
    }
    closeSidebar();
  });
});
document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => {
    promptInput.value = button.dataset.prompt || "";
    promptInput.focus();
    promptInput.dispatchEvent(new Event("input"));
  });
});
$("#attachButton").addEventListener("click", () => $("#fileInput").click());
$("#fileInput").addEventListener("change", (event) => {
  const file = event.target.files && event.target.files[0];
  if (file) {
    responseMessage.textContent = `Selected: ${file.name}. Secure file upload is not available yet.`;
  }
});
$("#toolsButton").addEventListener("click", () => {
  showToast("Tool integrations will appear here when their services are connected.");
});
$("#modelSelect").addEventListener("change", (event) => {
  const descriptions = {
    auto: "Auto will choose the best eligible model for your task.",
    quick: "Quick is intended for fast, everyday requests.",
    balanced: "Balanced is intended for general work and analysis.",
    deep: "Deep Reasoning is intended for complex, multi-step tasks.",
    code: "Code is intended for programming and debugging.",
    vision: "Vision is intended for image and visual understanding."
  };
  responseMessage.textContent = descriptions[event.target.value] + " These are interface modes; provider models are not connected yet.";
});
$("#shareButton").addEventListener("click", () => {
  showToast("Secure conversation sharing will be available after accounts and cloud storage are implemented.");
});
$("#addProjectButton").addEventListener("click", () => showToast("Project workspaces are planned for a later phase."));
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    promptInput.focus();
  }
  if (event.key === "Escape") closeSidebar();
});
document.querySelectorAll(".feature-card").forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    showToast(`${card.querySelector("b").textContent} will be enabled in its feature phase.`);
  });
});
