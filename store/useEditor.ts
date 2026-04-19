import { create } from "zustand";
import { devtools } from "zustand/middleware";

type EditorState = {
  image: string | null;
  prompt: string;
  history: string[];
  historyIndex: number;
  showHistory: boolean;
  setShowHistory: () => void;
  setHistoryIndex: (index: number) => void;
  setHistory: (history: string[]) => void;
  setImage: (imgeData: string) => void;
  generateEdit: () => Promise<void>;
  setPrompt: (prompt: string) => void;
  undo: () => void;
  redo: () => void;
};
export const useEditorStore = create<EditorState>()(
  devtools((set, get) => ({
    image: null,
    showHistory: false,
    history: [],
    setShowHistory: () => {
      const state = get();
      set({ showHistory: !state.showHistory });
    },
    undo: () => {
      const state = get();
      if (state.historyIndex > 0) {
        const newIndex = state.historyIndex - 1;
        set({
          historyIndex: newIndex,
          image: state.history[newIndex],
        });
      }
    },
    redo: () => {
      const state = get();
      if (state.historyIndex < state.history.length - 1) {
        const newIndex = state.historyIndex + 1;
        set({
          historyIndex: newIndex,
          image: state.history[newIndex],
        });
      }
    },
    historyIndex: 0,
    setHistoryIndex: (index: number) => {
      const state = get();
      return set({ historyIndex: index, image: state.history[index] });
    },
    prompt: "",
    setImage: (imageData: string) =>
      set(() => ({ image: imageData, history: [imageData] })),
    setHistory: (history: string[]) => set({ history }),
    generateEdit: async () => {
      const state = get();

      const res = await fetch("/api/edit-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imageBase64: state.image,
          prompt: state.prompt,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to generate.");
      }
      const data = await res.json();
      const clonedHistory = [...state.history, data.result];
      set(() => ({
        image: data.result,
        history: clonedHistory,
        historyIndex: clonedHistory.length - 1,
      }));
    },
    setPrompt: (prompt) => set(() => ({ prompt })),
  })),
);
