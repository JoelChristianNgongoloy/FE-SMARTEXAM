import { Outlet } from '@tanstack/react-router';
import Header from '@/components/layout/Header';
import Sidebar from '@/components/layout/Sidebar';
import Footer from '@/components/layout/Footer';

export default function AuthenticatedLayout() {
  return (
    <div className="flex min-h-screen bg-[#F8F9FA] font-sans">
      <Sidebar />

      <div className="flex flex-col flex-1 min-w-0">
        <Header isRegistered />

        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>

        <Footer isRegistered />
      </div>
    </div>
  );
}
