import type { Metadata } from "next";
import Link from "next/link";
import { Geist } from "next/font/google";
import NavLink from "@/components/NavLink";
import SeasonPicker from "@/components/SeasonPicker";
import { getViewer } from "@/lib/auth";
import { seasonContext } from "@/lib/season";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IM Valorant Tracker",
  description: "Stats, match history and standings for our intramural Valorant league.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [viewer, season] = await Promise.all([getViewer(), seasonContext()]);
  return (
    <html lang="en">
      <body className={`${geist.variable} antialiased bg-zinc-950 text-zinc-100 min-h-screen`}>
        <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/75 backdrop-blur-md">
          <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 text-sm">
            <Link href="/" className="brand font-bold text-rose-400">IM Valorant</Link>
            {season.selected && (
              <SeasonPicker
                seasons={season.all.map((s) => ({ name: s.name, is_current: s.is_current }))}
                selected={season.selected.name}
              />
            )}
            <NavLink href="/players">Players</NavLink>
            <NavLink href="/teams">Teams</NavLink>
            <NavLink href="/matches">Matches</NavLink>
            <NavLink href="/leaderboards">Leaderboards</NavLink>
            <div className="ml-auto flex items-center gap-4">
              {viewer?.canUpload && (
                <Link href="/upload" className="btn btn-primary btn-sm">
                  Upload result
                </Link>
              )}
              {viewer?.isAdmin && <NavLink href="/admin">Admin</NavLink>}
              <NavLink href={viewer ? "/account" : "/login"}>{viewer ? "Account" : "Sign in"}</NavLink>
            </div>
          </nav>
        </header>
        {season.archived && (
          <div className="border-b border-amber-900/60 bg-amber-950/40">
            <p className="mx-auto max-w-6xl px-4 py-2 text-sm text-amber-200">
              You&apos;re viewing <b>{season.selected!.name}</b>, an archived season. Pick{" "}
              <b>{season.current?.name}</b> in the season menu to see the current one.
            </p>
          </div>
        )}
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
