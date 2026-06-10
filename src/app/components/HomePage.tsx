import { BookOpen, Camera, Pencil, Clock } from 'lucide-react';
import {
  WashiTape,
  StickyNote,
  ProgressRing,
  ChineseHandwritten,
  HandwrittenLabel,
  SpiralBinding,
  PaperRuledLines,
  NotebookMarginLine,
} from './SharedElements';

const STUDY_TOTAL_DAYS = 14;
const CURRENT_DAY = 9;
const progress = (CURRENT_DAY / STUDY_TOTAL_DAYS) * 100;

const recentEntries = [
  {
    id: 1,
    date: '6月4日',
    weekday: '周三',
    meals: 3,
    note: '午饭吃得很慢，心情不错',
    duration: '28分钟',
    color: '#FFF3A3',
    rotation: '-1deg',
  },
  {
    id: 2,
    date: '6月3日',
    weekday: '周二',
    meals: 2,
    note: '边看手机边吃，没注意咀嚼',
    duration: '12分钟',
    color: '#FFD6D6',
    rotation: '1.5deg',
  },
  {
    id: 3,
    date: '6月2日',
    weekday: '周一',
    meals: 3,
    note: '和朋友一起吃饭，聊天很愉快',
    duration: '35分钟',
    color: '#D6F0D6',
    rotation: '-0.5deg',
  },
];

export function HomePage({ onStartEntry }: { onStartEntry: () => void }) {
  return (
    <div className="flex-1 overflow-y-auto relative" style={{ background: 'var(--background)' }}>
      {/* Header washi tape accent */}
      <WashiTape
        color="#F2C4C4"
        width="160px"
        rotation="-1.5deg"
        pattern="dots"
        className="top-3 left-4"
      />
      <WashiTape
        color="#C4D9C4"
        width="100px"
        rotation="1deg"
        pattern="stripes"
        className="top-3 right-6"
      />

      {/* Header */}
      <div className="px-6 pt-10 pb-4 relative">
        <div className="flex items-start justify-between">
          <div>
            <ChineseHandwritten size="2xl" className="block leading-tight" color="var(--primary)">
              正念饮食日记
            </ChineseHandwritten>
            <HandwrittenLabel size="base" color="var(--muted-foreground)" className="block mt-1">
              Mindful Eating Diary
            </HandwrittenLabel>
          </div>
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center"
            style={{ background: 'var(--muted)', border: '2px dashed var(--border)' }}
          >
            <span style={{ fontSize: '22px' }}>🌿</span>
          </div>
        </div>

        {/* Study progress card */}
        <div
          className="mt-5 rounded-2xl p-4 relative overflow-hidden"
          style={{
            background: 'var(--card)',
            boxShadow: '0 4px 16px rgba(139, 94, 60, 0.1), inset 0 1px 0 rgba(255,255,255,0.6)',
            border: '1px solid var(--border)',
          }}
        >
          <PaperRuledLines lineHeight={28} />
          <NotebookMarginLine />

          <div className="pl-12 flex items-center justify-between relative z-10">
            <div>
              <ChineseHandwritten size="sm" color="var(--muted-foreground)" className="block">
                研究进度
              </ChineseHandwritten>
              <div className="flex items-baseline gap-1 mt-1">
                <HandwrittenLabel size="2xl" color="var(--primary)">
                  第 {CURRENT_DAY} 天
                </HandwrittenLabel>
                <HandwrittenLabel size="sm" color="var(--muted-foreground)">
                  / {STUDY_TOTAL_DAYS}天
                </HandwrittenLabel>
              </div>
              <ChineseHandwritten size="sm" color="var(--secondary)" className="block mt-1">
                还有 {STUDY_TOTAL_DAYS - CURRENT_DAY} 天完成研究 ✨
              </ChineseHandwritten>
            </div>

            <ProgressRing
              progress={progress}
              size={74}
              strokeWidth={7}
              color="var(--primary)"
              trackColor="var(--muted)"
            >
              <div className="text-center">
                <HandwrittenLabel size="lg" color="var(--primary)">
                  {Math.round(progress)}%
                </HandwrittenLabel>
              </div>
            </ProgressRing>
          </div>

          {/* Progress dots row */}
          <div className="pl-12 mt-3 flex gap-1 flex-wrap relative z-10">
            {Array.from({ length: STUDY_TOTAL_DAYS }).map((_, i) => (
              <div
                key={i}
                className="w-5 h-5 rounded-full flex items-center justify-center"
                style={{
                  background: i < CURRENT_DAY ? 'var(--primary)' : 'var(--muted)',
                  boxShadow: i < CURRENT_DAY ? '0 2px 4px rgba(139,94,60,0.3)' : 'none',
                }}
              >
                {i < CURRENT_DAY && (
                  <span style={{ fontSize: '10px', color: 'var(--primary-foreground)' }}>✓</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Today's status */}
      <div className="px-6 pb-2">
        <div className="flex items-center gap-2 mb-3">
          <Pencil size={14} style={{ color: 'var(--accent)' }} />
          <ChineseHandwritten size="base" color="var(--foreground)">
            今日记录
          </ChineseHandwritten>
          <span
            className="ml-auto px-2 py-0.5 rounded-full text-xs"
            style={{
              background: 'var(--muted)',
              fontFamily: "'Caveat', cursive",
              color: 'var(--muted-foreground)',
            }}
          >
            2026年6月5日 · 周五
          </span>
        </div>

        {/* Today's entry status - not yet done */}
        <div
          className="rounded-xl p-4 mb-4 relative overflow-hidden"
          style={{
            background: 'var(--card)',
            border: '2px dashed var(--border)',
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: 'var(--muted)' }}
            >
              <span style={{ fontSize: '22px' }}>📒</span>
            </div>
            <div className="flex-1">
              <ChineseHandwritten size="base" className="block" color="var(--foreground)">
                今天还没有用餐记录
              </ChineseHandwritten>
              <HandwrittenLabel size="sm" color="var(--muted-foreground)" className="block">
                Tap below to log your first meal today
              </HandwrittenLabel>
            </div>
          </div>

          {/* Stats row */}
          <div
            className="mt-3 pt-3 flex gap-4"
            style={{ borderTop: '1px dashed var(--border)' }}
          >
            {[
              { icon: '🍽️', label: '用餐次数', value: '0 / 3' },
              { icon: '⏱️', label: '平均时长', value: '-- 分钟' },
              { icon: '😊', label: '平均满足', value: '--' },
            ].map((stat) => (
              <div key={stat.label} className="flex-1 text-center">
                <div style={{ fontSize: '18px' }}>{stat.icon}</div>
                <ChineseHandwritten size="sm" color="var(--muted-foreground)" className="block">
                  {stat.label}
                </ChineseHandwritten>
                <HandwrittenLabel size="base" color="var(--foreground)">
                  {stat.value}
                </HandwrittenLabel>
              </div>
            ))}
          </div>
        </div>

        {/* Start today's entry button */}
        <button
          onClick={onStartEntry}
          className="w-full py-4 rounded-2xl relative overflow-hidden transition-transform active:scale-[0.97]"
          style={{
            background: 'var(--primary)',
            boxShadow: '0 6px 20px rgba(139, 94, 60, 0.35), 0 2px 6px rgba(0,0,0,0.1)',
          }}
        >
          <WashiTape
            color="#F2DBA4"
            width="60px"
            rotation="-3deg"
            pattern="dots"
            className="top-1 left-4"
          />
          <span
            className="relative z-10 flex items-center justify-center gap-2"
            style={{ fontFamily: "'Ma Shan Zheng', serif", fontSize: '18px', color: 'var(--primary-foreground)' }}
          >
            <BookOpen size={18} />
            开始今日用餐记录
          </span>
          <span
            className="relative z-10 block mt-0.5"
            style={{ fontFamily: "'Caveat', cursive", fontSize: '13px', color: 'rgba(251,247,238,0.7)' }}
          >
            Start Today's Entry
          </span>
        </button>
      </div>

      {/* Recent entries section */}
      <div className="px-6 pb-6 mt-2">
        <div className="flex items-center gap-2 mb-3">
          <Clock size={14} style={{ color: 'var(--accent)' }} />
          <ChineseHandwritten size="base" color="var(--foreground)">
            近期记录
          </ChineseHandwritten>
        </div>

        <div className="flex flex-col gap-4">
          {recentEntries.map((entry, idx) => (
            <div key={entry.id} style={{ marginLeft: idx % 2 === 1 ? '12px' : '0px' }}>
              <StickyNote color={entry.color} rotation={entry.rotation} className="rounded-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <ChineseHandwritten size="base" color="var(--foreground)" className="block">
                      {entry.date} · {entry.weekday}
                    </ChineseHandwritten>
                    <ChineseHandwritten size="sm" color="var(--muted-foreground)" className="block mt-1">
                      {entry.note}
                    </ChineseHandwritten>
                  </div>
                  <div className="text-right ml-3">
                    <div
                      className="px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(0,0,0,0.08)' }}
                    >
                      <HandwrittenLabel size="sm" color="var(--foreground)">
                        {entry.meals} 餐
                      </HandwrittenLabel>
                    </div>
                    <ChineseHandwritten size="sm" color="var(--muted-foreground)" className="block mt-1">
                      均 {entry.duration}
                    </ChineseHandwritten>
                  </div>
                </div>
              </StickyNote>
            </div>
          ))}
        </div>
      </div>

      {/* Research note sticky */}
      <div className="px-6 pb-6">
        <StickyNote color="#D6E8FF" rotation="-0.8deg" className="rounded-lg">
          <div className="flex gap-2">
            <span style={{ fontSize: '20px' }}>📌</span>
            <div>
              <ChineseHandwritten size="sm" color="var(--foreground)" className="block">
                研究员备注
              </ChineseHandwritten>
              <HandwrittenLabel size="sm" color="var(--muted-foreground)" className="block mt-1">
                Please log meals within 30 min of finishing. Include drinks and snacks. Your data is confidential.
              </HandwrittenLabel>
            </div>
          </div>
        </StickyNote>
      </div>
    </div>
  );
}
