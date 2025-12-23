import type { ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
  name?: string;
};

export default function Layout({ children, name }: LayoutProps) {
  return (
    <div className="flex flex-col w-screen h-screen items-center">
      <header className="flex w-full h-1/10 items-center bg-amber-400 pl-15 font-bold name-3xl">
        {name ? `Meeting with ${name}` : "Schedule a Meeting"}
      </header>
      <div className="w-full h-2 md:flex hidden bg-[#E9EAEB]" />
      <main className="flex w-full h-full md:w-[560px] mx-auto py-3 px-15 md:px-5 bg-blue-400">
        {children}
      </main>
    </div>
  );
}
