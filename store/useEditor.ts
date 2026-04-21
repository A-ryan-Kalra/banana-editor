import { ToolType } from "@/lib/constants";
import { FileUIPart } from "ai";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

type EditorState = {
  image: string | null;
  prompt: string;
  history: string[];
  historyIndex: number;
  brushSize: number;
  setBrushSize: (size: number) => void;
  showHistory: boolean;
  isLoading: boolean;
  mask: string | null;
  userFiles: FileUIPart[];
  selectedTool: ToolType;
  setMask: (mask: string) => void;
  setSelectedTool: (tool: ToolType) => void;
  setUserFiles: (files: FileUIPart[]) => void;
  setIsLoading: (loading: boolean) => void;
  setShowHistory: () => void;
  setHistoryIndex: (index: number) => void;
  setHistory: (history: string[]) => void;
  setImage: (imgeData: string) => void;
  generateEdit: (payload: {
    prompt: string;
    userFiles?: FileUIPart[];
    aspectRatio?: string;
  }) => Promise<void>;
  setPrompt: (prompt: string) => void;
  undo: () => void;
  redo: () => void;
  applyFilter: (prompt: string) => void;
  applyExpansion: (aspectRatio: string) => void;
};

export const useEditorStore = create<EditorState>()(
  devtools((set, get) => ({
    image: null,
    isLoading: false,
    setMask: (mask) => set({ mask }),
    selectedTool: ToolType.MOVE,
    setSelectedTool: (tool: ToolType) => {
      set({ selectedTool: tool });
    },
    brushSize: 20,
    setBrushSize: (size) => set({ brushSize: size }),
    userFiles: [],
    showHistory: true,
    history: [],
    historyIndex: 0,
    prompt: "",
    applyExpansion: async (aspectRatio: string) => {
      const state = get();
      if (!state.image) return;

      const baseInstruction = `High-fidelity outpainting. Analyze the visual context of the original image and seamlessly extend the scenery into the empty areas. Ensure the person's face and features remain completely unchanged.
      `;

      const techanicalConstraint = `Strictly maintain the continuity of existing lines, horizon, textures, lighting, and
perspective. The transition must be invisible. Do not alter the style or content of the original center image.`;

      const userContext = state.prompt
        ? `Additional context/subject for extension: ${state.prompt}`
        : ``;
      const finalPrompt = `${baseInstruction} ${techanicalConstraint} ${userContext}`;

      state.generateEdit({ prompt: finalPrompt, aspectRatio });
    },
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
    generateEdit: async (props) => {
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
            ...props,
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
      state.generateEdit({
        prompt: finalPrompt,
        // userFiles: state.image as string,
      });
    },
    setPrompt: (prompt) => set(() => ({ prompt })),
  })),
);
