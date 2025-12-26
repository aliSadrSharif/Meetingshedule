import type { ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
  name?: string;
};

export default function Layout({ children, name }: LayoutProps) {
  return (
    <div className="flex flex-col w-screen h-screen items-center overflow-y-auto">
      <header className="flex w-full md:h-1/10 h-1/12 items-center pl-5 md:pl-15 font-bold text-xl">
        {name ? `Meeting with ${name}` : "Schedule a Meeting"}
      </header>
      <div className="w-full h-1 md:flex hidden bg-[#E9EAEB]" />
      <main className="flex w-full h-full max-h-[90vh] md:w-[560px] mx-auto px-5 md:p-15">
        {children}
      </main>
    </div>
  );
}
