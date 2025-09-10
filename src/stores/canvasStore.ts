import { create } from "zustand";
import { CanvasState } from "@/util/types";
import { persist, createJSONStorage } from "zustand/middleware";

export const useCanvasStore = create<CanvasState>()(
  persist(
    (set, get) => ({
      strokes: [],
      undoneStrokes: [],
      currentTool: "pencil",
      currentColor: "#000000",
      pencilThickness: 4,
      eraserThickness: 20,
      addStroke: (stroke) =>
        set((state) => ({
          strokes: [...state.strokes, stroke],
          undoneStrokes: [], // clear redo history when new stroke is added
        })),

      undo: () =>
        set((state) => {
          if (state.strokes.length === 0) return state;
          const newStrokes = [...state.strokes];
          const undone = newStrokes.pop()!;
          return {
            strokes: newStrokes,
            undoneStrokes: [...state.undoneStrokes, undone],
          };
        }),

      redo: () =>
        set((state) => {
          if (state.undoneStrokes.length === 0) return state;
          const newUndone = [...state.undoneStrokes];
          const redone = newUndone.pop()!;
          return {
            strokes: [...state.strokes, redone],
            undoneStrokes: newUndone,
          };
        }),

      clear: () => set({ strokes: [], undoneStrokes: [] }),

      setCurrentTool: (tool: string) => set({ currentTool: tool }),
      setCurrentColor: (color: string) => set({ currentColor: color }),
      setPencilThickness: (thickness: number) =>
        set({ pencilThickness: thickness }),
      setEraserThickness: (thickness: number) =>
        set({ eraserThickness: thickness }),
    }),
    {
      name: "canvas-store",
      // storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    },
  ),
);
