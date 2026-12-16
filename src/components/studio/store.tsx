import { createContext, useContext, useReducer, type ReactNode } from "react";
import {
  initialState,
  studioReducer,
  type StudioState,
  type Action,
  type StudioDocument,
  type Block,
} from "@/lib/studio-model";
const Context = createContext<{ state: StudioState; dispatch: React.Dispatch<Action> } | null>(
  null,
);
export function StudioProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(studioReducer, undefined, initialState);
  return <Context.Provider value={{ state, dispatch }}>{children}</Context.Provider>;
}
export function useStudio() {
  const context = useContext(Context);
  if (!context) throw new Error("O estúdio precisa estar dentro do provider de sessão.");
  const { state, dispatch } = context;
  const history = state.documents[state.active]!;
  const document = history.present;
  const edit = (next: StudioDocument) => dispatch({ type: "edit", document: next });
  const patchBlock = (id: string, patch: Partial<Block>) =>
    edit({
      ...document,
      blocks: document.blocks.map((b) => (b.id === id ? { ...b, ...patch } : b)),
    });
  return { state, dispatch, history, document, edit, patchBlock };
}
