'use client';

import { usePathname } from 'next/navigation';
import Header from '../components/layout/NavBar';

export default function NavbarWrapper() {
  const pathname = usePathname();
  
  const noNavbarRoutes = [

  ];
  
  const shouldShowNavbar = !noNavbarRoutes.some(route => 
    pathname.startsWith(route)
  );

  if (!shouldShowNavbar) return null;
  
  return <Header />;
}