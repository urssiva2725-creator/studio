import { Header } from "@/components/header";
import { BottomNav } from "@/components/bottom-nav";

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-center bg-background min-h-screen">
      <div className="flex flex-col w-full max-w-7xl">
        <Header />
        <main className="flex-1 overflow-y-auto pb-20 md:pb-0">{children}</main>
        <BottomNav />
      </div>
    </div>
  );
}
