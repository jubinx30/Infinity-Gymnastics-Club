import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';
import EmptyState from '../components/common/EmptyState';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="space-y-4 pb-6">
      <PageHeader title="Page Not Found" />
      <div className="px-4">
        <EmptyState
          title="Screen Not Found"
          description="The page you requested does not exist."
          actionLabel="Return Home"
          onAction={() => navigate('/')}
        />
      </div>
    </div>
  );
}
