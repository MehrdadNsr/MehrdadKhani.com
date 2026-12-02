import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <p className="bg-gradient-to-br from-indigo-500 to-rose-500 bg-clip-text text-7xl font-bold tracking-tighter text-transparent">404</p>
      <h1 className="text-2xl font-semibold tracking-tight">This page isn&apos;t here anymore</h1>
      <p className="max-w-sm text-balance text-muted-foreground">
        The old blog and tools were retired. Everything I&apos;m building now is on the home page.
      </p>
      <Link href="/" className="rounded-xl border border-border px-4 py-2 text-sm font-medium hover:bg-muted">
        Back to the work
      </Link>
    </div>
  );
}
