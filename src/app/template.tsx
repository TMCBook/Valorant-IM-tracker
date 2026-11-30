/**
 * Unlike layout.tsx, a template re-mounts on every navigation, so the
 * fade-up animation on .page-enter replays each time you change pages.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
