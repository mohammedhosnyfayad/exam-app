import Link from "next/link";
import { FolderCode } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-blue-50 p-6 text-center font-geist-mono">
      <FolderCode className="size-14 fill-blue-600 text-white" />

      <h1 className="mt-4 text-7xl font-bold text-blue-600 sm:text-9xl">404</h1>

      <h2 className="mt-2 text-xl font-semibold text-gray-800">
        Page Not Found
      </h2>

      <p className="mt-2 max-w-sm text-sm text-gray-500">
        The page you are looking for doesnt exist or has been moved.
      </p>

      <Link
        href="/diplomas"
        className="mt-6 bg-blue-600 px-6 py-3 text-sm text-white hover:bg-blue-700"
      >
        Back to Diplomas
      </Link>
    </main>
  );
}