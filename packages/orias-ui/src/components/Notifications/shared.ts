export type NotificationTone = 'info' | 'success' | 'warning' | 'danger';

export interface NotificationToneMeta {
  iconId: string;
  iconVariant: 'duotone-ice' | 'duotone-purple' | 'citrine-accent' | 'mono';
  bgClass: string;
  borderStyle: string;
  progressGradient: string;
  badgeText: string;
  badgeBg: string;
}

export const TONE_META: Record<NotificationTone, NotificationToneMeta> = {
  info: {
    iconId: 'info-prism',
    iconVariant: 'duotone-ice',
    bgClass: 'bg-gradient-to-r from-[#F0F8FF] via-[#FFFFFF] to-[#F5FAFF]',
    borderStyle: '#93D2FF',
    progressGradient: 'linear-gradient(90deg, #49A6F2 0%, #93D2FF 100%)',
    badgeText: 'text-[#0A549E]',
    badgeBg: 'bg-[#E5F4FF]',
  },
  success: {
    iconId: 'check-bezel',
    iconVariant: 'duotone-purple',
    bgClass: 'bg-gradient-to-r from-[#F5F0FF] via-[#F4FAFF] to-[#FFFCE8]',
    borderStyle: '#7B57E8',
    progressGradient: 'var(--orias-scrollbar-gradient-x)',
    badgeText: 'text-[#5227CC]',
    badgeBg: 'bg-[#EFEAFE]',
  },
  warning: {
    iconId: 'alert-chamfer',
    iconVariant: 'citrine-accent',
    bgClass: 'bg-gradient-to-r from-[#FFFBE3] via-[#FFFFFF] to-[#FFFDF2]',
    borderStyle: '#F2BE00',
    progressGradient: 'linear-gradient(90deg, #FFD426 0%, #E5B800 100%)',
    badgeText: 'text-[#8F6E00]',
    badgeBg: 'bg-[#FFF5C2]',
  },
  danger: {
    iconId: 'alert-chamfer',
    iconVariant: 'mono',
    bgClass: 'bg-gradient-to-r from-[#FFF1F4] via-[#FFFFFF] to-[#FFF7F9]',
    borderStyle: '#FB7185',
    progressGradient: 'linear-gradient(90deg, #E11D48 0%, #FB7185 100%)',
    badgeText: 'text-[#BE123C]',
    badgeBg: 'bg-[#FFE4E9]',
  },
};
