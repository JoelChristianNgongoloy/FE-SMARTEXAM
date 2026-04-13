import { Outlet, createRootRoute } from '@tanstack/react-router';
import NotFoundPage from '@/pages/NotFoundPage';

export const rootRoute = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFoundPage,
});

function RootLayout() {
  return <Outlet />;
}
