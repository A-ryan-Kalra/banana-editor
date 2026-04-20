import { FileUIPart } from "ai";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

type EditorState = {
  image: string | null;
  prompt: string;
  history: string[];
  historyIndex: number;
  showHistory: boolean;
  isLoading: boolean;
  userFiles: FileUIPart[];
  setUserFiles: (files: FileUIPart[]) => void;
  setIsLoading: (loading: boolean) => void;
  setShowHistory: () => void;
  setHistoryIndex: (index: number) => void;
  setHistory: (history: string[]) => void;
  setImage: (imgeData: string) => void;
  generateEdit: () => Promise<void>;
  setPrompt: (prompt: string) => void;
  undo: () => void;
  redo: () => void;
  applyFilter: (prompt: string) => void;
};
export const useEditorStore = create<EditorState>()(
  devtools((set, get) => ({
    image: null,
    isLoading: false,
    userFiles: [],
    showHistory: true,
    history: [],
    historyIndex: 0,
    prompt: "",

    setUserFiles: (files: FileUIPart[]) => {
      return set({ userFiles: files });
    },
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
    setIsLoading: (loading: boolean) => {
      return set({ isLoading: loading });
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

    setHistoryIndex: (index: number) => {
      const state = get();
      return set({ historyIndex: index, image: state.history[index] });
    },

    setImage: (imageData: string) =>
      set(() => ({ image: imageData, history: [imageData] })),
    setHistory: (history: string[]) => set({ history }),
    generateEdit: async () => {
      const state = get();

      state.setIsLoading(true);

      try {
        const res = await fetch("/api/edit-image", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            imageBase64: state.image,
            prompt: state.prompt,
            userFiles: state.userFiles,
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
          isLoading: false,
        }));
      } catch (error) {
        state.setIsLoading(false);
        console.error(error);
      }
    },
    applyFilter: async (prompt: string) => {
      const finalPrompt = `
      ${prompt}
      TECHANICAL CONSTRAINTS:
      1. STRICTLY PRESERVE COMPOSITION: Do not change the subject's pose, the camera angle, or the placement.
      2. OUTPUT FORMAT: This is a style transfer. Keep the underlying structure of the image identical to the original, only chaning the texture, lighting, and colors to match the requested style.
      `;
      const state = get();

      state.setIsLoading(true);

      try {
        const res = await fetch("/api/edit-image", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            imageBase64: state.image,
            prompt: finalPrompt,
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
          isLoading: false,
        }));
      } catch (error) {
        state.setIsLoading(false);
        console.error(error);
      }
    },
    setPrompt: (prompt) => set(() => ({ prompt })),
  })),
);
