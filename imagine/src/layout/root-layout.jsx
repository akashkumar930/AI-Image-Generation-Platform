import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/context/auth-context";
import { Toaster } from "@/components/ui/sonner";

const RootLayout = () => {
  return (
    <AuthProvider>
      <ThemeProvider defaultTheme="dark" storageKey="imagine-ui-theme">
        {/* Live animated background */}
        <div className="live-bg">
          <div className="live-bg-orb" />
          <div className="live-bg-orb" />
          <div className="live-bg-orb" />
          <div className="live-bg-grid" />
        </div>

        <div className="flex min-h-screen w-full flex-col">
          <Navbar />
          <div className="flex flex-1 flex-col overflow-y-auto">
            <Outlet />
          </div>
        </div>
        <Toaster />
      </ThemeProvider>
    </AuthProvider>
  );
};

export default RootLayout;
