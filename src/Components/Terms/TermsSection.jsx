
export default function TermsSection({ section, index }) {
  const Icon = section.icon;

  return (
    <section
      id={section.id}
      className="scroll-mt-28 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Icon sx={{ fontSize: 21 }} />
        </div>

        <h2 className="text-lg font-bold text-slate-800">
          {index + 1}. {section.title}
        </h2>
      </div>

      {section.paragraphs && (
        <div className="space-y-3">
          {section.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className="text-sm leading-8 text-slate-600"
            >
              {paragraph}
            </p>
          ))}
        </div>
      )}

      {section.items && (
        <ul className="list-disc space-y-3 pr-5 text-sm leading-8 text-slate-600 marker:text-blue-500">
          {section.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
