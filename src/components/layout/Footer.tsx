import Link from "next/link";

const linkClass =
  "inline-flex min-h-11 items-center text-gray-300 hover:text-pink-300 transition-colors duration-150";

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
        <p className="text-gray-400">LionCrossDev</p>
        <nav aria-label="Legal" className="flex gap-6">
          <Link href="/privacy" className={linkClass}>Privacy policy</Link>
          <Link href="/terms" className={linkClass}>Terms of service</Link>
        </nav>
      </div>
    </footer>
  );
}
