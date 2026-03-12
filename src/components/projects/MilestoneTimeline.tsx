import React, { useMemo, useState } from 'react';
import { designSystem } from '../../styles/components';
import type { MilestoneResponse } from '../../services/projectApi';
import { Card } from '../ui/Card';

export interface MilestoneTimelineProps {
  milestones: MilestoneResponse[];
  className?: string;
}

function getMilestoneStatus(m: MilestoneResponse): 'completed' | 'current' | 'upcoming' {
  if (m.status === 'completed') return 'completed';
  const today = new Date();
  const planned = m.plannedDate ? new Date(m.plannedDate) : undefined;
  if (m.status === 'in_progress') return 'current';
  if (planned && planned <= today) return 'current';
  return 'upcoming';
}

function formatDate(date?: string) {
  if (!date) return '—';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('pt-BR');
}

export const MilestoneTimeline: React.FC<MilestoneTimelineProps> = ({ milestones, className }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const sortedMilestones = useMemo(() => {
    return [...(milestones || [])].sort((a, b) => {
      const da = a.plannedDate ? new Date(a.plannedDate).getTime() : 0;
      const db = b.plannedDate ? new Date(b.plannedDate).getTime() : 0;
      return da - db;
    });
  }, [milestones]);

  const initialIndex = useMemo(() => {
    const idx = sortedMilestones.findIndex((m) => getMilestoneStatus(m) !== 'completed');
    return idx >= 0 ? idx : Math.max(sortedMilestones.length - 1, 0);
  }, [sortedMilestones]);

  // Ensure activeIndex starts at the current step once milestones are available
  useMemo(() => {
    setActiveIndex(initialIndex);
  }, [initialIndex]);

  return (
    <div className={className}>
      {/* Stepper header */}
      <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
        <div className="w-full flex justify-start sm:justify-center">
          <div className="inline-flex items-center justify-center min-w-fit px-1 sm:px-2 py-2 space-x-3 sm:space-x-4">
          {sortedMilestones.map((m, index) => {
            const status = getMilestoneStatus(m);
            const isActive = index === activeIndex;
            const circleBase = `flex items-center justify-center rounded-full border-2 font-medium cursor-pointer transition-all duration-200 ${designSystem.microInteractions.buttonHover} ${designSystem.microInteractions.buttonClick} ${designSystem.microInteractions.focusVisible} ${designSystem.touchOptimization.touchMinimum} w-8 h-8 text-xs sm:w-10 sm:h-10 sm:text-sm`;
            const circleState = status === 'completed'
              ? `${designSystem.progressIndicators.stepCompleted} ${designSystem.microInteractions.buttonSuccess}`
              : status === 'current'
              ? `${designSystem.progressIndicators.stepCurrent} ${designSystem.microInteractions.buttonGlow}`
              : `${designSystem.progressIndicators.stepPending} ${designSystem.microInteractions.buttonHover}`;

            return (
              <div key={m.id} className="flex items-center flex-shrink-0">
                <div
                  className={`${circleBase} ${circleState} ${isActive ? 'ring-2 ring-impacta-cyan/50' : ''}`}
                  onClick={() => setActiveIndex(index)}
                  title={`Ir para: ${m.milestoneName}`}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIndex(index);
                    }
                  }}
                >
                  {status === 'completed' ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : index + 1}
                </div>
                {index < sortedMilestones.length - 1 && (
                  <div className="w-8 sm:w-16 h-[2px] bg-gray-300 mx-1 sm:mx-2" />
                )}
              </div>
            );
          })}
          </div>
        </div>
      </div>

      {/* Active milestone content */}
      {sortedMilestones[activeIndex] && (
        <Card className="mt-4">
          <div className="flex items-start justify-between mb-2">
            <h4 className={`${designSystem.heading.h4}`}>{sortedMilestones[activeIndex].milestoneName}</h4>
            <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium border ${
              getMilestoneStatus(sortedMilestones[activeIndex]) === 'completed' ? 'bg-green-50 text-green-700 border-green-200' :
              getMilestoneStatus(sortedMilestones[activeIndex]) === 'current' ? 'bg-impacta-50 text-impacta-700 border-impacta-200' :
              'bg-gray-50 text-gray-700 border-gray-200'
            }`}>
              {getMilestoneStatus(sortedMilestones[activeIndex]) === 'completed' ? 'Concluído' :
               getMilestoneStatus(sortedMilestones[activeIndex]) === 'current' ? 'Atual' : 'Próximo'}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700 mb-3">
            <div>
              <span className="font-medium mr-1">Planejado:</span>
              <span>{formatDate(sortedMilestones[activeIndex].plannedDate)}</span>
            </div>
            {sortedMilestones[activeIndex].actualDate && (
              <div>
                <span className="font-medium mr-1">Realizado:</span>
                <span>{formatDate(sortedMilestones[activeIndex].actualDate)}</span>
              </div>
            )}
          </div>
          {sortedMilestones[activeIndex].milestoneDescription && (
            <p className={`${designSystem.heading.body} mb-3`}>{sortedMilestones[activeIndex].milestoneDescription}</p>
          )}
          {sortedMilestones[activeIndex].deliverables && sortedMilestones[activeIndex].deliverables!.length > 0 && (
            <div>
              <p className="font-medium mb-1">Entregáveis:</p>
              <ul className="list-disc list-inside space-y-1">
                {sortedMilestones[activeIndex].deliverables!.map((d, i) => (
                  <li key={i} className={designSystem.heading.body}>{d}</li>
                ))}
              </ul>
            </div>
          )}
        </Card>
      )}
    </div>
  );
};

export default MilestoneTimeline;


