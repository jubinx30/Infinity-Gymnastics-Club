import { Inbox } from 'lucide-react';
import Button from './Button';

export default function EmptyState({
  icon: Icon = Inbox,
  title = 'Nothing to display',
  description = '',
  actionLabel,
  onAction,
}) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200/80 p-6 text-center shadow-card space-y-3">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-igc-light text-igc-navy">
        <Icon className="h-6 w-6" />
      </div>
      <div className="space-y-1">
        <h3 className="font-display text-xl text-igc-navy tracking-wide">{title}</h3>
        {description && <p className="text-sm text-slate-600 leading-relaxed">{description}</p>}
      </div>
      {actionLabel && onAction && (
        <Button size="sm" variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
