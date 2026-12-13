
import { Product, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Collections', href: '#collections' },
  { label: 'The Studio', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const NAV_ITEMS_HE: NavItem[] = [
  { label: 'קולקציות', href: '#collections' },
  { label: 'הסטודיו', href: '#about' },
  { label: 'צור קשר', href: '#contact' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Silk Organza Gown',
    category: 'Bridal',
    price: 'Made to order',
    imageUrl: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&q=80&w=800',
    description: 'A structural masterpiece in Italian silk organza, featuring a hand-draped bodice.'
  },
  {
    id: '2',
    name: 'Asymmetric Crepe Dress',
    category: 'Evening',
    price: 'Made to order',
    imageUrl: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800',
    description: 'Modern minimalism meets evening elegance. Fluid crepe that moves with the body.'
  },
  {
    id: '3',
    name: 'Silk Bridal Headscarf',
    category: 'Bridal Headscarves',
    price: 'Made to order',
    imageUrl: 'https://images.unsplash.com/photo-1546032996-6dfacbacbf3f?auto=format&fit=crop&q=80&w=800',
    description: 'Natural ivory silk, hand-wrapped into a soft, regal silhouette.'
  },
  {
    id: '4',
    name: 'Velvet Ribbon Slip',
    category: 'Evening',
    price: 'Made to order',
    imageUrl: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800',
    description: 'The essence of Lisette. Delicate, sensual, and timelessly sophisticated.'
  },
  {
    id: '5',
    name: 'Pearl Embroidered Cape',
    category: 'Accessories',
    price: 'Made to order',
    imageUrl: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&q=80&w=800',
    description: 'Hand-sewn freshwater pearls on whisper-thin tulle.'
  },
  {
    id: '6',
    name: 'Minimalist Column Skirt',
    category: 'Ready-to-wear',
    price: 'Made to order',
    imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800',
    description: 'Sharp lines and perfect proportions define this essential silhouette.'
  },
];

export const PRODUCTS_HE: Product[] = [
  {
    id: '1',
    name: 'שמלת משי אורגנזה',
    category: 'כלה',
    price: 'בהזמנה אישית',
    imageUrl: 'https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&q=80&w=800',
    description: 'יצירה אדריכלית במשי אורגנזה איטלקי, עם מחוך דרייפינג בעבודת יד.'
  },
  {
    id: '2',
    name: 'שמלת קרפ א-סימטרית',
    category: 'ערב',
    price: 'בהזמנה אישית',
    imageUrl: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800',
    description: 'מינימליזם מודרני שפוגש אלגנטיות לערב. קרפ זורם שנע יחד עם הגוף.'
  },
  {
    id: '3',
    name: 'מטפחת כלה ממשי',
    category: 'מטפחות כלה',
    price: 'בהזמנה אישית',
    imageUrl: 'https://images.unsplash.com/photo-1546032996-6dfacbacbf3f?auto=format&fit=crop&q=80&w=800',
    description: 'משי טבעי בגוון שנהב, נכרך בעבודת יד לצללית רכה ומלכותית.'
  },
  {
    id: '4',
    name: 'סליפ קטיפה עם סרט',
    category: 'ערב',
    price: 'בהזמנה אישית',
    imageUrl: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800',
    description: 'תמצית Lisette. עדין, חושני ומתוחכם באופן על-זמני.'
  },
  {
    id: '5',
    name: 'קייפ רקום פנינים',
    category: 'אקססוריז',
    price: 'בהזמנה אישית',
    imageUrl: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&q=80&w=800',
    description: 'פניני מים מתוקים תפורות ביד על טול דקיק ושקוף.'
  },
  {
    id: '6',
    name: 'חצאית קולום מינימליסטית',
    category: 'Ready-to-wear',
    price: 'בהזמנה אישית',
    imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800',
    description: 'קווים חדים ופרופורציות מדויקות המגדירות סילואט חיוני.'
  },
];
