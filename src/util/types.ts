/* Tool Buttons Types */

import { LucideIcon } from "lucide-react";
import type { Session, User } from "@supabase/supabase-js";
import { loginSchemaType } from "@/lib/schemas";

export type FormProps = {
  onSubmit: (data: loginSchemaType) => void;
}

export type SetIsLoadingProps = {
  setIsLoading: (isLoading: boolean) => void;
}

export enum ToolMap {
  "pencil",
  "eraser",
}

export type Tool = {
  name: string;
  icon: LucideIcon;
  onClick?: () => void;
};

export type ToolButtonsProps = {
  tools: Tool[];
};

export type Stroke = {
  points: { x: number; y: number }[];
  color: string;
  thickness: number;
};
export type CanvasState = {
  strokes: Stroke[];
  undoneStrokes: Stroke[];
  currentTool: string;
  currentColor: string;
  pencilThickness: number;
  eraserThickness: number;

  addStroke: (stroke: Stroke) => void;
  undo: () => void;
  redo: () => void;
  clear: () => void;
  setCurrentTool: (currentTool: string) => void;
  setCurrentColor: (color: string) => void;

  setPencilThickness: (thickness: number) => void;
  setEraserThickness: (thickness: number) => void;
};

export interface AuthState {
  session: Session | null;
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setAuth: (session: Session | null) => void;
  clearAuth: () => void;
}