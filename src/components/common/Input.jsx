export default function Input({
  label,
  error,
  id,
  as = 'input',
  className = '',
  children,
  ...props
}) {
  const inputId = id || props.name;
  const fieldClasses = `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-igc-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 transition ${
    error
      ? 'border-red-500 focus:ring-red-200'
      : 'border-slate-200 focus:border-igc-blue focus:ring-igc-blue/15'
  } ${className}`;

  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-bold uppercase tracking-wide text-igc-navy/80">
          {label}
        </label>
      )}
      {as === 'textarea' ? (
        <textarea id={inputId} className={fieldClasses} {...props} />
      ) : as === 'select' ? (
        <select id={inputId} className={fieldClasses} {...props}>
          {children}
        </select>
      ) : (
        <input id={inputId} className={fieldClasses} {...props} />
      )}
      {error && <p className="text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}
