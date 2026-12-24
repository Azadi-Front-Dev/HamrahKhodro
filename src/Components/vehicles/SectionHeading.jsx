export default function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
        <Icon size={20} />
      </div>
      <div>
        <h2 className="font-bold text-slate-800">{title}</h2>
        <p className="mt-1 text-xs leading-6 text-slate-400">{description}</p>
      </div>
    </div>
  );
}
