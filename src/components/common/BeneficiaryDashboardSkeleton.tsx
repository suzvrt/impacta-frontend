import { Card } from '../ui/Card';
import { designSystem } from '../../styles/components';

export const BeneficiaryDashboardSkeleton = () => {
  // Stats card with icon and values
  const StatCard = () => (
    <Card className={designSystem.dashboard.statCard}>
      <div className="flex items-center space-x-3 mb-3">
        <div className={`${designSystem.skeleton.circular} w-12 h-12`} />
      </div>
      <div className={`${designSystem.skeleton.text} h-8 w-32 mb-2`} />
      <div className={`${designSystem.skeleton.text} h-4 w-24`} />
    </Card>
  );

  return (
    <div className={designSystem.container}>
      {/* Header */}
      <div className={designSystem.section}>
        <div className="flex justify-between items-start">
          <div className="space-y-3 flex-1">
            <div className={`${designSystem.skeleton.title} w-1/2`} />
            <div className={`${designSystem.skeleton.subtitle} w-1/3`} />
          </div>
          <div className={`${designSystem.skeleton.button} w-32`} />
        </div>
      </div>

      {/* Stats grid */}
      <div className={`${designSystem.dashboard.grid} ${designSystem.section}`}>
        {Array.from({ length: 4 }).map((_, idx) => (
          <StatCard key={idx} />
        ))}
      </div>

      {/* Projects Overview Section */}
      <div className={designSystem.section}>
        <div className="flex justify-between items-center mb-6">
          <div className={`${designSystem.skeleton.title} w-1/4`} />
          <div className={`${designSystem.skeleton.button} w-32`} />
        </div>

        {/* Projects Table */}
        <div className={designSystem.table.container}>
          <div className="overflow-x-auto">
            <table className={designSystem.table.table}>
              <thead className={designSystem.table.header}>
                <tr>
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <th key={idx} className={designSystem.table.headerCell}>
                      <div className={`${designSystem.skeleton.text} h-4 w-20`} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className={designSystem.table.body}>
                {Array.from({ length: 5 }).map((_, rowIdx) => (
                  <tr key={rowIdx} className={designSystem.table.row}>
                    <td className={designSystem.table.cell}>
                      <div className={`${designSystem.skeleton.text} h-5 w-32`} />
                    </td>
                    <td className={designSystem.table.cell}>
                      <div className="space-y-1">
                        <div className={`${designSystem.skeleton.text} h-5 w-24`} />
                        <div className={`${designSystem.skeleton.text} h-3 w-20`} />
                      </div>
                    </td>
                    <td className={designSystem.table.cell}>
                      <div className="flex items-center gap-3">
                        <div className={`${designSystem.skeleton.rectangular} h-2 w-32 rounded-full`} />
                        <div className={`${designSystem.skeleton.text} h-4 w-10`} />
                      </div>
                    </td>
                    <td className={designSystem.table.cell}>
                      <div className={`${designSystem.skeleton.text} h-5 w-8`} />
                    </td>
                    <td className={designSystem.table.cell}>
                      <div className={`${designSystem.skeleton.rectangular} h-6 w-16 rounded-full`} />
                    </td>
                    <td className={designSystem.table.cell}>
                      <div className={`${designSystem.skeleton.button} w-20 h-8`} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent Investments Section */}
      <div className={designSystem.section}>
        <div className="flex justify-between items-center mb-6">
          <div className={`${designSystem.skeleton.title} w-1/4`} />
        </div>

        {/* Investments Table */}
        <div className={designSystem.table.container}>
          <div className="overflow-x-auto">
            <table className={designSystem.table.table}>
              <thead className={designSystem.table.header}>
                <tr>
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <th key={idx} className={designSystem.table.headerCell}>
                      <div className={`${designSystem.skeleton.text} h-4 w-20`} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className={designSystem.table.body}>
                {Array.from({ length: 5 }).map((_, rowIdx) => (
                  <tr key={rowIdx} className={designSystem.table.row}>
                    <td className={designSystem.table.cell}>
                      <div className={`${designSystem.skeleton.text} h-5 w-32`} />
                    </td>
                    <td className={designSystem.table.cell}>
                      <div className={`${designSystem.skeleton.text} h-5 w-28`} />
                    </td>
                    <td className={designSystem.table.cell}>
                      <div className={`${designSystem.skeleton.text} h-5 w-24`} />
                    </td>
                    <td className={designSystem.table.cell}>
                      <div className={`${designSystem.skeleton.text} h-4 w-20`} />
                    </td>
                    <td className={designSystem.table.cell}>
                      <div className={`${designSystem.skeleton.rectangular} h-6 w-16 rounded-full`} />
                    </td>
                    <td className={designSystem.table.cell}>
                      <div className={`${designSystem.skeleton.button} w-20 h-8`} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className={designSystem.section}>
        <div className={`${designSystem.skeleton.title} w-1/4 mb-6`} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, idx) => (
            <Card key={idx} className="p-6 text-center">
              <div className="mx-auto mb-4">
                <div className={`${designSystem.skeleton.circular} w-12 h-12 mx-auto`} />
              </div>
              <div className={`${designSystem.skeleton.text} h-6 w-32 mx-auto mb-2`} />
              <div className={`${designSystem.skeleton.text} h-4 w-40 mx-auto mb-4`} />
              <div className={`${designSystem.skeleton.button} w-28 mx-auto h-10`} />
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}; 