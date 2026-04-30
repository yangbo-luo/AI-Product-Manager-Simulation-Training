'use client';

export interface Phase {
  id: number;
  title: string;
  color: string;
}

interface StepIndicatorProps {
  phases: Phase[];
  currentPhase: number;
}

export default function StepIndicator({ phases, currentPhase }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-between">
      {phases.map((phase, index) => (
        <div key={phase.id} className="flex items-center flex-1">
          <div className="flex flex-col items-center">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold text-sm transition-all ${
                currentPhase > phase.id
                  ? 'bg-green-500 text-white'
                  : currentPhase === phase.id
                    ? 'bg-blue-500 text-white ring-2 ring-blue-300'
                    : 'bg-gray-200 text-gray-600'
              }`}
            >
              {currentPhase > phase.id ? '✓' : phase.id}
            </div>
            <p className="mt-2 text-xs font-medium text-gray-700 text-center max-w-24">
              {phase.title}
            </p>
          </div>
          {index < phases.length - 1 && (
            <div
              className={`mx-2 flex-1 h-1 rounded-full transition-all ${
                currentPhase > phase.id ? 'bg-green-500' : 'bg-gray-200'
              }`}
              style={{ minWidth: '20px' }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
