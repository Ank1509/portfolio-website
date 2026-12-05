export default function SectionHeading({ label, title, subtitle }) {
  return (
    <div className="text-center mb-14">
      <span className="font-mono text-xs text-cyan tracking-widest uppercase mb-3 block">
        {label}
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">{title}</h2>
      {subtitle && (
        <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">{subtitle}</p>
      )}
    </div>
  );
}
