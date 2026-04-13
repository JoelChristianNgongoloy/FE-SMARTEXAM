import { Outlet } from '@tanstack/react-router';
import RouteErrorBoundary from '@/components/RouteErrorBoundary';

export default function PublicLayout() {
  return (
    <RouteErrorBoundary>
      <Outlet />
    </RouteErrorBoundary>
  );
}
