import { describe, it, expect } from "vitest";
import {
  initialState,
  studioReducer,
  moveBlock,
  normalizeRatios,
  validLink,
  contrast,
} from "@/lib/studio-model";
describe("Regras do estúdio", () => {
  it("desfaz e refaz edição de conteúdo", () => {
    let s = initialState();
    const original = s.documents[s.active]!.present;
    s = studioReducer(s, { type: "edit", document: { ...original, name: "Novo título" } });
    s = studioReducer(s, { type: "undo" });
    expect(s.documents[s.active]!.present.name).toBe("Convite de equipe");
    s = studioReducer(s, { type: "redo" });
    expect(s.documents[s.active]!.present.name).toBe("Novo título");
  });
  it("nova operação limpa o futuro", () => {
    let s = initialState();
    const d = s.documents[s.active]!.present;
    s = studioReducer(s, { type: "edit", document: { ...d, name: "A" } });
    s = studioReducer(s, { type: "undo" });
    s = studioReducer(s, { type: "edit", document: { ...d, name: "B" } });
    expect(s.documents[s.active]!.future).toHaveLength(0);
  });
  it("publicar cria snapshot e editar publicação gera nova versão sem sobrescrever", () => {
    let s = initialState();
    s = studioReducer(s, { type: "publish" });
    const published = s.versions[0]!.document;
    expect(published.version).toBe(2);
    expect(published.status).toBe("Publicado");
    s = studioReducer(s, {
      type: "edit",
      document: { ...s.documents[s.active]!.present, name: "Alterado" },
    });
    expect(s.documents[s.active]!.present.version).toBe(3);
    expect(s.documents[s.active]!.present.status).toBe("Rascunho");
    expect(s.versions[0]!.document.name).toBe("Convite de equipe");
  });
  it("editar revisão retorna ao rascunho", () => {
    let s = initialState();
    s = studioReducer(s, { type: "review" });
    s = studioReducer(s, {
      type: "edit",
      document: { ...s.documents[s.active]!.present, name: "A" },
    });
    expect(s.documents[s.active]!.present.status).toBe("Rascunho");
  });
  it("reordenação mantém blocos únicos e ordem semântica", () => {
    const blocks = initialState().documents["equipe-0"]!.present.blocks;
    const moved = moveBlock(blocks, blocks[0]!.id, 3);
    expect(moved[3]!.id).toBe(blocks[0]!.id);
    expect(new Set(moved.map((b) => b.id)).size).toBe(blocks.length);
  });
  it("proporções são normalizadas para 100 e vazias recuperam preset", () => {
    expect(normalizeRatios([60, 25, 15])).toEqual([60, 25, 15]);
    expect(normalizeRatios([0, 0, 0])).toEqual([55, 30, 15]);
    expect(normalizeRatios([80, 80, 40]).reduce((a, b) => a + b)).toBe(100);
  });
  it("não permite links de script", () => {
    expect(validLink("javascript:alert(1)")).toBe(false);
    expect(validLink("{{invite_url}}")).toBe(true);
    expect(validLink("https://example.org")).toBe(true);
  });
  it("calcula contraste WCAG", () => {
    expect(contrast("#ffffff", "#000000")).toBe(21);
    expect(contrast("#225f99", "#ffffff")).toBeGreaterThan(4.5);
  });
});
