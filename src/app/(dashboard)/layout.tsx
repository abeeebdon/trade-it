import DashboardHeader from '@/features/landingPage/components/DashboardHeader';
import Sidebar from '@/features/landingPage/components/Sidebar';
import DashboardFooter from '@/features/landingPage/components/DashboardFooter';

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="min-h-screen flex w-full bg-bg  overflow-hidden text-text ">
      <Sidebar />
      <div className="flex-1 w-full max-h-screen overflow-y-auto bg-bg relative">
        <DashboardHeader />
        <main className="  ">
          <div className="min-h-[90vh] px-6 lg:px-10 pt-4">{children}</div>
          <DashboardFooter />
        </main>
      </div>
    </main>
  );
}
