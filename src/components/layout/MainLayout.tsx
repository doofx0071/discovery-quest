import { Outlet } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useSidebarStore } from '@/hooks/use-sidebar-store';
import { useStore } from '@/hooks/use-store';
import { AdminSidebar } from '@/components/admin-panel/sidebar';
import { AppHeader } from './AppHeader';

export function MainLayout() {
  const sidebar = useStore(useSidebarStore, (x) => x);
  
  if (!sidebar) return null;
  
  const { isOpen, settings } = sidebar;

  return (
    <div className="flex min-h-screen flex-col w-full">
      <AppHeader />
      <AdminSidebar />
      <main
        className={cn(
          "min-h-[calc(100vh-3.5rem)] bg-muted/40 transition-[margin-left] ease-in-out duration-300",
          !settings.disabled
            ? isOpen
              ? "lg:ml-72"
              : "lg:ml-[90px]"
            : ""
        )}
      >
        <div className="p-4 sm:p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
