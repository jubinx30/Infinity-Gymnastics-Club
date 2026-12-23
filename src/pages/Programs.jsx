import PageHeader from '../components/common/PageHeader';
import ProgramCard from '../components/programs/ProgramCard';
import { SkeletonCard } from '../components/common/Skeleton';
import { usePrograms } from '../hooks/usePrograms';

export default function Programs() {
  const { programs, loading, error } = usePrograms();

  return (
    <div className="space-y-4 pb-6">
      <PageHeader
        title="Find Your Program"
        subtitle="Discover the perfect program for your child."
      />

      <div className="px-4 space-y-4">
        {loading ? (
          <div className="space-y-4">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : error ? (
          <div className="rounded-2xl bg-red-50 border border-red-200 p-4 text-sm text-red-800">
            {error}
          </div>
        ) : (
          programs.map((program) => <ProgramCard key={program.id} program={program} />)
        )}
      </div>
    </div>
  );
}
