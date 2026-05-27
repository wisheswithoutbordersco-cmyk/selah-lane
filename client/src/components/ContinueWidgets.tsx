import { Link } from "wouter";
import { BookOpen, Headphones, ChevronRight } from "lucide-react";
import { usePlans, useSermons } from "@/lib/local";

export function ContinueWidgets() {
  const { activePlans } = usePlans();
  const { activeSermons } = useSermons();

  if (activePlans.length === 0 && activeSermons.length === 0) return null;

  return (
    <div className="space-y-3" data-testid="continue-widgets">
      {activePlans.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground px-1">Continue reading</h3>
          {activePlans.slice(0, 2).map((p) => {
            const nd = p.next_day ?? 1;
            const pct = Math.round(((nd - 1) / p.days.length) * 100);
            return (
              <Link key={p.slug} href={`/plans/${p.slug}/day/${nd}`}>
                <div
                  className="glass-card block px-4 py-3 cursor-pointer hover:bg-card/80 transition-colors"
                  data-testid={`link-continue-plan-${p.slug}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-white/[0.06] border border-white/[0.10] flex items-center justify-center flex-shrink-0">
                      <BookOpen className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{p.title}</p>
                      <p className="text-xs text-muted-foreground">
                        Day {nd} of {p.days.length} · {pct}%
                      </p>
                      <div className="mt-1.5 h-1 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full bg-primary/60"
                          style={{ width: `${pct}%` }}
                          data-testid={`progress-plan-${p.slug}`}
                        />
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {activeSermons.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground px-1">Continue listening</h3>
          {activeSermons.slice(0, 2).map((s) => {
            const pos = s.progress?.position_sec ?? 0;
            const dur = s.duration_sec ?? 0;
            const pct = dur > 0 ? Math.round((pos / dur) * 100) : 0;
            return (
              <Link key={s.id} href="/sanctuary/sermons">
                <div
                  className="glass-card block px-4 py-3 cursor-pointer hover:bg-card/80 transition-colors"
                  data-testid={`link-continue-sermon-${s.slug}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-white/[0.06] border border-white/[0.10] flex items-center justify-center flex-shrink-0">
                      <Headphones className="h-5 w-5 text-secondary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{s.title}</p>
                      <p className="text-xs text-muted-foreground truncate">{s.speaker} · {pct}%</p>
                      <div className="mt-1.5 h-1 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full bg-secondary/60"
                          style={{ width: `${pct}%` }}
                          data-testid={`progress-sermon-${s.slug}`}
                        />
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
