import { Outlet } from '@tanstack/react-router';
import Header from '@/components/layout/Header';
import Sidebar from '@/components/layout/Sidebar';
import Footer from '@/components/layout/Footer';
import RouteErrorBoundary from '@/components/RouteErrorBoundary';

export default function AuthenticatedLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-white-00 font-sans">
      <Sidebar />

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-6">
          <RouteErrorBoundary>
            <Outlet />
          </RouteErrorBoundary>
        </main>

        <Footer />
      </div>
    </div>
  );
}
