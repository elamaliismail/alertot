export const RISK_LEVELS = {
  CRITICAL: {
    label: 'Critique',
    tone: 'critical',
    priority: 0,
    badge: 'bg-red-50 text-red-700 ring-red-200',
  },
  WARNING: {
    label: 'Risque',
    tone: 'warning',
    priority: 1,
    badge: 'bg-orange-50 text-orange-700 ring-orange-200',
  },
  SAFE: {
    label: 'Stable',
    tone: 'safe',
    priority: 2,
    badge: 'bg-green-50 text-green-700 ring-green-200',
  },
};

export const CATEGORIES = [
  'Freinage',
  'Entretien',
  'Électricité',
  'Lubrifiants',
  'Pneumatiques',
  'Moteur',
  'Accessoires',
];
