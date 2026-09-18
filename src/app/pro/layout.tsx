import type { ReactNode } from "react";
import ProHeader from "@/components/pro/ProHeader";

export default function ProLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ProHeader />
      {children}
    </>
  );
}
