import { create } from "zustand";
import { devtools } from "zustand/middleware";

type EditorState = {
  image: string | null;
  prompt: string;
  setImage: (imgeData: string) => void;
  generateEdit: () => Promise<void>;
  setPrompt: (prompt: string) => void;
};
export const useEditorStore = create<EditorState>()(
  devtools((set, get) => ({
    image: null,
    prompt: "",
    setImage: (imgeData: string) => set(() => ({ image: imgeData })),
    generateEdit: async () => {
      const state = get();
      console.log("Sending image and prompt to server...");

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
      console.log("data", data);
    },
    setPrompt: (prompt) => set(() => ({ prompt })),
  })),
);
