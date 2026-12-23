import { BookOpen } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import EventCard from '../components/events/EventCard';
import { SkeletonCard } from '../components/common/Skeleton';
import EmptyState from '../components/common/EmptyState';
import { useEvents } from '../hooks/useEvents';

export default function Blog() {
  const { articles, loading, error, reload } = useEvents();

  return (
    <div className="space-y-4 pb-6">
      <PageHeader title="IGC Blog" subtitle="Gymnastics tips, parent guides & club stories" />

      <div className="px-4 space-y-4">
        {loading ? (
          <div className="space-y-4">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : error ? (
          <EmptyState
            icon={BookOpen}
            title="Unable to Load Articles"
            description={error}
            actionLabel="Retry"
            onAction={reload}
          />
        ) : articles.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No Blog Articles"
            description="No articles are currently available."
          />
        ) : (
          <div className="space-y-3.5">
            {articles.map((article) => (
              <EventCard key={article.id} item={article} basePath="/blog" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
