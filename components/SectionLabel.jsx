export default function SectionLabel({ index, children, light = false }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${light ? 'text-concrete/60' : 'text-ink/55'}`}>
      <span className="text-accent">({index})</span>
      <span className={`h-px w-10 ${light ? 'bg-concrete/30' : 'bg-ink/25'}`} />
      {children}
    </p>
  );
}
