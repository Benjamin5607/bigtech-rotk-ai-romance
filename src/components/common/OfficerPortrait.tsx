import React from 'react';
import { getOfficerPortrait, getOfficerPortraitFallback } from '../../data/art';
import { Officer } from '../../types/game';

interface OfficerPortraitProps {
  officer: Pick<Officer, 'id' | 'role' | 'name' | 'rotkOriginalName' | 'avatarBg'>;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showFrame?: boolean;
}

const SIZE_MAP = {
  xs: 'w-8 h-8',
  sm: 'w-11 h-11',
  md: 'w-16 h-16',
  lg: 'w-24 h-24',
  xl: 'w-36 h-36'
};

export const OfficerPortrait: React.FC<OfficerPortraitProps> = ({
  officer,
  size = 'sm',
  className = '',
  showFrame = true
}) => {
  const src = getOfficerPortrait(officer.id, officer.role);
  const fallback = getOfficerPortraitFallback(officer.id, officer.role);

  return (
    <div
      className={`relative shrink-0 overflow-hidden ${SIZE_MAP[size]} ${
        showFrame ? 'rounded-lg border border-amber-500/40 shadow-lg shadow-black/40' : 'rounded-lg'
      } ${className}`}
      style={{ boxShadow: showFrame ? `0 0 0 1px ${officer.avatarBg}55` : undefined }}
      title={`${officer.name} · ${officer.rotkOriginalName}`}
    >
      <img
        src={src}
        alt={officer.name}
        className="w-full h-full object-cover object-top"
        loading="lazy"
        draggable={false}
        onError={(e) => {
          const el = e.currentTarget;
          if (!el.src.includes(fallback)) el.src = fallback;
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
    </div>
  );
};
