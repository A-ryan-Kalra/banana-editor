import { create } from "zustand";
import { devtools } from "zustand/middleware";

type EditorState = {
  image: string | null;
  setImage: (imgeData: string) => void;
};
export const useEditorStore = create<EditorState>()(
  devtools((set) => ({
    image: null,
    setImage: (imgeData: string) => set(() => ({ image: imgeData })),
  })),
);
