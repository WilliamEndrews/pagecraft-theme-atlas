import { Palette, Check, Info, RotateCcw } from "lucide-react";
import { themeColors, contrast, normalizeRatios, type ThemeName } from "@/lib/studio-model";
import { useStudio } from "./store";
import { Modal } from "./primitives";
import { EmailDocument } from "./email-canvas";
export function Laboratory({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const { document, edit } = useStudio();
  const p = document.palette;
  const c = themeColors[document.theme];
  const ratio = contrast(p.primary, c.onPrimary);
  const setTheme = (theme: ThemeName) => {
    const colors = themeColors[theme];
    edit({
      ...document,
      theme,
      palette: {
        ...p,
        primary: colors.primary,
        secondary: colors.background,
        detail: colors.detail,
      },
    });
  };
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Laboratório de cores"
      description="Experimente novas relações. A identidade oficial permanece preservada até a publicação explícita."
      wide
    >
      <div className="lab-layout">
        <div className="lab-controls">
          <div className="lab-eyebrow">
            <Palette size={15} />
            COR É UMA FORMA DE CONVERSAR
          </div>
          <h3>Um equilíbrio com a sua assinatura.</h3>
          <label className="stack-field">
            Tema oficial
            <select
              aria-label="Tema oficial"
              value={document.theme}
              onChange={(e) => setTheme(e.target.value as ThemeName)}
            >
              <option value="azul">Azul</option>
              <option value="creme">Creme</option>
              <option value="blueprint">Blueprint</option>
            </select>
          </label>
          <div className="lab-color-list">
            {(
              [
                { key: "primary", label: "Cor principal" },
                { key: "secondary", label: "Cor secundária" },
                { key: "detail", label: "Cor de detalhe" },
              ] as const
            ).map(({ key, label }, i) => (
              <div className="lab-color" key={key}>
                <label>
                  <input
                    aria-label={label}
                    type="color"
                    value={p[key]}
                    onChange={(e) =>
                      edit({ ...document, palette: { ...p, [key]: e.target.value } })
                    }
                  />
                  <span>
                    {label}
                    <small>{p[key].toUpperCase()}</small>
                  </span>
                </label>
                <label className="ratio-input">
                  <input
                    aria-label={`Presença ${label.toLowerCase()}`}
                    type="number"
                    min={0}
                    max={100}
                    value={p.ratios[i]}
                    onChange={(e) => {
                      const values: [number, number, number] = [...p.ratios];
                      values[i] = Math.max(0, Math.min(100, Number(e.target.value)));
                      edit({ ...document, palette: { ...p, ratios: values } });
                    }}
                  />
                  <span>%</span>
                </label>
              </div>
            ))}
          </div>
          <div className="ratio-bar">
            {(["primary", "secondary", "detail"] as const).map((key, i) => (
              <span key={key} style={{ background: p[key], flex: p.ratios[i] }} />
            ))}
          </div>
          <div className="preset-label">PROPORÇÕES SUGERIDAS</div>
          <div className="ratio-presets">
            {(
              [
                [55, 30, 15],
                [60, 25, 15],
                [50, 35, 15],
              ] as [number, number, number][]
            ).map((values) => (
              <button
                key={values.join()}
                className={p.ratios.join() === values.join() ? "selected" : ""}
                onClick={() => edit({ ...document, palette: { ...p, ratios: values } })}
              >
                {values.join(" / ")}
              </button>
            ))}
          </div>
          {p.ratios.reduce((a, b) => a + b) !== 100 && (
            <button
              className="text-action"
              onClick={() =>
                edit({ ...document, palette: { ...p, ratios: normalizeRatios(p.ratios) } })
              }
            >
              Normalizar para 100%
            </button>
          )}
          <div className={`contrast-indicator ${ratio >= 4.5 ? "good" : "warning"}`}>
            <span>{ratio >= 4.5 ? <Check size={15} /> : <Info size={15} />}Contraste do botão</span>
            <strong>{ratio.toFixed(2)}:1</strong>
            <small>
              {ratio >= 4.5
                ? "Atende WCAG AA para texto normal"
                : "Ajuste a cor principal para alcançar 4,5:1"}
            </small>
          </div>
          <p className="field-hint">
            As proporções orientam a presença visual das cores, não uma divisão literal de pixels.
            Alterações são rascunhos.
          </p>
          <button className="button secondary" onClick={() => setTheme(document.theme)}>
            <RotateCcw size={13} />
            Restaurar cores do tema
          </button>
        </div>
        <div className="lab-preview">
          <div className="preview-eyebrow">
            PRÉVIA EM TEMPO REAL<span>{document.theme.toUpperCase()}</span>
          </div>
          <div className="lab-scaled">
            <EmailDocument doc={document} preview />
          </div>
        </div>
      </div>
      <div className="modal-actions">
        <span>Somente neste protótipo. Sem envio de e-mails.</span>
        <button className="button primary" onClick={() => onOpenChange(false)}>
          Voltar à criação
        </button>
      </div>
    </Modal>
  );
}
