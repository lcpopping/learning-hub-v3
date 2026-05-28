"use client";

import { useEffect } from "react";

export function useServiceWorker() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("/sw.js")
          .then((registration) => {
            console.log("SW registered:", registration.scope);
          })
          .catch((error) => {
            console.log("SW registration failed:", error);
          });
      });
    }
  }, []);
}

export function InstallPrompt() {
  useEffect(() => {
    let deferredPrompt: any;
    const handleInstallPrompt = (e: Event) => {
      e.preventDefault();
      deferredPrompt = e;
      // Show install button or prompt
      window.deferredPrompt = deferredPrompt;
    };

    window.addEventListener("beforeinstallprompt", handleInstallPrompt);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleInstallPrompt);
    };
  }, []);

  return null;
}

declare global {
  interface Window {
    deferredPrompt?: any;
  }
}