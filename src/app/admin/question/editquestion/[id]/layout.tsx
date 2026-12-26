import { Suspense } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p className="p-10 text-center">Loading...</p>}>
      {children}
    </Suspense>
  );
}