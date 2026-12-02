import { Capacitor } from "@capacitor/core";
import { App } from "@capacitor/app";

if (Capacitor.getPlatform() === "android") {
  App.addListener("backButton", (event) => {
    const handler = window.MOOLNativeBack?.handle;
    if (typeof handler === "function") {
      handler(event, App);
    }
  }).catch(() => {
    const status = document.querySelector("#responseMessage");
    if (status) status.textContent = "Android navigation could not be initialized.";
  });
}
