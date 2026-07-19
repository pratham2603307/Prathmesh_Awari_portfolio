export default function SheetHeading({ number, title, note }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-12 border-b border-line-dim/40 pb-4 select-none">
      <div className="flex items-baseline gap-3">
        <h2 className="font-display text-xl sm:text-2xl font-bold tracking-wider text-paper uppercase">
          {title}
        </h2>
      </div>
      {note && (
        <span className="font-mono text-xs text-amber/80 sm:ml-4">
          {note}
        </span>
      )}
    </div>
  );
}
