if (window.Capacitor?.getPlatform?.() === "android") {
  Promise.all([
    import("@capacitor/core"),
    import("@capacitor/app")
  ]).then(([{ Capacitor }, { App }]) => {
    if (Capacitor.getPlatform() !== "android") return;
    App.addListener("backButton", (event) => {
      const handler = window.MOOLNativeBack?.handle;
      if (typeof handler === "function") handler(event, App);
    }).catch(() => {
      const status = document.querySelector("#responseMessage");
      if (status) status.textContent = "Android navigation could not be initialized.";
    });
  }).catch(() => {
    const status = document.querySelector("#responseMessage");
    if (status) status.textContent = "Android navigation could not be initialized.";
  });
}
