const promptInput=document.querySelector('#promptInput');
const responseMessage=document.querySelector('#responseMessage');
const sendButton=document.querySelector('#sendButton');
const newChatButton=document.querySelector('#newChatButton');
const menuToggle=document.querySelector('#menuToggle');
const sidebar=document.querySelector('#sidebar');
const attachButton=document.querySelector('#attachButton');
function submitPrompt(){const prompt=promptInput.value.trim();if(!prompt){responseMessage.textContent='Please type a question or task first.';promptInput.focus();return;}responseMessage.textContent='Your request is ready. Connect a secure MOOL AI backend to enable AI responses.';}
sendButton.addEventListener('click',submitPrompt);
promptInput.addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();submitPrompt();}});
newChatButton.addEventListener('click',()=>{promptInput.value='';responseMessage.textContent='New conversation started. AI services are not connected yet.';promptInput.focus();});
menuToggle.addEventListener('click',()=>{const isOpen=sidebar.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(isOpen));});
document.querySelectorAll('.sidebar a,.mobile-nav a').forEach(link=>link.addEventListener('click',()=>sidebar.classList.remove('open')));
attachButton.addEventListener('click',()=>{responseMessage.textContent='File upload will be enabled when secure file storage is connected.';});
