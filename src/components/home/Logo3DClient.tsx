"use client";

import dynamic from "next/dynamic";

import { Logo } from "@/components/Logo";

/** Loads the 3D logo only in the browser, so the server render stays light. */
export const Logo3DClient = dynamic(() => import("@/components/home/Logo3D").then((m) => m.Logo3D), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center opacity-70">
      <Logo size={120} />
    </div>
  ),
});
