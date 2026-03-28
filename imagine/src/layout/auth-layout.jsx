import React from "react";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <main className="relative flex min-h-[calc(100vh-3.5rem)] w-full items-center justify-center overflow-hidden bg-slate-50 px-4 py-8 dark:bg-[#09090b]">
      {/* Ambient blobs */}
      <div className="blob-violet pointer-events-none absolute -left-40 -top-40 h-[35rem] w-[35rem] rounded-full" />
      <div className="blob-pink pointer-events-none absolute -bottom-40 -right-40 h-[35rem] w-[35rem] rounded-full" />
      {/* Grid */}
      <div className="grid-bg pointer-events-none absolute inset-0" />

      <div className="relative z-10 w-full max-w-[26rem]">
        <Outlet />
      </div>
    </main>
  );
};

export default AuthLayout;
