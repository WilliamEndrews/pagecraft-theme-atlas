import { useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import * as Tooltip from "@radix-ui/react-tooltip";
import * as Dialog from "@radix-ui/react-dialog";
import { X, ChevronDown, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import officialLogo from "@/assets/mesa-criativa-logo.asset.json";
export function OfficialLogo({
  className = "",
  alt = "Mesa Criativa — assinatura oficial",
  priority = false,
}: {
  className?: string;
  alt?: string;
  priority?: boolean;
}) {
  return (
    <span className={`official-logo ${className}`}>
      <img
        src={officialLogo.url}
        alt={alt}
        width={2172}
        height={724}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </span>
  );
}
export function Tool({
  label,
  children,
  active = false,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; active?: boolean }) {
  return (
    <Tooltip.Provider delayDuration={300}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <button
            aria-label={label}
            className={`tool ${active ? "active" : ""} ${className}`}
            {...props}
          >
            {children}
          </button>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content className="tip" sideOffset={7}>
            {label}
            <Tooltip.Arrow className="tip-arrow" />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}
export function Spectrum({ className = "" }: { className?: string }) {
  return (
    <span className={`spectrum ${className}`} aria-label="Espectro institucional de sete cores">
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}
export function Section({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details className="inspector-section" open={defaultOpen}>
      <summary>
        {title}
        <ChevronDown size={14} />
      </summary>
      <div className="section-body">{children}</div>
    </details>
  );
}
export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  wide = false,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  title: string;
  description: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="modal-overlay" />
        <Dialog.Content className={`modal ${wide ? "wide" : ""}`}>
          <Dialog.Title>{title}</Dialog.Title>
          <Dialog.Description>{description}</Dialog.Description>
          <Dialog.Close asChild>
            <button className="tool modal-close" aria-label="Fechar janela">
              <X size={18} />
            </button>
          </Dialog.Close>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
export const navItems = [
  { to: "/" as const, label: "Estúdio" },
  { to: "/catalogo" as const, label: "Modelos" },
  { to: "/identidades" as const, label: "Identidades" },
  { to: "/componentes" as const, label: "Componentes" },
  { to: "/finalidades" as const, label: "Finalidades" },
  { to: "/historico" as const, label: "Histórico" },
];
export function AppHeader() {
  const [guide, setGuide] = useState(false);
  return (
    <>
      <header className="app-header">
        <Link to="/" className="brand">
          <OfficialLogo className="header-official-logo" priority />
          <span className="brand-rule" />
          <span className="brand-product">
            The Table Listen<span>ESTÚDIO VISUAL DE COMUNICAÇÃO</span>
          </span>
        </Link>
        <div className="header-right">
          <span className="demo-label">
            <span />
            Ambiente demonstrativo
          </span>
          <button onClick={() => setGuide(true)} className="help-link">
            Guia do estúdio <ArrowUpRight size={13} />
          </button>
          <span className="avatar" title="Perfil demonstrativo">
            GF
          </span>
        </div>
      </header>
      <nav className="app-nav" aria-label="Navegação principal">
        <div className="nav-links">
          {navItems.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "nav-link selected" }}
              className="nav-link"
            >
              {n.label}
            </Link>
          ))}
        </div>
        <span className="nav-caption">Toda boa construção começa à mesa.</span>
      </nav>
      <Modal
        open={guide}
        onOpenChange={setGuide}
        title="Seu lugar para criar."
        description="Um guia rápido para explorar o Estúdio Visual de Comunicação."
      >
        <div className="guide-content">
          <h3>Da ideia à composição</h3>
          <p>
            Selecione um bloco na mensagem e ajuste conteúdo, tipografia, cores e espaçamento no
            painel de propriedades. Insira componentes pela biblioteca e reordene pela estrutura ou
            pelas setas do bloco.
          </p>
          <h3>Experimente com confiança</h3>
          <p>
            Ctrl/Cmd + Z desfaz; Ctrl/Cmd + Shift + Z refaz. Ctrl/Cmd + K abre a busca. A prévia
            remove os controles e permite revisar desktop, tablet e celular.
          </p>
          <h3>Publique uma versão, não uma mensagem</h3>
          <p>
            Enviar para revisão e publicar são ações demonstrativas. Publicar preserva uma versão;
            editar depois cria um novo rascunho. Nenhum e-mail é enviado.
          </p>
          <h3>Uma sessão de criação</h3>
          <p>
            Os rascunhos acompanham sua navegação nesta sessão. Recarregar restaura os modelos
            demonstrativos. Consulte HANDOFF.md no projeto para as regras e a adaptação ao Hub.
          </p>
        </div>
        <div className="modal-actions">
          <button className="button primary" onClick={() => setGuide(false)}>
            Começar a criar
          </button>
        </div>
      </Modal>
    </>
  );
}
