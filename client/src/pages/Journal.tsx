import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Heart, Sparkles, MoreVertical, Check, Trash2, Pencil, Flame } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import {
  usePrayers,
  useGratitude,
  useSurrenders,
  type Prayer,
  type GratitudeEntry,
  type SurrenderEntry,
} from "@/lib/local";

const PRAYER_CATS = ["Family", "Healing", "Gratitude", "Strength", "Guidance", "Other"] as const;
const MOODS: { v: string; label: string }[] = [
  { v: "grateful", label: "Grateful" },
  { v: "peaceful", label: "Peaceful" },
  { v: "hopeful", label: "Hopeful" },
  { v: "joyful", label: "Joyful" },
  { v: "reflective", label: "Reflective" },
];

export default function JournalPage() {
  return (
    <div>
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-1">The Journal</p>
        <h1 className="font-display text-2xl md:text-[28px] text-foreground">A record of what you carry.</h1>
      </div>
      <Tabs defaultValue="prayers">
        <TabsList className="bg-transparent gap-2 mb-6 flex-wrap" data-testid="tabs-journal">
          <TabsTrigger value="prayers" data-testid="tab-prayers">Prayers</TabsTrigger>
          <TabsTrigger value="gratitude" data-testid="tab-gratitude">Gratitude</TabsTrigger>
          <TabsTrigger value="surrender" data-testid="tab-surrender">Surrender</TabsTrigger>
          <TabsTrigger value="answered" data-testid="tab-answered">Answered</TabsTrigger>
        </TabsList>
        <TabsContent value="prayers"><PrayersList /></TabsContent>
        <TabsContent value="gratitude"><GratitudeView /></TabsContent>
        <TabsContent value="surrender"><SurrenderView /></TabsContent>
        <TabsContent value="answered"><AnsweredView /></TabsContent>
      </Tabs>
    </div>
  );
}

function PrayersList() {
  const { activePrayers } = usePrayers();
  const [openNew, setOpenNew] = useState(false);

  return (
    <div className="space-y-3">
      {activePrayers.length === 0 && (
        <div className="glass-card p-8 text-center text-muted-foreground">
          <Heart className="h-6 w-6 mx-auto mb-3 text-foreground/30" />
          <p className="font-display text-lg text-foreground/80">Your sanctuary is quiet.</p>
          <p className="text-sm mt-1">Share your first prayer.</p>
        </div>
      )}
      {activePrayers.map((p) => <PrayerCard key={p.id} p={p} />)}

      <Dialog open={openNew} onOpenChange={setOpenNew}>
        <DialogTrigger asChild>
          <button
            className="fixed bottom-24 md:bottom-8 right-4 md:right-8 z-30 h-14 w-14 rounded-full bg-white/[0.08] border border-white/[0.12] text-foreground flex items-center justify-center shadow-lg hover:scale-105 transition-transform hover:bg-white/[0.12]"
            data-testid="button-new-prayer"
          >
            <Plus className="h-6 w-6" />
          </button>
        </DialogTrigger>
        <PrayerForm onClose={() => setOpenNew(false)} />
      </Dialog>
    </div>
  );
}

function PrayerCard({ p }: { p: Prayer }) {
  const [editOpen, setEditOpen] = useState(false);
  const { markAnswered, remove, update } = usePrayers();

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
      <div className="glass-card p-5" data-testid={`card-prayer-${p.id}`}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-white/[0.12] text-muted-foreground">
                {p.category}
              </span>
              {p.is_private && <span className="text-[10px] text-muted-foreground">Private</span>}
            </div>
            <h3 className="font-display text-lg" data-testid={`text-prayer-title-${p.id}`}>{p.title}</h3>
            <p className="text-sm text-muted-foreground mt-1.5 whitespace-pre-wrap">{p.body}</p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-1.5 rounded-md hover:bg-accent/40" data-testid={`menu-prayer-${p.id}`}><MoreVertical className="h-4 w-4 text-muted-foreground" /></button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setEditOpen(true)} data-testid={`menu-edit-${p.id}`}><Pencil className="h-3.5 w-3.5 mr-2" /> Edit</DropdownMenuItem>
              <DropdownMenuItem onClick={() => { remove(p.id); toast.success("Prayer removed"); }} data-testid={`menu-delete-${p.id}`}><Trash2 className="h-3.5 w-3.5 mr-2" /> Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <button
          onClick={() => { markAnswered(p.id); toast.success("Marked as answered. Praise."); }}
          className="mt-4 flex items-center gap-1.5 text-xs text-foreground/60 hover:text-foreground/90 transition-colors"
          data-testid={`button-answer-${p.id}`}
        >
          <Check className="h-3.5 w-3.5" /> Mark as answered
        </button>
      </div>
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <PrayerForm onClose={() => setEditOpen(false)} initial={p} onUpdate={(patch) => update(p.id, patch)} />
      </Dialog>
    </motion.div>
  );
}

function PrayerForm({ onClose, initial, onUpdate }: { onClose: () => void; initial?: Prayer; onUpdate?: (patch: Partial<Prayer>) => void }) {
  const { addPrayer } = usePrayers();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [body, setBody] = useState(initial?.body ?? "");
  const [category, setCategory] = useState(initial?.category ?? "Other");
  const [isPrivate, setIsPrivate] = useState(initial?.is_private ?? false);

  const save = () => {
    if (initial && onUpdate) {
      onUpdate({ title, body, category, is_private: isPrivate });
      toast.success("Prayer updated");
    } else {
      addPrayer({ title, body, category, is_private: isPrivate });
      toast.success("Prayer saved");
    }
    onClose();
  };

  return (
    <DialogContent className="max-w-lg">
      <DialogHeader>
        <DialogTitle className="font-display text-xl">{initial ? "Edit prayer" : "New prayer"}</DialogTitle>
      </DialogHeader>
      <div className="space-y-4">
        <div>
          <Label htmlFor="title">Title</Label>
          <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What's on your heart?" data-testid="input-prayer-title" />
        </div>
        <div>
          <Label htmlFor="body">Prayer</Label>
          <Textarea id="body" rows={5} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Write your prayer…" data-testid="input-prayer-body" />
        </div>
        <div>
          <Label>Category</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger data-testid="select-prayer-category"><SelectValue /></SelectTrigger>
            <SelectContent>
              {PRAYER_CATS.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor="private">Private prayer</Label>
          <Switch id="private" checked={isPrivate} onCheckedChange={setIsPrivate} data-testid="switch-prayer-private" />
        </div>
      </div>
      <DialogFooter>
        <Button variant="ghost" onClick={onClose} data-testid="button-cancel-prayer">Cancel</Button>
        <Button onClick={save} disabled={!title || !body} data-testid="button-save-prayer">Save</Button>
      </DialogFooter>
    </DialogContent>
  );
}

function GratitudeView() {
  const { entries, addEntry } = useGratitude();
  const [body, setBody] = useState("");
  const [mood, setMood] = useState<string>("grateful");
  const [expandDay, setExpandDay] = useState<number | null>(null);

  const now = new Date();
  const year = now.getFullYear();
  const monthN = now.getMonth();
  const daysInMonth = new Date(year, monthN + 1, 0).getDate();
  const firstWeekday = new Date(year, monthN, 1).getDay();
  const daysWithEntries = new Set(
    entries.map((e) => new Date(e.created_at).getDate())
  );

  const save = () => {
    if (!body) return;
    addEntry(body, mood);
    setBody("");
    toast.success("Gratitude recorded");
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-5">
        <Textarea
          rows={3}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Today I'm grateful for…"
          className="bg-transparent border-0 focus-visible:ring-0 resize-none"
          data-testid="input-gratitude-body"
        />
        <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-border/40">
          {MOODS.map((m) => (
            <button
              key={m.v}
              onClick={() => setMood(m.v)}
              className={`text-[11px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full border transition-colors ${mood === m.v ? "bg-white/[0.10] border-white/[0.20] text-foreground" : "border-border/40 text-muted-foreground hover:text-foreground hover:border-white/[0.12]"}`}
              data-testid={`mood-${m.v}`}
              aria-label={m.label}
            >
              {m.label}
            </button>
          ))}
          <Button size="sm" className="ml-auto" disabled={!body} onClick={save} data-testid="button-save-gratitude">
            Save
          </Button>
        </div>
      </div>

      <div>
        <div className="text-xs uppercase tracking-[0.16em] text-muted-foreground mb-3">This month</div>
        <div className="grid grid-cols-7 gap-1.5 max-w-xs">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <div key={i} className="text-[10px] text-center text-muted-foreground/60">{d}</div>
          ))}
          {Array.from({ length: firstWeekday }).map((_, i) => <div key={`b${i}`} />)}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const has = daysWithEntries.has(day);
            return (
              <button
                key={day}
                onClick={() => setExpandDay(has ? day : null)}
                className={`relative aspect-square rounded-md text-[10px] flex items-center justify-center border ${
                  has ? "border-white/[0.15] text-foreground bg-white/[0.04]" : "border-border/30 text-muted-foreground/60"
                }`}
                data-testid={`gratitude-day-${day}`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      {expandDay !== null && (
        <div className="space-y-2">
          {entries.filter((e) => new Date(e.created_at).getDate() === expandDay).map((e) => (
            <div key={e.id} className="glass-card p-4">
              <div className="text-xs text-muted-foreground mb-1">
                {MOODS.find((m) => m.v === e.mood)?.label ?? e.mood} · {new Date(e.created_at).toLocaleString()}
              </div>
              <p className="text-sm whitespace-pre-wrap">{e.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SurrenderView() {
  const { surrenders, addSurrender, release, burn } = useSurrenders();
  const [openNew, setOpenNew] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const create = () => {
    addSurrender(title, body);
    setTitle("");
    setBody("");
    setOpenNew(false);
    toast.success("Held before God");
  };

  return (
    <div className="space-y-4">
      <div className="glass-card p-5" data-testid="surrender-intro">
        <div className="flex items-center gap-2 mb-2">
          <Flame className="h-4 w-4 text-muted-foreground" />
          <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">A practice of release</p>
        </div>
        <p className="text-sm text-foreground/85 leading-relaxed">
          Write down what you cannot carry. Hold it for as long as you need. When you're ready, burn it — and it's gone.
        </p>
      </div>

      <Dialog open={openNew} onOpenChange={setOpenNew}>
        <DialogTrigger asChild>
          <button
            className="fixed bottom-24 md:bottom-8 right-4 md:right-8 z-30 h-14 w-14 rounded-full bg-white/[0.08] border border-white/[0.12] text-foreground flex items-center justify-center shadow-lg hover:scale-105 transition-transform hover:bg-white/[0.12]"
            data-testid="button-new-surrender"
          >
            <Plus className="h-6 w-6" />
          </button>
        </DialogTrigger>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">What are you releasing?</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="s-title">Title</Label>
              <Input id="s-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Name what weighs on you" data-testid="input-surrender-title" />
            </div>
            <div>
              <Label htmlFor="s-body">Words</Label>
              <Textarea id="s-body" rows={6} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Pour it out here…" data-testid="input-surrender-body" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpenNew(false)} data-testid="button-cancel-surrender">Cancel</Button>
            <Button onClick={create} disabled={!title || !body} data-testid="button-save-surrender">Hold it</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {surrenders.length === 0 && (
        <div className="glass-card p-8 text-center text-muted-foreground">
          <Flame className="h-6 w-6 mx-auto mb-3 text-foreground/20" />
          <p className="font-display text-lg text-foreground/80">Nothing to release yet.</p>
          <p className="text-sm mt-1">When you're ready, write what you cannot carry.</p>
        </div>
      )}

      <div className="space-y-3">
        {surrenders.map((s) => <SurrenderCard key={s.id} s={s} onRelease={() => release(s.id)} onBurn={() => burn(s.id)} />)}
      </div>
    </div>
  );
}

function SurrenderCard({ s, onRelease, onBurn }: { s: SurrenderEntry; onRelease: () => void; onBurn: () => void }) {
  const [phase, setPhase] = useState<"idle" | "burning" | "gone">("idle");

  const startBurn = () => {
    setPhase("burning");
    setTimeout(() => {
      setPhase("gone");
      onBurn();
      toast.success("Released — and gone.");
    }, 4800);
  };

  return (
    <AnimatePresence>
      {phase !== "gone" && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
        >
          <div
            className={`glass-card p-5 relative overflow-hidden ${phase === "burning" ? "ember-flicker" : ""}`}
            data-testid={`card-surrender-${s.id}`}
          >
            {phase === "burning" && (
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.5, 0.7, 0.3, 0] }}
                transition={{ duration: 4.8, times: [0, 0.2, 0.5, 0.8, 1] }}
                style={{ background: "radial-gradient(ellipse at 50% 100%, hsla(0 0% 100% / 0.08), transparent 75%)" }}
              />
            )}
            <div className="flex items-start justify-between gap-3 relative">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-white/[0.10] text-muted-foreground">
                    {s.status === "released" ? "Released" : "Held"}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {new Date(s.created_at).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="font-display text-lg" data-testid={`text-surrender-title-${s.id}`}>{s.title}</h3>
                <p className="text-sm text-muted-foreground mt-1.5 whitespace-pre-wrap">{s.body}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/[0.06]">
              {s.status === "held" && (
                <button
                  onClick={onRelease}
                  disabled={phase !== "idle"}
                  className="text-xs px-3 py-1.5 rounded-md border border-white/[0.08] hover:bg-white/[0.04] text-foreground/80"
                  data-testid={`button-release-${s.id}`}
                >
                  Release
                </button>
              )}
              <button
                onClick={startBurn}
                disabled={phase !== "idle"}
                className="text-xs px-3 py-1.5 rounded-md border border-white/[0.10] hover:bg-white/[0.04] text-foreground/70 flex items-center gap-1.5 ml-auto"
                data-testid={`button-burn-${s.id}`}
              >
                <Flame className="h-3.5 w-3.5" /> {phase === "burning" ? "Burning…" : "Burn it"}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function AnsweredView() {
  const { answeredPrayers } = usePrayers();
  return (
    <div className="space-y-3">
      {answeredPrayers.length === 0 && (
        <div className="glass-card p-8 text-center text-muted-foreground">
          <Sparkles className="h-6 w-6 mx-auto mb-3 text-foreground/20" />
          <p className="font-display text-lg text-foreground/80">No testimonies yet.</p>
          <p className="text-sm mt-1">Answered prayers will gather here.</p>
        </div>
      )}
      {answeredPrayers.map((p) => (
        <div key={p.id} className="glass-card p-5" data-testid={`answered-${p.id}`}>
          <div className="flex items-center gap-2 mb-2 text-foreground/60 text-xs">
            <Sparkles className="h-3.5 w-3.5" /> Answered
            {p.answered_at && <span className="text-muted-foreground ml-auto">{new Date(p.answered_at).toLocaleDateString()}</span>}
          </div>
          <h3 className="font-display text-lg">{p.title}</h3>
          <p className="text-sm text-muted-foreground mt-1.5">{p.body}</p>
        </div>
      ))}
    </div>
  );
}
