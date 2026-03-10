import type { Metadata } from 'next';
import Navbar from '@/components/ui/Navbar'; // Если Navbar нужен в дашборде

export const metadata: Metadata = {
  title: 'Личный кабинет - ОЛМО',
  description: 'Личный кабинет киностудии',
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />  // Оставьте, если нужен Navbar в дашборде (или удалите)
      {children}
    </>
  );
}