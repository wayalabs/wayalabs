type Props = {
  eyebrow: string;
  title: string;
  sections: { heading: string; body: string }[];
};

export function LegalPage({ eyebrow, title, sections }: Props) {
  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-4">
          {eyebrow}
        </p>
        <h1 className="text-4xl font-bold tracking-tight mb-8">{title}</h1>
        <div className="space-y-8 text-sm leading-relaxed text-[var(--muted)]">
          {sections.map(({ heading, body }) => (
            <section key={heading}>
              <h2 className="text-base font-semibold text-[var(--foreground)] mb-2">{heading}</h2>
              <p>{body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
