import { readFileSync } from "node:fs";
const html=readFileSync("index.html","utf8"),css=readFileSync("styles.css","utf8"),js=readFileSync("app.js","utf8");
function assert(ok,message){if(!ok)throw new Error(message)}
const ids=[...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]),idSet=new Set(ids);
const duplicates=ids.filter((id,i)=>ids.indexOf(id)!==i);
const anchors=[...html.matchAll(/href=["']#([^"']+)["']/g)].map(m=>m[1]);
const required=["sidebar","newChatButton","topNewChatButton","promptInput","sendButton","modelSelect","historyList","historySearch","historyCount","conversation","welcome","suggestions","menuToggle","closeSidebar","sidebarScrim","responseMessage","toolsButton","toolsMenu","attachButton","attachMenu","fileInput","attachmentTray"];
const missing=required.filter(id=>!idSet.has(id)),broken=anchors.filter(id=>!idSet.has(id));
const jsIds=[...js.matchAll(/\$\(["']#([^"']+)["']\)/g)].map(m=>m[1]),missingJs=[...new Set(jsIds)].filter(id=>!idSet.has(id));
assert(!duplicates.length,"Duplicate IDs: "+duplicates.join(", "));
assert(!broken.length,"Broken anchors: "+broken.join(", "));
assert(!missing.length,"Missing required IDs: "+missing.join(", "));
assert(!missingJs.length,"JS selectors without HTML IDs: "+missingJs.join(", "));
assert((css.match(/{/g)||[]).length===(css.match(/}/g)||[]).length,"CSS brace mismatch");
assert(/href="\.\/styles\.css\?v=/.test(html)&&/src="\.\/app\.js\?v=/.test(html),"Versioned assets missing");
assert(/<script src="\.\/config\.js\?v=/.test(html)&&/<script defer src="\.\/app\.js\?v=/.test(html)&&html.indexOf('config.js')<html.indexOf('app.js'),"App JavaScript must run after HTML parsing, with public config loaded first.");
assert(html.indexOf('id="toolsMenu"')<html.indexOf('id="toolsButton"'),"Tools panel should be in composer, before controls");
assert((html.match(/data-tool="/g)||[]).length===4,"Expected exactly four tools");
assert(!html.includes('class="quick-tools"'),"Legacy external quick-tools section still exists");
assert(/id="topNewChatButton"/.test(html),"Topbar New chat action missing");
assert(/type="file" multiple/.test(html),"Multiple file selection missing");
assert(js.includes("selectedLinks")&&js.includes("fileInput.click()"),"Attachment and link handlers missing");
assert(js.includes("function safeHttpUrl")&&js.includes('["http:","https:"]'),"Unsafe attachment URL filtering missing");
assert(js.includes("function getNavigationState()")&&js.includes("window.addEventListener(\"popstate\"")&&js.includes("function navigateRoute(route,push=true)"),"Browser Back/Forward navigation controller missing");
assert(js.includes("function setOverlay(name,open)")&&js.includes("function syncNavigationUI()"),"Back-priority overlay history handling missing");
assert(js.includes("function saveDraft()")&&js.includes("function restoreDraft()")&&js.includes("sessionStorage.setItem(DRAFT_KEY"),"Unsent text/link draft persistence missing");
assert(js.includes("window.addEventListener(\"pagehide\",saveDraft)")&&js.includes("document.visibilityState===\"hidden\""),"Draft lifecycle save hooks missing");
assert(js.includes("function navigateRoute(route,push=true)")&&js.includes("if(nav.overlays.length){writeNavigationState({...nav,route,overlays:[]});syncNavigationUI();return}"),"Route changes must replace the transient overlay entry with the destination route");
assert(js.includes("restoreRouteFromHistory();restoreDraft()"),"Initial route and draft restoration missing");
const nativeBack=readFileSync("native-back.js","utf8");
assert(js.includes("function handleNativeAndroidBack(event,appPlugin)")&&js.includes("window.MOOLNativeBack={handle:handleNativeAndroidBack}")&&js.includes('window.confirm("Exit MOOL AI?")'),"App-side Android Back handler or safe root confirmation missing");
assert(js.indexOf("if(nav.overlays.length){")<js.indexOf('if(nav.route?.name!=="home")')&&js.indexOf('if(nav.route?.name!=="home")')<js.indexOf('if(window.confirm("Exit MOOL AI?"))'),"Android Back priority must close overlays, then return from routes, then confirm app exit");
assert(js.includes("if(event?.canGoBack)history.back()")&&js.includes("writeNavigationState({...nav,overlays:[]});syncNavigationUI()"),"Android Back must handle browser history and safely clear overlays when no history entry exists");
assert(js.includes("appPlugin?.exitApp?.()"),"Android root exit must safely handle a missing App plugin handle");
assert(nativeBack.includes('window.Capacitor?.getPlatform?.() === "android"')&&nativeBack.includes('import("@capacitor/core")')&&nativeBack.includes('import("@capacitor/app")')&&nativeBack.includes('App.addListener("backButton"')&&nativeBack.includes("handler(event, App)"),"Capacitor Android Back plugin bridge missing");

assert(js.includes("tool:selectedTool")&&js.includes("selectedTool=button.dataset.tool"),"Selected tool is not persisted with messages");
assert(js.includes("message.text.toLocaleLowerCase().includes(query)"),"History search must search message content as well as titles");
assert(js.includes("MAX_FILE_BYTES=100*1024*1024")&&js.includes("MAX_ATTACHMENTS=10"),"Attachment size/count limits missing");
assert(js.includes("item=item&&typeof item===\"object\"?item:{}"),"Malformed saved attachment records are not handled safely");
assert(html.includes('id="settingsDialog"')&&html.includes('id="clearHistoryButton"'),"Workspace settings controls missing");
assert(html.includes('id="profileMenuButton"')&&js.includes('$("#profileMenuButton").addEventListener("click",openSettings)'),"Profile overflow button must open workspace settings.");
assert(js.includes("function openSettings()")&&js.includes("dialog.showModal()")&&js.includes("dialog.close()"),"Settings open/close actions missing");
assert(js.includes('event.preventDefault();openSettings()'),"Settings link must transition without racing a pending Back event");
assert(js.includes('navigator.share')&&js.includes('navigator.clipboard?.writeText'),"Conversation share action has no working share/copy path");
assert(js.includes('.join("\\n\\n")')&&js.includes('"MOOL AI conversation: "+chat.title+"\\n\\n"+transcript'),"Shared conversation text must contain real line breaks, not literal backslash-n sequences");
assert(js.includes('function activateFeature(name)')&&js.includes('promptInput.value=prompts[name]'),"Feature navigation does not activate a usable composer task");
assert(js.includes('if(!window.confirm("Delete all chat history saved in this browser? This cannot be undone."))return'),"Clear history confirmation missing");
assert(js.includes('tool:typeof m.tool==="string"?m.tool:null'),"Selected tool is not restored from saved chat history");
assert(html.includes("20261202-audit1"),"Frontend cache version was not refreshed");
assert(js.includes('$("#newChatButton").addEventListener("click",startNewChat)')&&js.includes('$("#topNewChatButton").addEventListener("click",startNewChat)'),"Both New chat controls must be actionable");
for(const [id,handler] of [["sendButton","submitPrompt"],["menuToggle","openSidebar"],["closeSidebar","closeSidebar"],["profileMenuButton","openSettings"],["closeSettingsButton","closeSettings"],["clearHistoryButton","clearHistory"],["shareButton","navigator.share"],["modelSelect","change"],["toolsButton","toggleMenu"],["attachButton","toggleMenu"],["chooseFilesButton","fileInput.click()"],["addLinkButton","window.prompt"]]){
 assert(html.includes('id="'+id+'"')&&js.includes(handler),"Visible control #"+id+" is missing its expected action");
}
assert(js.includes('remove.addEventListener("click",()=>{chats=chats.filter')&&js.includes('open.addEventListener("click",()=>{navigateRoute'),"Dynamic chat history open/delete buttons must be actionable");
assert(js.includes('remove.addEventListener("click",()=>{selectedFiles.splice(index,1);renderAttachmentTray()})')&&js.includes('remove.addEventListener("click",()=>{selectedLinks.splice(index,1);saveDraft();renderAttachmentTray()})'),"Dynamic attachment remove buttons must update the draft");
assert(js.includes('button.addEventListener("click",()=>{selectedTool=button.dataset.tool')&&js.includes('link.addEventListener("click",event=>{event.preventDefault();activateFeature'),"Tool menu and feature library items must be actionable");
assert(html.includes("<summary>CREATE")&&html.includes("<summary>DISCOVER")&&html.includes("<summary>BUILD & ANALYZE")&&html.includes("<summary>LEARN & CONNECT"),"Native expandable tool categories are missing");


assert(/name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/.test(html),"Responsive viewport and safe-area support missing");
assert(/@media\(max-width:1050px\)/.test(css)&&/@media\(max-width:720px\)/.test(css)&&/@media\(max-width:380px\)/.test(css),"Required tablet, phone, and narrow-phone breakpoints missing");
assert(/@media\(max-height:700px\) and \(max-width:720px\)/.test(css),"Short-screen mobile layout fallback missing");
assert(/@media\(prefers-reduced-motion:reduce\)/.test(css),"Reduced-motion accessibility support missing");
assert(/\.sidebar\.open\{transform:translateX\(0\)\}/.test(css)&&/\.sidebar-backdrop\.show/.test(css),"Mobile off-canvas navigation or backdrop missing");
assert(/\.composer-zone\{width:100%\}/.test(css)&&/\.composer-footer\{display:flex/.test(css),"Responsive composer layout primitives missing");
assert(css.includes("env(safe-area-inset-top)")&&css.includes("env(safe-area-inset-bottom)")&&css.includes("env(safe-area-inset-left)")&&css.includes("env(safe-area-inset-right)"),"Mobile safe-area insets must be applied to edge-aligned UI");
assert(/\.settings-dialog\{[^}]*max-height:calc\(100dvh/.test(css)&&/\.settings-dialog\{[^}]*overflow:auto/.test(css),"Settings dialog must remain scrollable within short viewports");
assert(/styles\.css\?v=20261203-safearea1/.test(html),"Responsive safe-area stylesheet cache key missing");

const config=readFileSync("config.js","utf8");
assert(config.includes("window.MOOL_CONFIG")&&config.includes("apiBaseUrl"),"Public API configuration file missing");
assert(js.includes("function getApiEndpoint()")&&js.includes("function requestAssistantReply(chat,mode)"),"Frontend API client adapter missing");
assert(js.includes("function buildRequestMessages(chat,mode)")&&js.includes("MAX_API_REQUEST_BYTES=28*1024")&&js.includes("MAX_API_MESSAGES=40")&&js.includes("MAX_API_MESSAGE_CHARS=12000"),"Frontend API payload limits missing");
assert(html.includes('maxlength="12000"'),"Composer must cap individual messages to the API character limit");
assert(js.includes("body:JSON.stringify({mode,messages:requestMessages})"),"Frontend must send MOOL mode and chat messages to the API");
assert(js.includes('role:m.role==="assistant"?"assistant":"user"'),"Conversation role restoration missing");
assert(js.includes("File uploads and link reading are not connected yet"),"Unsupported attachments must not be silently sent or ignored");
assert(readFileSync("scripts/prepare-mobile.mjs","utf8").includes('"config.js"'),"Mobile preparation must copy the public API config");
assert(readFileSync("scripts/check-mobile-build.mjs","utf8").includes('"config.js"'),"Mobile asset verification must include public API config");
assert(css.includes(".message.assistant"),"Assistant replies need a distinct message style");
assert(html.includes('class="skip-link" href="#home"')&&css.includes(":where(a,button,input,textarea,select,summary,[tabindex]):focus-visible"),"Keyboard skip link and visible focus styles missing");
assert(css.includes("--space-1:4px")&&css.includes("--radius-xl:20px")&&css.includes("--focus-ring:"),"Shared design tokens missing");


assert(css.includes("height:100vh;height:100dvh;max-width:100%;min-width:0"),"Viewport fallback and horizontal sizing guard missing");
assert(css.includes(".top-new-chat{display:none}")&&css.includes(".model-badge{max-width:116px;min-width:0}"),"Narrow phones must avoid a crowded top bar while retaining sidebar New chat");
assert(css.includes(".composer-action{height:44px;min-height:44px")&&css.includes(".send-button{width:44px;height:44px"),"Mobile composer touch targets must be at least 44px");
assert(css.includes(".nav-item{min-height:44px}")&&css.includes(".tool-category>summary{min-height:44px}"),"Mobile navigation touch targets must be at least 44px");
assert(css.includes("overscroll-behavior:contain"),"Scrollable mobile panels must contain overscroll");
assert(html.includes("styles.css?v=20261220-mobile3c1"),"Mobile ergonomics stylesheet cache key missing");


assert(html.includes('aria-current="page"'),"Current navigation page must be exposed to assistive technology");
assert(/id="conversation" role="log" aria-label="Conversation messages" aria-live="polite" aria-relevant="additions" aria-atomic="false"/.test(html),"Conversation updates need a named, non-atomic live log");
assert(/id="settingsDialog" aria-labelledby="settingsTitle" aria-describedby="settingsDescription"/.test(html)&&html.includes('id="settingsDescription"'),"Settings dialog needs an accessible title and description");
assert(js.includes('node.setAttribute("aria-label",message.role==="assistant"?"Assistant message":"Your message")'),"Conversation entries need announced speaker context");
assert(css.includes("outline:3px solid var(--gold)")&&css.includes("@media(forced-colors:active)"),"Visible focus and forced-colors accessibility styles missing");
assert(css.includes(".profile-menu:focus-visible{outline:2px solid var(--gold)"),"Profile menu focus indicator must use a valid outline color");
assert(html.includes("app.js?v=20261220-a11y3d1")&&html.includes("styles.css?v=20261220-a11y3d1"),"Accessibility asset cache keys missing");

console.log("Static checks passed: "+ids.length+" unique IDs, "+anchors.length+" valid anchors, "+new Set(jsIds).size+" JS selectors resolved, 4 tools only in Tools menu, topbar New chat present, attachment picker and link flow present.");
