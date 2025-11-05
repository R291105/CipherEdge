import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("CipherEdge-theme") || "forest",
  setTheme: (theme) => {
    localStorage.setItem("CipherEdge-theme", theme);
    set({ theme });
  },
}));
