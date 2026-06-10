import '@/styles/fonts.css';
import { useState } from 'react';
import { HomePage } from './components/HomePage';
import { MealEntryPage } from './components/MealEntryPage';
import { DailyReflectionPage } from './components/DailyReflectionPage';
import { WeeklySummaryPage } from './components/WeeklySummaryPage';

type Tab = 'home' | 'entry' | 'reflection' | 'summary';

const tabs: { id: Tab; icon: string; zh: string; en: string }[] = [
  { id: 'home', icon: '🏠', zh: '主页', en: 'Home' },
  { id: 'entry', icon: '📝', zh: '记录', en: 'Log' },
  { id: 'reflection', icon: '💭', zh: '反思', en: 'Reflect' },
  { id: 'summary', icon: '📊', zh: '总结', en: 'Summary' },
];

function PhoneStatusBar() {
  return (
    <div
      className="flex items-center justify-between px-5 py-2 flex-shrink-0"
      style={{ background: 'var(--card)', height: '44px' }}
    >
      <span style={{ fontFamily: "'Caveat', cursive", fontSize: '14px', color: 'var(--foreground)', fontWeight: 600 }}>
        9:41
      </span>
      <div className="w-24 h-6 rounded-full" style={{ background: 'var(--foreground)', opacity: 0.9 }} />
      <div className="flex items-center gap-1.5">
        {/* Signal bars */}
        <div className="flex items-end gap-0.5">
          {[6, 9, 12, 14].map((h, i) => (
            <div
              key={i}
              className="w-1 rounded-sm"
              style={{ height: `${h}px`, background: i < 3 ? 'var(--foreground)' : 'var(--muted)' }}
            />
          ))}
        </div>
        {/* WiFi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <path d="M8 9.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3z" fill="var(--foreground)" />
          <path d="M4.5 7.5C5.6 6.4 6.7 5.8 8 5.8s2.4.6 3.5 1.7" stroke="var(--foreground)" strokeWidth="1.3" strokeLinecap="round" fill="none" />
          <path d="M1.5 5C3.3 3.2 5.5 2 8 2s4.7 1.2 6.5 3" stroke="var(--foreground)" strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.5" />
        </svg>
        {/* Battery */}
        <div className="flex items-center">
          <div
            className="rounded-sm relative overflow-hidden"
            style={{ width: '22px', height: '12px', border: '1.5px solid var(--foreground)' }}
          >
            <div
              className="absolute left-0 top-0 bottom-0 rounded-sm"
              style={{ width: '80%', background: 'var(--foreground)' }}
            />
          </div>
          <div
            className="rounded-r-sm"
            style={{ width: '2px', height: '6px', background: 'var(--foreground)', marginLeft: '1px' }}
          />
        </div>
      </div>
    </div>
  );
}

function BottomNav({
  active,
  onChange,
}: {
  active: Tab;
  onChange: (t: Tab) => void;
}) {
  return (
    <div
      className="flex-shrink-0 flex items-center justify-around py-2 pb-4"
      style={{
        background: 'var(--card)',
        borderTop: '1px solid var(--border)',
        boxShadow: '0 -4px 16px rgba(139,94,60,0.08)',
      }}
    >
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all"
            style={{
              background: isActive ? 'var(--muted)' : 'transparent',
              transform: isActive ? 'scale(1.06)' : 'scale(1)',
              transition: 'all 0.2s ease',
            }}
          >
            <span style={{ fontSize: isActive ? '22px' : '20px', transition: 'font-size 0.2s' }}>
              {tab.icon}
            </span>
            <span
              style={{
                fontFamily: "'Ma Shan Zheng', serif",
                fontSize: '11px',
                color: isActive ? 'var(--primary)' : 'var(--muted-foreground)',
                fontWeight: isActive ? 600 : 400,
              }}
            >
              {tab.zh}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  const handleStartEntry = () => setActiveTab('entry');
  const handleBack = () => setActiveTab('home');

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        background: 'linear-gradient(135deg, #C9B99A 0%, #A89070 40%, #8A7055 100%)',
        backgroundImage: `
          linear-gradient(135deg, #C9B99A 0%, #A89070 40%, #8A7055 100%),
          url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")
        `,
      }}
    >
      {/* Phone frame */}
      <div
        className="relative flex flex-col overflow-hidden"
        style={{
          width: '390px',
          height: '844px',
          borderRadius: '44px',
          background: 'var(--background)',
          boxShadow: `
            0 0 0 10px #1A1A1A,
            0 0 0 11px #3A3A3A,
            0 40px 80px rgba(0,0,0,0.5),
            0 10px 30px rgba(0,0,0,0.3),
            inset 0 0 0 1px rgba(255,255,255,0.05)
          `,
        }}
      >
        {/* Paper texture overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
            opacity: 0.6,
          }}
        />

        {/* Status bar */}
        <PhoneStatusBar />

        {/* Content area */}
        <div className="flex-1 flex flex-col overflow-hidden relative z-10">
          {activeTab === 'home' && <HomePage onStartEntry={handleStartEntry} />}
          {activeTab === 'entry' && <MealEntryPage onBack={handleBack} />}
          {activeTab === 'reflection' && <DailyReflectionPage />}
          {activeTab === 'summary' && <WeeklySummaryPage />}
        </div>

        {/* Bottom navigation */}
        <div className="relative z-10">
          <BottomNav active={activeTab} onChange={setActiveTab} />
        </div>

        {/* Home indicator */}
        <div
          className="flex-shrink-0 flex items-center justify-center pb-2"
          style={{ height: '20px', background: 'var(--card)' }}
        >
          <div
            className="w-32 h-1 rounded-full"
            style={{ background: 'var(--foreground)', opacity: 0.3 }}
          />
        </div>
      </div>

      {/* Study label under phone */}
      <div
        className="absolute bottom-4 left-1/2 -translate-x-1/2"
        style={{ fontFamily: "'Caveat', cursive", fontSize: '14px', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.05em' }}
      >
        正念饮食研究项目 · Mindful Eating Study · IRB #2026-MEL-042
      </div>
    </div>
  );
}
