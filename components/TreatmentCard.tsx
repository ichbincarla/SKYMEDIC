import React, { memo } from 'react';
import { Palette, Sparkles, AlertCircle, Flame } from 'lucide-react';
import { TreatmentData } from '../types';

interface TreatmentCardProps {
  treatment: TreatmentData;
  isSelected: boolean;
  onClick: () => void;
}

const TreatmentCard = memo(({ treatment, isSelected, onClick }: TreatmentCardProps) => {
  const getIcon = (iconName: string) => {
    const icons: Record<string, React.ReactNode> = {
      palette: <Palette className="w-6 h-6" />,
      sparkles: <Sparkles className="w-6 h-6" />,
      alert: <AlertCircle className="w-6 h-6" />,
      flame: <Flame className="w-6 h-6" />
    };
    return icons[iconName] || null;
  };

  return (
    <button
      onClick={onClick}
      className={`relative flex flex-col gap-3 rounded-lg border-2 p-5 text-left transition-all hover:shadow-lg bg-white ${
        isSelected ? 'border-current shadow-lg ring-2 ring-opacity-50' : 'border-gray-200 hover:border-gray-300'
      }`}
      style={{ 
        borderColor: isSelected ? treatment.color : undefined,
        '--tw-ring-color': treatment.color 
      } as React.CSSProperties}
    >
      <div className="flex items-start justify-between w-full">
        <div className="rounded-lg p-2" style={{ backgroundColor: `${treatment.color}15` }}>
          <div style={{ color: treatment.color }}>
            {getIcon(treatment.icon)}
          </div>
        </div>
      </div>
      <div className="w-full">
        <h3 className="font-semibold text-gray-900 text-lg">{treatment.name}</h3>
        <div className="mt-1 text-xs font-mono" style={{ color: treatment.color }}>
          {treatment.wavelength}
        </div>
      </div>
      <div
        className="w-full rounded-md py-2 text-xs font-semibold text-white transition-all hover:opacity-90 text-center mt-auto"
        style={{ backgroundColor: treatment.color }}
      >
        View Details
      </div>
    </button>
  );
});

TreatmentCard.displayName = 'TreatmentCard';

export default TreatmentCard;