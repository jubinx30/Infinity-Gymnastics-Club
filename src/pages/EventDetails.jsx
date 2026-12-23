import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, ExternalLink } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import Button from '../components/common/Button';
import { fetchPostById } from '../services/eventService';
import { formatDate } from '../utils/formatDate';

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchPostById(id)
      .then((data) => {
        if (active) setEvent(data);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load event details.');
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
        <PageHeader title="Event Details" backTo="/events" />
        <Loader label="Loading event..." />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="space-y-4">
        <PageHeader title="Event Details" backTo="/events" />
        <div className="px-4">
          <EmptyState title="Event Unavailable" description={error || 'Event not found.'} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-6">
      <PageHeader title="Event Details" subtitle={event.category} backTo="/events" />

      <div className="px-4 space-y-4">
        <article className="rounded-2xl bg-white shadow-card border border-slate-100 overflow-hidden">
          <img src={event.image} alt={event.title} className="h-52 w-full object-cover" />
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-igc-blue">
              <Calendar className="h-3.5 w-3.5" />
              <span>{formatDate(event.date)}</span>
            </div>

            <h2 className="font-display text-2xl text-igc-navy leading-tight">{event.title}</h2>

            <div
              className="prose prose-sm max-w-none text-slate-700 leading-relaxed space-y-2 [&_img]:rounded-xl [&_a]:text-igc-blue [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: event.contentHtml }}
            />
          </div>
        </article>

        <div className="flex gap-2.5">
          <Link to="/contact" className="flex-1">
            <Button variant="primary" fullWidth>
              Contact IGC
            </Button>
          </Link>
          {event.link && (
            <a href={event.link} target="_blank" rel="noreferrer" className="flex-1">
              <Button variant="outline" fullWidth>
                Original Post
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
