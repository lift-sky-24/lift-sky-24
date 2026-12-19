// Tiny event bus so any client component can show the global toast: toast("Saved")
export const TOAST_EVENT = "ls24:toast";

export function toast(message) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: message }));
}
