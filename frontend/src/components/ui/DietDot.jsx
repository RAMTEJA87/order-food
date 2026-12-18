import { useTranslation } from 'react-i18next';

const DIET_STYLES = {
  VEG: {
    border: 'border-[#1E7A45]',
    dot: 'bg-[#1E7A45]',
    text: 'text-[#1E7A45]',
  },
  NON_VEG: {
    border: 'border-[#9B2C2C]',
    dot: 'bg-[#9B2C2C]',
    text: 'text-[#9B2C2C]',
  },
  EGG: {
    border: 'border-[#B7791F]',
    dot: 'bg-[#D8A85B]',
    text: 'text-[#8C5B12]',
  },
};

export function DietDot({ dietType = 'VEG', showLabel = false, className = '' }) {
  const { t } = useTranslation();
  const normalized = DIET_STYLES[dietType] ? dietType : 'VEG';
  const style = DIET_STYLES[normalized];
  const label = t(`diet.${normalized}`);

  return (
    <span
      className={`inline-flex items-center gap-1.5 ${className}`}
      aria-label={label}
      title={label}
    >
      <span
        className={`w-4 h-4 rounded-[3px] border-2 ${style.border} bg-light-cream inline-flex items-center justify-center shrink-0`}
        aria-hidden="true"
      >
        <span className={`w-2 h-2 rounded-full ${style.dot}`} />
      </span>
      {showLabel && (
        <span className={`text-xs font-semibold leading-[1.6] ${style.text}`}>{label}</span>
      )}
    </span>
  );
}
