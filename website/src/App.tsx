import { RouterProvider } from 'react-router';
import { router } from './routes';

// تحديث أيقونة التطبيق
if (typeof document !== 'undefined') {
  // تحديث عنوان الصفحة
  document.title = '✂️ MINA HOME - خياط متنقل احترافي';
  
  // إزالة الأيقونات القديمة
  const oldLinks = document.querySelectorAll("link[rel*='icon']");
  oldLinks.forEach(link => link.remove());
  
  // إضافة الأيقونة الجديدة
  const link = document.createElement('link');
  link.rel = 'icon';
  link.href = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='0.9em' font-size='90'>✂️</text></svg>";
  document.head.appendChild(link);
}

export type ServiceType = 'mens-tailoring' | 'womens-tailoring' | 'alterations' | 'abayas-jalabiyas' | 'kids-clothing';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
  numberOfPeople?: number;
  tourDuration?: string;
  specialRequests?: string;
  pickupLocation?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

export default function App() {
  return <RouterProvider router={router} />;
}
