import { designSystem } from '../../styles/components';

export const BeneficiaryDashboardSkeleton = () => {
  const StatCard = () => <div className={`${designSystem.skeleton.card} h-32`}></div>;
  const ProjectCard = () => <div className={`${designSystem.skeleton.listItem}`}></div>;

  return (
    <div className={designSystem.container}>
      {/* Header */}
      <div className={`${designSystem.section} space-y-4`}>
        <div className={`${designSystem.skeleton.title} w-1/2`} />
        <div className={`${designSystem.skeleton.subtitle} w-1/3`} />
      </div>

      {/* Stats grid */}
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ${designSystem.section}`}>
        {Array.from({ length: 4 }).map((_, idx) => (
          <StatCard key={idx} />
        ))}
      </div>

      {/* Projects & investments list */}
      <div className={`${designSystem.section} space-y-4`}>
        <div className={`${designSystem.skeleton.title} w-1/3`} />
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, idx) => (
            <ProjectCard key={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}; 