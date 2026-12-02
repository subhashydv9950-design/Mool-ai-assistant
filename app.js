const $ = (selector) => document.querySelector(selector);
const promptInput = $("#promptInput");
const responseMessage = $("#responseMessage");
const conversation = $("#conversation");
const welcome = $("#welcome");
const suggestions = $("#suggestions");
const sidebar = $("#sidebar");
const sidebarScrim = $("#sidebarScrim");
const toast = $("#toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function addMessage(role, text) {
  const message = document.createElement("div");
  message.className = `message ${role}`;
  message.textContent = text;
  conversation.append(message);
  message.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function selectedModeName() {
  const select = $("#modelSelect");
  return select.options[select.selectedIndex].text;
}

function submitPrompt() {
  const prompt = promptInput.value.trim();
  if (!prompt) {
    promptInput.focus();
    responseMessage.textContent = "Type a message to get started.";
    return;
  }
  addMessage("user", prompt);
  welcome.hidden = true;
  suggestions.hidden = true;
  promptInput.value = "";
  promptInput.style.height = "auto";
  responseMessage.textContent = "MOOL AI backend is not connected yet.";
  addMessage("assistant", `Your message is in the workspace. The secure AI service is not connected yet, so I can't generate a real answer. Selected mode: ${selectedModeName()}.`);
}

function startNewChat() {
  conversation.replaceChildren();
  promptInput.value = "";
  promptInput.style.height = "auto";
  welcome.hidden = false;
  suggestions.hidden = false;
  responseMessage.textContent = "Choose a mode or leave it on Auto. AI responses will be enabled when the secure backend is connected.";
  promptInput.focus();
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
document.querySelectorAll(".sidebar .nav-link").forEach((link) => {
  link.addEventListener("click", closeSidebar);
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
    responseMessage.textContent = `Selected: ${file.name}. Secure upload is not available until storage is connected.`;
  }
});
$("#toolsButton").addEventListener("click", () => {
  showToast("Tool integrations will appear here when their services are connected.");
});
$("#modelSelect").addEventListener("change", (event) => {
  const descriptions = {
    auto: "MOOL Auto will choose the best available model for your task.",
    quick: "MOOL Quick is intended for fast, everyday tasks.",
    balanced: "MOOL Balanced is intended for a balance of speed and depth.",
    deep: "MOOL Deep Reasoning is intended for multi-step analysis.",
    code: "MOOL Code is intended for programming and debugging.",
    vision: "MOOL Vision is intended for image and visual understanding."
  };
  responseMessage.textContent = descriptions[event.target.value] + " Provider model IDs are configured securely on the server.";
});
$("#shareButton").addEventListener("click", () => {
  showToast("Conversation sharing will be available after accounts and secure storage are implemented.");
});
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    promptInput.focus();
  }
});
document.querySelectorAll(".feature-card").forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    showToast(`${card.querySelector("b").textContent} is on the product roadmap; its service is not connected yet.`);
  });
});
