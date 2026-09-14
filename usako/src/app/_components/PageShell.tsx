import { HomeHeader } from "@/app/_components/home/HomeHeader";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate px-4 pb-24 pt-16 sm:px-6 lg:px-10 lg:pb-28 lg:pt-20">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="halo left-[-6%] top-10 h-56 w-56 bg-[#5ce1ff33]" />
        <div className="halo right-[-2%] bottom-[-12%] h-72 w-72 bg-[#5ce1ff26]" />
      </div>
      <HomeHeader />
      {children}
    </div>
  );
}
