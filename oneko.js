// @description Adds a cute pixel cat (oneko) that chases your mouse cursor over Discord Phoenix
// @version 1.0.0
// @author Oneko (Sunbird Native Port)
// @platform windows-x86_64
// @permissions native

"use strict";

const DEFAULT_DLL_URL =
  "https://raw.githubusercontent.com/narkosplak/oneko-sunbird/main/oneko-windows-x86_64.dll";
const DLL_SHA256 = "c65882a8f1fcb873710c7baaf7023982518fa4ee617a338c51c2bc758ca68b59";

let libId = null;

function pushConfig() {
  if (libId == null || !phoenix.native) return;
  const speed = Math.max(1, Math.min(40, Number(settings.speed) || 10));
  const scale = Math.max(1, Math.min(3, Number(settings.scale) || 1));
  const onlyDiscord = settings.onlyOverDiscord ? 1 : 0;
  try {
    phoenix.native.call(libId, "oneko_configure", `speed=${speed};scale=${scale};only_discord=${onlyDiscord}`);
  } catch (err) {
    phoenix.log.warn("oneko_configure failed:", String(err));
  }
}

const settings = phoenix.settings.define({
  speed: {
    type: "number",
    title: "Cat speed",
    description: "Pixels per tick (default 10).",
    default: 10,
    onChange() {
      pushConfig();
    },
  },
  scale: {
    type: "select",
    title: "Cat size",
    description: "Pixel scale of the 32x32 cat sprite.",
    options: [
      { value: "1", label: "1x (32px)" },
      { value: "2", label: "2x (64px)" },
      { value: "3", label: "3x (96px)" },
    ],
    default: "1",
    onChange() {
      pushConfig();
    },
  },
  onlyOverDiscord: {
    type: "switch",
    title: "Only show over Discord",
    description: "Hide the cat when Discord Phoenix is not the active window.",
    default: true,
    onChange() {
      pushConfig();
    },
  },
  dllUrl: {
    type: "text",
    title: "Native DLL URL (HTTPS)",
    description: "Direct HTTPS URL to oneko-windows-x86_64.dll (must match the built-in SHA-256).",
    default: DEFAULT_DLL_URL,
  },
});

async function start() {
  if (!phoenix.native) {
    phoenix.log.info("Waiting for native permission approval in Sunbird settings.");
    return;
  }

  const url = String(settings.dllUrl || DEFAULT_DLL_URL).trim();
  if (!url.startsWith("https://")) {
    phoenix.log.error("DLL URL must start with https://");
    phoenix.ui.toast("oneko: DLL URL must be https://");
    return;
  }

  try {
    libId = await phoenix.native.load(url, DLL_SHA256);
    pushConfig();
    phoenix.log.info("oneko loaded successfully.");
  } catch (err) {
    phoenix.log.error("Failed to load oneko DLL:", String(err));
    phoenix.ui.toast("oneko failed to load — check Sunbird Console.");
  }
}

start();

phoenix.onUnload(() => {
  libId = null;
});
