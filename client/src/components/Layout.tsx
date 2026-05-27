import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Home, BookOpen, Sparkles, Heart, ScrollText } from "lucide-react";
import { Wordmark } from "./Brand";
import { MiniRadioPlayer } from "./MiniRadioPlayer";
import { useRadio } from "./RadioContext";
import { useUser } from "@/lib/local";

// Bottom nav — 4 items only.
const NAV = [
  { href: "/", label: "Home", icon: Home, testid: "nav-home" },
  { href: "/journal", label: "Journal", icon: Heart, testid: "nav-journal" },
  { href: "/bible", label: "Bible", icon: BookOpen, testid: "nav-bible" },
  { href: "/sanctuary", label: "Sanctuary", icon: Sparkles, testid: "nav-sanctuary" },
];

// Desktop left rail keeps Plans as an extra link (still reachable on mobile via Home quick link).
const DESKTOP_EXTRAS = [
  { href: "/plans", label: "Plans", icon: ScrollText, testid: "nav-plans" },
];

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { user } = useUser();
  const radio = useRadio();
  const radioActive = !!radio.station;

  const isActive = (href: string) => location === href || (href !== "/" && location.startsWith(href));

  const initials = user.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "S";

  return (
    <div className="min-h-screen relative">
      {/* Desktop left rail */}
      <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-64 border-r border-white/[0.06] bg-black/40 backdrop-blur-xl flex-col p-6 z-30">
        <Link href="/" data-testid="link-home-brand">
          <Wordmark className="cursor-pointer mb-10" />
        </Link>
        <nav className="flex flex-col gap-1 flex-1">
          {[...NAV, ...DESKTOP_EXTRAS].map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm cursor-pointer transition-colors border-l-2 ${
                    active
                      ? "bg-white/[0.06] text-primary border-l-primary"
                      : "border-l-transparent text-muted-foreground hover:text-foreground hover:bg-white/[0.04]"
                  }`}
                  data-testid={item.testid}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>
        <Link href="/profile">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer hover:bg-white/[0.04] transition-colors mt-auto" data-testid="link-profile">
            <div className="h-8 w-8 rounded-full bg-white/[0.06] border border-white/[0.12] flex items-center justify-center text-xs font-medium text-primary">
              {initials}
            </div>
            <div className="flex-1 text-sm">
              <div className="font-medium">{user.name}</div>
              <div className="text-xs text-muted-foreground">Selah</div>
            </div>
          </div>
        </Link>
      </aside>

      {/* Mobile header */}
      <header className="md:hidden sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-white/[0.06] px-4 h-14 flex items-center justify-between">
        <Link href="/" data-testid="link-home-mobile">
          <Wordmark />
        </Link>
        <Link href="/profile">
          <div className="h-9 w-9 rounded-full bg-white/[0.06] border border-white/[0.12] flex items-center justify-center text-xs font-medium text-primary cursor-pointer" data-testid="link-profile-mobile">
            {initials}
          </div>
        </Link>
      </header>

      {/* Main content */}
      <main className={`md:ml-64 ${radioActive ? "pb-44 md:pb-32" : "pb-28 md:pb-12"}`}>
        <div className="max-w-screen-sm md:max-w-screen-md mx-auto w-full px-4 md:px-8 py-6 md:py-10">
          {children}
        </div>
      </main>

      <MiniRadioPlayer />

      {/* Mobile bottom nav — 4 items */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-xl border-t border-white/[0.06] pb-[env(safe-area-inset-bottom)]">
        <div className="flex items-center justify-around h-16 px-2">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg cursor-pointer min-w-[52px] transition-colors ${
                    active ? "text-primary" : "text-muted-foreground"
                  }`}
                  data-testid={`bottom-${item.testid}`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-[10px] font-medium">{item.label}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
