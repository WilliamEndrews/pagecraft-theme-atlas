import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  PanelRightClose,
  Type,
  SlidersHorizontal,
  Eye,
  Copy,
  Trash2,
  ArrowUp,
  ArrowDown,
  Link2,
  Info,
} from "lucide-react";
import { type Block, moveBlock, spectrum, validLink, themeColors } from "@/lib/studio-model";
import { useStudio } from "./store";
import { Section, Tool } from "./primitives";
import { blockIcons } from "./explorer";
function Numeric({
  label,
  value,
  onChange,
  min = 0,
  max = 200,
  suffix = "px",
  step = 1,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  suffix?: string;
  step?: number;
}) {
  return (
    <label className="numeric-field">
      <span>{label}</span>
      <div>
        <input
          type="number"
          aria-label={label}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Math.max(min, Math.min(max, Number(e.target.value))))}
        />
        <small>{suffix}</small>
      </div>
    </label>
  );
}
function Color({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (s: string) => void;
}) {
  return (
    <label className="color-field">
      <span>{label}</span>
      <div>
        <input
          type="color"
          aria-label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <span>{value.toUpperCase()}</span>
      </div>
    </label>
  );
}
export function Inspector({
  selected,
  onClose,
  onSelect,
}: {
  selected: string | null;
  onClose: () => void;
  onSelect: (s: string) => void;
}) {
  const { document, patchBlock, edit } = useStudio();
  const block = document.blocks.find((b) => b.id === selected);
  const c = themeColors[document.theme];
  const patch = (p: Partial<Block>) => block && patchBlock(block.id, p);
  const index = document.blocks.findIndex((b) => b.id === selected);
  const Icon = block ? (blockIcons[block.kind] ?? Type) : SlidersHorizontal;
  return (
    <aside className="inspector panel" aria-label="Propriedades do componente">
      <div className="panel-title">
        <span>Propriedades</span>
        <Tool label="Recolher painel direito" onClick={onClose}>
          <PanelRightClose size={16} />
        </Tool>
      </div>
      {!block ? (
        <div className="inspector-empty">
          <SlidersHorizontal size={28} />
          <h3>Sua criação, nos detalhes.</h3>
          <p>Selecione um componente na composição para ajustar suas propriedades.</p>
          <div className="document-properties">
            <label>
              Nome do modelo
              <input
                aria-label="Nome do modelo"
                value={document.name}
                onChange={(e) => edit({ ...document, name: e.target.value })}
              />
            </label>
            <span>
              {document.blocks.length} blocos · v{document.version}
            </span>
          </div>
        </div>
      ) : (
        <>
          <div className="inspector-selected">
            <span className="selected-icon">
              <Icon size={18} />
            </span>
            <div>
              <h3>{block.name}</h3>
              <span>Componente selecionado</span>
            </div>
            <span className="selection-indicator" />
          </div>
          <div className="inspector-tabs">
            <span className="selected">
              <SlidersHorizontal size={13} />
              Design
            </span>
            <span>
              <Type size={13} />
              Conteúdo e estilo
            </span>
          </div>
          <div className="inspector-scroll">
            <Section title="Conteúdo">
              {!["divider", "graphic", "emblem"].includes(block.kind) && (
                <>
                  <label className="stack-field">
                    {block.kind === "button" || block.kind === "secondary"
                      ? "Rótulo do botão"
                      : block.kind === "editorial" || block.kind === "title"
                        ? "Título"
                        : "Texto"}
                    <textarea
                      aria-label="Texto do componente"
                      value={block.text}
                      rows={block.kind === "editorial" ? 3 : 2}
                      onChange={(e) => patch({ text: e.target.value })}
                    />
                  </label>
                  {[
                    "header",
                    "signature",
                    "editorial",
                    "footer",
                    "info",
                    "columns",
                    "support",
                    "security",
                  ].includes(block.kind) && (
                    <label className="stack-field">
                      Texto complementar
                      <textarea
                        aria-label="Texto complementar"
                        value={block.subtext}
                        rows={3}
                        onChange={(e) => patch({ subtext: e.target.value })}
                      />
                    </label>
                  )}
                </>
              )}
              {block.kind === "invite" &&
                (["team", "inviter", "access", "expires"] as const).map((key) => (
                  <label className="stack-field" key={key}>
                    {
                      {
                        team: "Equipe",
                        inviter: "Convidado por",
                        access: "Acesso",
                        expires: "Válido até",
                      }[key]
                    }
                    <input
                      aria-label={
                        {
                          team: "Equipe do convite",
                          inviter: "Convidado por",
                          access: "Acesso",
                          expires: "Válido até",
                        }[key]
                      }
                      value={block.fields[key]}
                      onChange={(e) =>
                        patch({ fields: { ...block.fields, [key]: e.target.value } })
                      }
                    />
                  </label>
                ))}
              {(block.kind === "button" ||
                block.kind === "secondary" ||
                block.kind === "support") && (
                <>
                  <label className="stack-field">
                    Link de destino
                    <div className="link-input">
                      <Link2 size={13} />
                      <input
                        aria-label="Link de destino"
                        value={block.link}
                        onChange={(e) => patch({ link: e.target.value })}
                      />
                    </div>
                  </label>
                  {!validLink(block.link) && (
                    <p className="field-error">
                      Use https://, mailto: ou uma variável como {"{{invite_url}}"}.
                    </p>
                  )}
                  <p className="field-hint">
                    Variáveis são demonstrativas; nenhum convite é enviado.
                  </p>
                </>
              )}
              {block.kind === "emblem" && (
                <label className="stack-field">
                  Texto alternativo
                  <input
                    aria-label="Texto alternativo"
                    value={block.alt}
                    onChange={(e) => patch({ alt: e.target.value })}
                  />
                  <span className="field-hint">
                    Assinatura oficial em PNG. Proporções e cores preservadas.
                  </span>
                </label>
              )}
            </Section>
            {!["divider", "graphic", "emblem"].includes(block.kind) && (
              <Section title="Tipografia">
                <label className="stack-field">
                  Família tipográfica
                  <select
                    aria-label="Família tipográfica"
                    value={block.font}
                    onChange={(e) => patch({ font: e.target.value })}
                  >
                    <option>Arial</option>
                    <option>Georgia</option>
                    <option>Verdana</option>
                    <option>Tahoma</option>
                    <option>Times New Roman</option>
                    <option>Trebuchet MS</option>
                  </select>
                </label>
                <div className="field-row">
                  <Numeric
                    label="Tamanho"
                    value={block.size}
                    min={10}
                    max={64}
                    onChange={(size) => patch({ size })}
                  />
                  <label className="numeric-field">
                    <span>Peso</span>
                    <select
                      aria-label="Peso tipográfico"
                      value={block.weight}
                      onChange={(e) => patch({ weight: Number(e.target.value) })}
                    >
                      <option value={400}>Regular</option>
                      <option value={500}>Medium</option>
                      <option value={600}>Semibold</option>
                      <option value={700}>Bold</option>
                    </select>
                  </label>
                </div>
                <div className="style-row">
                  <div className="segmented">
                    <Tool
                      label="Negrito"
                      active={block.weight >= 600}
                      onClick={() => patch({ weight: block.weight >= 600 ? 400 : 700 })}
                    >
                      <Bold size={15} />
                    </Tool>
                    <Tool
                      label="Itálico"
                      active={block.italic}
                      onClick={() => patch({ italic: !block.italic })}
                    >
                      <Italic size={15} />
                    </Tool>
                  </div>
                  <div className="segmented">
                    {(
                      [
                        { value: "left", icon: AlignLeft, label: "Alinhar à esquerda" },
                        { value: "center", icon: AlignCenter, label: "Centralizar" },
                        { value: "right", icon: AlignRight, label: "Alinhar à direita" },
                      ] as const
                    ).map(({ value, icon: I, label }) => (
                      <Tool
                        key={value}
                        label={label}
                        active={block.align === value}
                        onClick={() => patch({ align: value })}
                      >
                        <I size={15} />
                      </Tool>
                    ))}
                  </div>
                </div>
                <Color
                  label="Cor do texto"
                  value={block.color || c.text}
                  onChange={(color) => patch({ color })}
                />
                <div className="field-row">
                  <Numeric
                    label="Altura de linha"
                    value={block.lineHeight}
                    min={1}
                    max={2.5}
                    step={0.05}
                    suffix="×"
                    onChange={(lineHeight) => patch({ lineHeight })}
                  />
                  <Numeric
                    label="Entre letras"
                    value={block.letterSpacing}
                    min={-2}
                    max={8}
                    step={0.1}
                    onChange={(letterSpacing) => patch({ letterSpacing })}
                  />
                </div>
                <p className="field-hint">
                  <Info size={12} />
                  Fontes seguras para e-mail. Fraunces e DM Sans pertencem apenas ao estúdio.
                </p>
              </Section>
            )}
            <Section title="Aparência">
              <Color
                label="Fundo"
                value={
                  block.background ||
                  (["invite", "info"].includes(block.kind) ? document.palette.secondary : c.surface)
                }
                onChange={(background) => patch({ background })}
              />
              <div className="brand-swatches">
                {[c.surface, c.soft, c.primary, c.detail, ...spectrum].map((color, i) => (
                  <button
                    key={i}
                    style={{ background: color }}
                    aria-label={`Aplicar cor ${color}`}
                    title={color}
                    onClick={() => patch({ background: color })}
                  />
                ))}
              </div>
              <button
                className="text-action"
                onClick={() => patch({ background: "", color: "", borderColor: "" })}
              >
                Usar cores do tema
              </button>
              <Color
                label="Cor da borda"
                value={block.borderColor || c.border}
                onChange={(borderColor) => patch({ borderColor })}
              />
              <div className="field-row">
                <Numeric
                  label="Espessura"
                  value={block.border}
                  max={8}
                  onChange={(border) => patch({ border })}
                />
                <Numeric
                  label="Raio"
                  value={block.radius}
                  max={32}
                  onChange={(radius) => patch({ radius })}
                />
              </div>
              <Numeric
                label="Opacidade"
                value={block.opacity}
                min={20}
                max={100}
                suffix="%"
                onChange={(opacity) => patch({ opacity })}
              />
            </Section>
            <Section title="Layout e espaçamento">
              <div className="field-row">
                <Numeric
                  label="Largura"
                  value={block.width}
                  min={30}
                  max={100}
                  suffix="%"
                  onChange={(width) => patch({ width })}
                />
                <Numeric
                  label="Largura máxima"
                  value={block.maxWidth}
                  min={100}
                  max={600}
                  onChange={(maxWidth) => patch({ maxWidth })}
                />
              </div>
              {block.kind === "columns" && (
                <Numeric
                  label="Colunas"
                  value={block.columns}
                  min={2}
                  max={3}
                  suffix=""
                  onChange={(columns) => patch({ columns })}
                />
              )}
              <div className="spacing-diagram">
                <span>Margem</span>
                <div>
                  <span>Padding</span>
                  <div>CONTEÚDO</div>
                </div>
              </div>
              <div className="field-row">
                <Numeric
                  label="Margem"
                  value={block.margin}
                  max={40}
                  onChange={(margin) => patch({ margin })}
                />
                <Numeric
                  label="Padding"
                  value={block.padding}
                  max={64}
                  onChange={(padding) => patch({ padding })}
                />
              </div>
              <Numeric
                label="Espaço abaixo"
                value={block.gap}
                max={80}
                onChange={(gap) => patch({ gap })}
              />
              <div className="spacing-presets">
                {[0, 8, 16, 24, 32].map((n) => (
                  <button key={n} onClick={() => patch({ padding: n })}>
                    {n}
                  </button>
                ))}
              </div>
              <div className="reorder-controls">
                <button
                  disabled={index === 0}
                  onClick={() =>
                    edit({ ...document, blocks: moveBlock(document.blocks, block.id, index - 1) })
                  }
                >
                  <ArrowUp size={13} />
                  Subir
                </button>
                <span>
                  {index + 1} de {document.blocks.length}
                </span>
                <button
                  disabled={index === document.blocks.length - 1}
                  onClick={() =>
                    edit({ ...document, blocks: moveBlock(document.blocks, block.id, index + 1) })
                  }
                >
                  <ArrowDown size={13} />
                  Descer
                </button>
              </div>
            </Section>
            <Section title="Avançado" defaultOpen={false}>
              <label className="visibility-field">
                <Eye size={14} />
                Visível no e-mail
                <input
                  aria-label="Visível no e-mail"
                  type="checkbox"
                  checked={block.visible}
                  onChange={(e) => patch({ visible: e.target.checked })}
                />
              </label>
              <p className="field-hint">
                Opacidade e bordas arredondadas podem variar entre clientes. Sem sobreposição ou
                posição livre.
              </p>
            </Section>
          </div>
          <div className="inspector-footer">
            <button
              onClick={() => {
                const b = { ...block, id: crypto.randomUUID() };
                const blocks = [...document.blocks];
                blocks.splice(index + 1, 0, b);
                edit({ ...document, blocks });
                onSelect(b.id);
              }}
            >
              <Copy size={13} />
              Duplicar
            </button>
            <Tool
              label="Excluir componente"
              onClick={() =>
                edit({ ...document, blocks: document.blocks.filter((b) => b.id !== block.id) })
              }
            >
              <Trash2 size={14} />
            </Tool>
          </div>
        </>
      )}
    </aside>
  );
}
