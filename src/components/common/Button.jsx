export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-bold rounded-full transition-all duration-150 active:scale-[0.97] disabled:opacity-55 disabled:pointer-events-none select-none';

  const variants = {
    primary: 'bg-igc-blue text-white hover:bg-igc-navy shadow-sm',
    secondary: 'bg-igc-navy text-white hover:bg-igc-navyLight shadow-sm',
    blue: 'bg-igc-blue text-white hover:opacity-95 shadow-sm',
    outline: 'border border-slate-200 text-igc-navy bg-white hover:bg-slate-50',
    outlineLight: 'bg-white text-igc-navy hover:bg-slate-100 shadow-sm',
    ghost: 'text-igc-navy hover:bg-igc-light',
  };

  const sizes = {
    sm: 'text-xs px-4 py-2',
    md: 'text-sm px-5 py-2.5',
    lg: 'text-sm px-6 py-3',
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  );
}
