import { Bell, Moon, Sun, Edit2, Check } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useUser, useLocalState, useStreak } from "@/lib/local";
import { FooterAttribution } from "@/components/Brand";

export default function ProfilePage() {
  const { user, setUserName } = useUser();
  const streak = useStreak();
  const [dark, setDark] = useState(true);
  const [notifs, setNotifs] = useLocalState<boolean>("selah_notifs", true);
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(user.name);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const saveName = () => {
    const trimmed = nameInput.trim();
    if (trimmed) {
      setUserName(trimmed);
      toast.success("Name updated");
    }
    setEditingName(false);
  };

  const initials = (user.name || "S")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="h-20 w-20 rounded-full bg-white/[0.06] border border-white/[0.12] flex items-center justify-center text-2xl font-display text-foreground mx-auto mb-3">
          {initials}
        </div>

        {editingName ? (
          <div className="flex items-center gap-2 justify-center mt-2">
            <Input
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") saveName(); if (e.key === "Escape") setEditingName(false); }}
              className="max-w-[200px] text-center"
              autoFocus
              data-testid="input-display-name"
            />
            <button onClick={saveName} className="p-2 rounded-md hover:bg-white/[0.04]" aria-label="Save name">
              <Check className="h-4 w-4 text-foreground" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2 justify-center">
            <h1 className="font-display text-2xl" data-testid="text-profile-name">{user.name || "Friend"}</h1>
            <button
              onClick={() => { setNameInput(user.name); setEditingName(true); }}
              className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-white/[0.04]"
              aria-label="Edit name"
              data-testid="button-edit-name"
            >
              <Edit2 className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        <p className="text-xs text-muted-foreground mt-2 uppercase tracking-[0.16em]" data-testid="text-streak">
          {streak > 0 ? `${streak}-day streak` : "Begin today"}
        </p>
      </div>

      <div className="h-px bg-white/[0.06]" />

      <section>
        <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground mb-3">Settings</p>
        <div className="glass-card divide-y divide-white/[0.06]">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              {dark ? <Moon className="h-4 w-4 text-muted-foreground" /> : <Sun className="h-4 w-4 text-muted-foreground" />}
              <span className="text-sm">Dark mode</span>
            </div>
            <Switch checked={dark} onCheckedChange={setDark} data-testid="switch-dark-mode" />
          </div>
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <Bell className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Daily reminders</span>
            </div>
            <Switch checked={notifs} onCheckedChange={setNotifs} data-testid="switch-notifications" />
          </div>
        </div>
        <p className="text-[11px] text-muted-foreground/70 mt-3 px-1 leading-relaxed">
          Reminders use your device's local notification permission. Selah does not run a server — your data lives on this device only.
        </p>
      </section>

      <section>
        <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground mb-3">About</p>
        <div className="glass-card p-5 text-sm text-muted-foreground leading-relaxed">
          <p>Selah is a small, quiet devotional app. No accounts, no tracking, no ads — every reading, journal entry, and habit lives on this device.</p>
          <p className="mt-3 text-xs text-muted-foreground/80">Clearing browser data will erase your entries.</p>
        </div>
      </section>

      <div className="h-px bg-white/[0.06]" />
      <FooterAttribution />
    </div>
  );
}
