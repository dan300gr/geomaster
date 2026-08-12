"use client";

import { useSyncExternalStore } from "react";
import { STORAGE_EVENT } from "@/lib/storage";

function subscribe(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

export function useLocalStorageValue(key: string): string | null {
  return useSyncExternalStore(subscribe, () => window.localStorage.getItem(key), () => null);
}

export function useMounted(): boolean {
  return useSyncExternalStore(() => () => undefined, () => true, () => false);
}
