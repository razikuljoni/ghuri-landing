import Link from "next/link";
import { GhuriMark } from "@/components/ghuri/ui";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-screen flex-col items-center justify-center bg-mango px-5 py-24 text-center">
      <GhuriMark className="h-20 w-20" />
      <h1 className="font-display mt-8 text-[clamp(3rem,9vw,6rem)] leading-[0.9]">Lost your ghuri?</h1>
      <p className="mt-5 max-w-md text-lg leading-snug font-medium opacity-80">
        The page you were looking for flew away. It may have been moved, renamed, or never existed at all.
      </p>
      <Link href="/" className="gh-btn mt-8 rounded-full bg-ink px-7 py-4 text-lg font-extrabold text-paper">
        Fly back home
      </Link>
      <p className="mt-6 text-sm font-bold opacity-80">Ghuri — demo concept. No real money moves here.</p>
    </main>
  );
}
