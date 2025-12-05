'use client';

import { SkillLevel } from '@/types/cv-optimizer';

interface SkillLevelBarProps {
  level: SkillLevel;
  score: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const LEVEL_COLORS: Record<SkillLevel, string> = {
  Beginner: 'bg-orange-500',
  Intermediate: 'bg-yellow-500',
  Advanced: 'bg-blue-500',
  Expert: 'bg-green-500',
};

const LEVEL_BG_COLORS: Record<SkillLevel, string> = {
  Beginner: 'bg-orange-900/30',
  Intermediate: 'bg-yellow-900/30',
  Advanced: 'bg-blue-900/30',
  Expert: 'bg-green-900/30',
};

export default function SkillLevelBar({
  level,
  score,
  showLabel = true,
  size = 'md',
}: SkillLevelBarProps) {
  const heightClass = {
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
  }[size];

  const normalizedScore = Math.min(100, Math.max(0, score));

  return (
    <div className="flex items-center gap-2">
      <div className={`flex-1 ${LEVEL_BG_COLORS[level]} rounded-full ${heightClass}`}>
        <div
          className={`${LEVEL_COLORS[level]} ${heightClass} rounded-full transition-all duration-500`}
          style={{ width: `${normalizedScore}%` }}
        />
      </div>
      {showLabel && (
        <span className={`text-xs font-medium ${LEVEL_COLORS[level].replace('bg-', 'text-')}`}>
          {level}
        </span>
      )}
    </div>
  );
}
