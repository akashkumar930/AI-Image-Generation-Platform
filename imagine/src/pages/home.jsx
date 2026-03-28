import React from "react";
import GenerateImage from "@/components/generate-image";

const Home = () => {
  return (
    <main className="relative flex min-h-[calc(100vh-3.5rem)] w-full flex-col items-center justify-start overflow-hidden bg-slate-50 px-6 py-12 dark:bg-[#09090b]">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(124,58,237,0.1)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute right-[-15rem] top-40 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(219,39,119,0.06)_0%,transparent_70%)]" />
      <div className="grid-bg pointer-events-none absolute inset-0" />

      <div className="relative z-10 flex w-full justify-center">
        <GenerateImage />
      </div>
    </main>
  );
};

export default Home;
