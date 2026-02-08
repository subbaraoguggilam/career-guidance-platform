import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg hover:opacity-80">
          Career Guidance
        </Link>
        <nav className="flex gap-6 text-sm text-slate-600 dark:text-slate-400">
          <Link href="/explore" className="hover:text-foreground">
            Explore
          </Link>
          <Link href="/assess" className="hover:text-foreground">
            Assess
          </Link>
          <Link href="/paths" className="hover:text-foreground">
            Paths
          </Link>
        </nav>
      </div>
    </header>
  );
}
