import { AlertTriangle, BarChart3, Boxes, Mail, PlusCircle } from 'lucide-react';

export const NAV_ITEMS = [
  { label: 'Dashboard', path: '/', icon: BarChart3 },
  { label: 'Produits', path: '/products', icon: Boxes },
  { label: 'Ajouter', path: '/products/new', icon: PlusCircle },
  { label: 'Alertes', path: '/alerts', icon: AlertTriangle },
  { label: 'Fournisseur', path: '/supplier', icon: Mail },
];
