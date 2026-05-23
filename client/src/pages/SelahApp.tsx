// ============================================================
// SELAH LANE — Main App Shell
// Splash screen, emotional overlays, bottom navigation, mini player
// Design: Starfield Devotional — Cosmic Sacred Minimalism
// ============================================================

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, BookOpen, Heart, Music, Users, Bell, X, Moon } from 'lucide-react';
import { useApp, TabName } from '@/contexts/AppContext';
import HomeScreen from './tabs/HomeScreen';
import BibleScreen from './tabs/BibleScreen';
import PrayScreen from './tabs/PrayScreen';
import ListenScreen from './tabs/ListenScreen';
import CommunityScreen from './tabs/CommunityScreen';
import MiniPlayer from '@/components/MiniPlayer';

const tabs: { id: TabName; label: string; icon: React.FC<{ size?: number; className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'bible', label: 'Bible', icon: BookOpen },
  { id: 'pray', label: 'Pray', icon: Heart },
  { id: 'listen', label: 'Listen', icon: Music },
  { id: 'community', label: 'Community', icon: Users },
];

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

const pageTransition = {
  duration: 0.22,
  ease: [0.23, 1, 0.32, 1] as [number, number, number, number],
};

function TabContent({ activeTab }: { activeTab: TabName }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeTab}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={pageTransition}
        className="h-full"
      >
        {activeTab === 'home' && <HomeScreen />}
        {activeTab === 'bible' && <BibleScreen />}
        {activeTab === 'pray' && <PrayScreen />}
        {activeTab === 'listen' && <ListenScreen />}
        {activeTab === 'community' && <CommunityScreen />}
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Splash Screen ─────────────────────────────────────────
function SplashScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ background: 'linear-gradient(180deg, #0A192F 0%, #0D1F3C 60%, #0A192F 100%)' }}
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 50% 40% at 50% 45%, rgba(124,169,130,0.12) 0%, transparent 70%)' }}
      />
      
      {/* App Icon */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className="mb-6"
      >
        <img
          src="/icons/icon-192.png"
          alt="Selah Lane"
          className="w-24 h-24 rounded-3xl"
          style={{ boxShadow: '0 0 40px rgba(124,169,130,0.3)' }}
        />
      </motion.div>

      {/* App Name */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="text-2xl font-bold text-[#E0E0E0] mb-2"
        style={{ fontFamily: 'Playfair Display, serif', letterSpacing: '0.05em' }}
      >
        Selah Lane
      </motion.h1>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="text-sm text-[#7CA982] tracking-[0.15em]"
        style={{ fontFamily: 'Lato, sans-serif' }}
      >
        Pause. Reflect. Be Still.
      </motion.p>

      {/* Subtle loading indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.4 }}
        className="absolute bottom-16"
      >
        <div className="flex gap-1.5">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-[#7CA982]"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Daily Encouragement Popup ─────────────────────────────
function DailyEncouragement({ onClose }: { onClose: () => void }) {
  const hour = new Date().getHours();
  const isNight = hour >= 21 || hour < 6;
  
  const message = isNight
    ? "You made it through another day. Rest now. God is with you."
    : "A new day, a new mercy. He is making all things new.";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[90] flex items-center justify-center px-8"
      style={{ background: 'rgba(10, 25, 47, 0.88)', backdropFilter: 'blur(12px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
        className="rounded-3xl p-8 text-center max-w-sm w-full"
        style={{
          background: 'linear-gradient(180deg, rgba(13,31,60,0.95) 0%, rgba(10,25,47,0.98) 100%)',
          border: '1px solid rgba(124,169,130,0.2)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(124,169,130,0.08)',
        }}
        onClick={e => e.stopPropagation()}
      >
        <div className="mb-4">
          {isNight ? (
            <Moon size={32} className="text-[#88BDBF] mx-auto" />
          ) : (
            <Heart size={32} className="text-[#D98A94] mx-auto" />
          )}
        </div>
        <p
          className="text-[#E0E0E0] text-lg leading-relaxed mb-6"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          {message}
        </p>
        <button
          onClick={onClose}
          className="px-6 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 active:scale-95"
          style={{
            background: 'rgba(124,169,130,0.2)',
            color: '#7CA982',
            border: '1px solid rgba(124,169,130,0.3)',
            fontFamily: 'Lato, sans-serif',
          }}
        >
          Thank You, Lord
        </button>
      </motion.div>
    </motion.div>
  );
}

// ─── Personal Welcome (one-time) ───────────────────────────
function PersonalWelcome({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[90] flex items-center justify-center px-8"
      style={{ background: 'rgba(10, 25, 47, 0.92)', backdropFilter: 'blur(12px)' }}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        className="rounded-3xl p-8 text-center max-w-sm w-full"
        style={{
          background: 'linear-gradient(180deg, rgba(13,31,60,0.95) 0%, rgba(10,25,47,0.98) 100%)',
          border: '1px solid rgba(217,138,148,0.2)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(217,138,148,0.08)',
        }}
      >
        <div className="mb-4">
          <Heart size={32} className="text-[#D98A94] mx-auto" fill="#D98A94" />
        </div>
        <p
          className="text-[#E0E0E0] text-xl leading-relaxed mb-2"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Built with love
        </p>
        <p
          className="text-[#A0A0A0] text-sm mb-6 leading-relaxed"
          style={{ fontFamily: 'Lato, sans-serif' }}
        >
          for LaTisha Lane.
        </p>
        <p
          className="text-[#88BDBF] text-xs mb-6 italic"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          "He who began a good work in you will carry it on to completion."
          <br />
          <span className="text-[#7CA982] not-italic">— Philippians 1:6</span>
        </p>
        <button
          onClick={onClose}
          className="px-6 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 active:scale-95"
          style={{
            background: 'rgba(217,138,148,0.2)',
            color: '#D98A94',
            border: '1px solid rgba(217,138,148,0.3)',
            fontFamily: 'Lato, sans-serif',
          }}
        >
          Enter My Sanctuary
        </button>
      </motion.div>
    </motion.div>
  );
}

// ─── Notification Permission Prompt ────────────────────────
function NotificationPrompt({ onClose }: { onClose: () => void }) {
  const handleEnable = async () => {
    try {
      if ('Notification' in window) {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          // Show a test notification
          new Notification('Selah Lane', {
            body: 'Daily encouragement reminders are now on 🙏',
            icon: '/icons/icon-192.png',
          });
        }
      }
    } catch { /* ignore */ }
    localStorage.setItem('selah_notif_asked', 'true');
    onClose();
  };

  const handleSkip = () => {
    localStorage.setItem('selah_notif_asked', 'true');
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[90] flex items-end justify-center pb-8 px-5"
      style={{ background: 'rgba(10, 25, 47, 0.7)', backdropFilter: 'blur(8px)' }}
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
        className="rounded-3xl p-6 max-w-sm w-full"
        style={{
          background: 'linear-gradient(180deg, rgba(13,31,60,0.98) 0%, rgba(10,25,47,1) 100%)',
          border: '1px solid rgba(136,189,191,0.2)',
          boxShadow: '0 -10px 40px rgba(0,0,0,0.3)',
        }}
      >
        <div className="flex items-start gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(136,189,191,0.15)' }}
          >
            <Bell size={22} className="text-[#88BDBF]" />
          </div>
          <div className="flex-1">
            <p className="text-[#E0E0E0] font-semibold text-base mb-1" style={{ fontFamily: 'Lato, sans-serif' }}>
              Daily Encouragement
            </p>
            <p className="text-[#A0A0A0] text-sm leading-relaxed" style={{ fontFamily: 'Lato, sans-serif' }}>
              Would you like daily encouragement reminders? A gentle word to start or end your day.
            </p>
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <button
            onClick={handleSkip}
            className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all duration-200 active:scale-95"
            style={{
              color: '#A0A0A0',
              border: '1px solid rgba(255,255,255,0.1)',
              fontFamily: 'Lato, sans-serif',
            }}
          >
            Not Now
          </button>
          <button
            onClick={handleEnable}
            className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all duration-200 active:scale-95"
            style={{
              background: 'rgba(136,189,191,0.2)',
              color: '#88BDBF',
              border: '1px solid rgba(136,189,191,0.3)',
              fontFamily: 'Lato, sans-serif',
            }}
          >
            Yes, Please
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Bedtime Mode Indicator ────────────────────────────────
function BedtimeIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute top-3 right-4 z-30 flex items-center gap-1.5 px-3 py-1.5 rounded-full"
      style={{
        background: 'rgba(136,189,191,0.12)',
        border: '1px solid rgba(136,189,191,0.2)',
      }}
    >
      <Moon size={12} className="text-[#88BDBF]" />
      <span className="text-[10px] text-[#88BDBF] font-semibold" style={{ fontFamily: 'Lato, sans-serif' }}>
        Bedtime Mode
      </span>
    </motion.div>
  );
}

export default function SelahApp() {
  const { activeTab, setActiveTab, audio } = useApp();
  const hasMiniPlayer = audio.currentTrack !== null && activeTab !== 'listen';

  // Splash screen state
  const [showSplash, setShowSplash] = useState(true);

  // Emotional overlays
  const [showWelcome, setShowWelcome] = useState(false);
  const [showDailyEncouragement, setShowDailyEncouragement] = useState(false);
  const [showNotifPrompt, setShowNotifPrompt] = useState(false);

  // Bedtime mode (9pm - 6am)
  const hour = new Date().getHours();
  const isBedtime = hour >= 21 || hour < 6;

  // After splash completes, show emotional overlays in sequence
  const handleSplashComplete = () => {
    setShowSplash(false);

    // Check if first-ever visit
    const hasVisited = localStorage.getItem('selah_welcomed');
    if (!hasVisited) {
      localStorage.setItem('selah_welcomed', 'true');
      setTimeout(() => setShowWelcome(true), 400);
      return;
    }

    // Check if daily encouragement should show (once per day)
    const today = new Date().toDateString();
    const lastEncouragement = localStorage.getItem('selah_last_encouragement');
    if (lastEncouragement !== today) {
      localStorage.setItem('selah_last_encouragement', today);
      setTimeout(() => setShowDailyEncouragement(true), 400);
      return;
    }

    // Check if notification prompt should show (once ever, after 2nd visit)
    const visitCount = parseInt(localStorage.getItem('selah_visit_count') || '0') + 1;
    localStorage.setItem('selah_visit_count', String(visitCount));
    const notifAsked = localStorage.getItem('selah_notif_asked');
    if (visitCount >= 2 && !notifAsked && 'Notification' in window) {
      setTimeout(() => setShowNotifPrompt(true), 600);
    }
  };

  const handleWelcomeClose = () => {
    setShowWelcome(false);
    // After welcome, show daily encouragement
    const today = new Date().toDateString();
    localStorage.setItem('selah_last_encouragement', today);
    setTimeout(() => setShowDailyEncouragement(true), 300);
  };

  const handleDailyClose = () => {
    setShowDailyEncouragement(false);
    // After daily encouragement, check notification prompt
    const visitCount = parseInt(localStorage.getItem('selah_visit_count') || '1');
    const notifAsked = localStorage.getItem('selah_notif_asked');
    if (visitCount >= 2 && !notifAsked && 'Notification' in window) {
      setTimeout(() => setShowNotifPrompt(true), 400);
    }
  };

  return (
    <div
      className="flex flex-col h-screen max-w-[480px] mx-auto relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0A192F 0%, #0D1F3C 100%)',
        // Bedtime mode: slightly dimmer
        filter: isBedtime ? 'brightness(0.92)' : 'none',
      }}
    >
      {/* Splash Screen */}
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      </AnimatePresence>

      {/* Emotional Overlays */}
      <AnimatePresence>
        {showWelcome && <PersonalWelcome onClose={handleWelcomeClose} />}
      </AnimatePresence>
      <AnimatePresence>
        {showDailyEncouragement && <DailyEncouragement onClose={handleDailyClose} />}
      </AnimatePresence>
      <AnimatePresence>
        {showNotifPrompt && <NotificationPrompt onClose={() => setShowNotifPrompt(false)} />}
      </AnimatePresence>

      {/* Bedtime mode indicator */}
      {isBedtime && !showSplash && <BedtimeIndicator />}

      {/* Main scrollable content area */}
      <div
        className="flex-1 overflow-y-auto overflow-x-hidden"
        style={{
          paddingBottom: hasMiniPlayer ? '140px' : '80px',
        }}
      >
        <TabContent activeTab={activeTab} />
      </div>

      {/* Mini Audio Player (above bottom nav) */}
      <AnimatePresence>
        {hasMiniPlayer && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="absolute bottom-[80px] left-0 right-0 z-40 px-3"
          >
            <MiniPlayer onExpand={() => setActiveTab('listen')} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation Bar */}
      <nav
        className="absolute bottom-0 left-0 right-0 z-50 glass border-t border-white/10"
        style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
      >
        <div className="flex items-center justify-around px-2 pt-2 pb-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl relative min-w-[44px] min-h-[44px] justify-center transition-all duration-200"
                aria-label={tab.label}
                aria-current={isActive ? 'page' : undefined}
              >
                <motion.div
                  animate={{
                    scale: isActive ? 1.1 : 1,
                    opacity: isActive ? 1 : 0.5,
                  }}
                  transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                >
                  <Icon
                    size={22}
                    className={isActive ? 'text-[#7CA982]' : 'text-[#A0A0A0]'}
                  />
                </motion.div>
                <span
                  className="text-[10px] font-semibold tracking-wide transition-colors duration-200"
                  style={{
                    color: isActive ? '#7CA982' : '#A0A0A0',
                    fontFamily: 'Lato, sans-serif',
                  }}
                >
                  {tab.label}
                </span>
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full"
                    style={{
                      background: '#7CA982',
                      boxShadow: '0 0 8px #7CA982',
                    }}
                    transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
