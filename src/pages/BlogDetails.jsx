import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, ExternalLink } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import Button from '../components/common/Button';
import { fetchPostById } from '../services/eventService';
import { formatDate } from '../utils/formatDate';

export default function BlogDetails() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchPostById(id)
      .then((data) => {
        if (active) setArticle(data);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load article.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div>
        <PageHeader title="Article" backTo="/blog" />
        <Loader label="Loading article..." />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="space-y-4">
        <PageHeader title="Article" backTo="/blog" />
        <div className="px-4">
          <EmptyState title="Article Unavailable" description={error || 'Article not found.'} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-6">
      <PageHeader title="IGC Blog" subtitle={formatDate(article.date)} backTo="/blog" />

      <div className="px-4 space-y-4">
        <article className="rounded-2xl bg-white shadow-card border border-slate-100 overflow-hidden">
          <img src={article.image} alt={article.title} className="h-52 w-full object-cover" />
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-igc-blue">
              <Calendar className="h-3.5 w-3.5" />
              <span>{formatDate(article.date)}</span>
            </div>

            <h2 className="font-display text-2xl text-igc-navy leading-tight">{article.title}</h2>

            <div
              className="prose prose-sm max-w-none text-slate-700 leading-relaxed space-y-2.5 [&_img]:rounded-xl [&_a]:text-igc-blue [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: article.contentHtml }}
            />
          </div>
        </article>

        {article.link && (
          <a href={article.link} target="_blank" rel="noreferrer" className="block">
            <Button variant="outline" fullWidth>
              Read on infinitygymnasticsclub.com
              <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          </a>
        )}
      </div>
    </div>
  );
}
