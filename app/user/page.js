'use client'
import { redirect } from 'next/navigation';

export default function AdminPage() {
  // Redirect to dashboard
  redirect('/user/dashboard');
}