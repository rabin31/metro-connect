'use client';

import { usePathname } from 'next/navigation';
import Footer from '../components/layout/Footer';

export default function FooterWrapper() {
  const pathname = usePathname();
  
  const noFooterRoutes = [
    '/auth/register',
    '/auth/login',
  ];
  
  const shouldShowFooter = !noFooterRoutes.some(route => 
    pathname.startsWith(route)
  );

  if (!shouldShowFooter) return null;
  
  return <Footer />;
}