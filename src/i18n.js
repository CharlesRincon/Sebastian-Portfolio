import { useSyncExternalStore } from "react";

// English by default; the choice is saved under the same key the 3D desk uses (same origin), so it carries over.
let current = localStorage.getItem("lang") === "es" ? "es" : "en";
document.documentElement.lang = current;
const listeners = new Set();

export function setLang(lang) {
    current = lang;
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
    listeners.forEach((listener) => listener());
}

function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

// t() takes either a plain string (same in both languages) or { en, es }.
export function useLang() {
    const lang = useSyncExternalStore(subscribe, () => current);
    return { lang, t: (text) => (typeof text === "string" ? text : text[lang]) };
}
