type ActionButtonsProps = {
  onCopyEmbed: () => void;
  onCopyHtml: () => void;
  onDownloadSvg: () => void;
  feedback: string | null;
};

export function ActionButtons({
  onCopyEmbed,
  onCopyHtml,
  onDownloadSvg,
  feedback
}: ActionButtonsProps) {
  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={onCopyEmbed}
          className="rounded-[22px] bg-ink-950 px-4 py-3 text-sm font-medium text-white transition hover:bg-ink-900"
        >
          Copy embed snippet
        </button>
        <button
          type="button"
          onClick={onCopyHtml}
          className="rounded-[22px] border border-black/10 bg-white/70 px-4 py-3 text-sm font-medium text-ink-950 transition hover:bg-white"
        >
          Copy static HTML
        </button>
        <button
          type="button"
          onClick={onDownloadSvg}
          className="rounded-[22px] border border-black/10 bg-white/70 px-4 py-3 text-sm font-medium text-ink-950 transition hover:bg-white"
        >
          Download SVG
        </button>
      </div>
      <p className="min-h-5 text-xs text-ink-600">{feedback ?? "Static HTML, SVG, and a future-ready embed snippet all reflect the current preview."}</p>
    </div>
  );
}
