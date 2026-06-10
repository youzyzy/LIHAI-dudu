import React, { useState } from 'react';
import { Camera, Clock, ChevronLeft, Plus, Minus, Check } from 'lucide-react';
import {
  WashiTape,
  StickyNote,
  PaperRuledLines,
  NotebookMarginLine,
  ChineseHandwritten,
  HandwrittenLabel,
  EmojiRating,
  TagChip,
  PencilDivider,
  PaperTextarea,
} from './SharedElements';

const LOCATIONS = ['家里', '宿舍', '餐厅', '食堂', '办公室', '路上', '咖啡厅', '其他'];
const COMPANIONS = ['独自', '家人', '朋友', '同事', '伴侣'];
const MEDIA = ['手机', '电视', '电脑', '音乐', '播客', '无'];
const HUNGER_TIMING = ['15分钟', '30分钟', '1小时', '2小时', '3小时+'];

interface FormState {
  foodDesc: string;
  photoTaken: boolean;
  startTime: string;
  endTime: string;
  chewFreq: number;
  location: string;
  companions: string[];
  media: string[];
  satisfaction: number;
  hungerReturn: string;
  moodBefore: number;
  notes: string;
}

function TimeInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex-1">
      <ChineseHandwritten size="sm" color="var(--muted-foreground)" className="block mb-1">
        {label}
      </ChineseHandwritten>
      <input
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full outline-none bg-transparent border-b-2 pb-1 text-center"
        style={{
          fontFamily: "'Caveat', cursive",
          fontSize: '20px',
          color: 'var(--foreground)',
          borderColor: 'var(--paper-margin)',
          caretColor: 'var(--accent)',
        }}
      />
    </div>
  );
}

function Section({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="px-6 pb-5">
      <div className="flex items-center gap-2 mb-3">
        <span style={{ fontSize: '18px' }}>{icon}</span>
        <ChineseHandwritten size="base" color="var(--primary)">
          {title}
        </ChineseHandwritten>
      </div>
      {children}
    </div>
  );
}

function ChewCounter({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <button
        onClick={() => onChange(Math.max(0, value - 5))}
        className="w-10 h-10 rounded-full flex items-center justify-center transition-transform active:scale-90"
        style={{ background: 'var(--muted)', border: '2px dashed var(--border)' }}
      >
        <Minus size={16} style={{ color: 'var(--foreground)' }} />
      </button>
      <div className="text-center">
        <HandwrittenLabel size="2xl" color="var(--primary)">
          {value}
        </HandwrittenLabel>
        <ChineseHandwritten size="sm" color="var(--muted-foreground)" className="block">
          次/分钟
        </ChineseHandwritten>
      </div>
      <button
        onClick={() => onChange(value + 5)}
        className="w-10 h-10 rounded-full flex items-center justify-center transition-transform active:scale-90"
        style={{ background: 'var(--primary)', border: 'none' }}
      >
        <Plus size={16} style={{ color: 'var(--primary-foreground)' }} />
      </button>
    </div>
  );
}

export function MealEntryPage({ onBack }: { onBack: () => void }) {
  const [form, setForm] = useState<FormState>({
    foodDesc: '',
    photoTaken: false,
    startTime: '12:00',
    endTime: '12:28',
    chewFreq: 15,
    location: '',
    companions: [],
    media: [],
    satisfaction: 0,
    hungerReturn: '',
    moodBefore: 0,
    notes: '',
  });

  const [saved, setSaved] = useState(false);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const toggleArr = (key: 'companions' | 'media', val: string) => {
    setForm((prev) => {
      const arr = prev[key];
      const next = arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];
      return { ...prev, [key]: next };
    });
  };

  const durationMinutes = (() => {
    const [sh, sm] = form.startTime.split(':').map(Number);
    const [eh, em] = form.endTime.split(':').map(Number);
    const diff = (eh * 60 + em) - (sh * 60 + sm);
    return diff > 0 ? diff : '--';
  })();

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto" style={{ background: 'var(--background)' }}>
      {/* Header */}
      <div
        className="sticky top-0 z-30 px-4 py-3 flex items-center gap-3"
        style={{
          background: 'var(--card)',
          borderBottom: '1px solid var(--border)',
          boxShadow: '0 2px 8px rgba(139,94,60,0.08)',
        }}
      >
        {/* using <button> instead of kit component: no kit present, raw button is appropriate here */}
        <button onClick={onBack} className="p-1">
          <ChevronLeft size={22} style={{ color: 'var(--foreground)' }} />
        </button>
        <div className="flex-1">
          <ChineseHandwritten size="lg" color="var(--primary)">
            用餐记录
          </ChineseHandwritten>
          <HandwrittenLabel size="sm" color="var(--muted-foreground)" className="block">
            Meal Entry · 2026年6月5日
          </HandwrittenLabel>
        </div>
        <WashiTape
          color="#F2DBA4"
          width="50px"
          rotation="-2deg"
          pattern="dots"
          className="top-2 right-16"
        />
        <button
          onClick={handleSave}
          className="px-3 py-1.5 rounded-xl flex items-center gap-1 transition-all"
          style={{
            background: saved ? 'var(--secondary)' : 'var(--primary)',
            color: 'var(--primary-foreground)',
          }}
        >
          {saved && <Check size={14} />}
          <ChineseHandwritten size="sm" color="var(--primary-foreground)">
            {saved ? '已保存' : '保存'}
          </ChineseHandwritten>
        </button>
      </div>

      {/* Meal number badge */}
      <div className="px-6 pt-4 pb-2 flex items-center gap-3">
        <StickyNote color="#FFF3A3" rotation="-1.5deg" className="rounded-lg px-3 py-1">
          <ChineseHandwritten size="sm" color="var(--foreground)">
            🍽️ 第 1 餐
          </ChineseHandwritten>
        </StickyNote>
        <StickyNote color="#D6F0D6" rotation="1deg" className="rounded-lg px-3 py-1">
          <ChineseHandwritten size="sm" color="var(--foreground)">
            🕐 午餐
          </ChineseHandwritten>
        </StickyNote>
      </div>

      {/* === SECTION: Food Description === */}
      <Section icon="✏️" title="食物描述">
        <div
          className="rounded-xl p-4 relative overflow-hidden"
          style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
            minHeight: '120px',
          }}
        >
          <PaperRuledLines />
          <NotebookMarginLine />
          <div className="pl-12 relative z-10">
            <PaperTextarea
              value={form.foodDesc}
              onChange={(v) => update('foodDesc', v)}
              placeholder="今天吃了什么？描述食物、口感、分量... (What did you eat?)"
              rows={4}
            />
          </div>
        </div>
      </Section>

      <PencilDivider />

      {/* === SECTION: Food Photo === */}
      <Section icon="📷" title="食物照片">
        {/* using <button> instead of kit: no kit present */}
        <button
          onClick={() => update('photoTaken', true)}
          className="w-full rounded-xl overflow-hidden relative transition-transform active:scale-[0.98]"
          style={{
            border: form.photoTaken ? '2px solid var(--secondary)' : '2px dashed var(--border)',
            background: form.photoTaken ? 'var(--muted)' : 'var(--card)',
            aspectRatio: '4/3',
          }}
        >
          {form.photoTaken ? (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2">
              <span style={{ fontSize: '40px' }}>🥗</span>
              <ChineseHandwritten size="sm" color="var(--secondary)">
                已拍照 · 点击重拍
              </ChineseHandwritten>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: 'var(--muted)' }}
              >
                <Camera size={28} style={{ color: 'var(--muted-foreground)' }} />
              </div>
              <ChineseHandwritten size="base" color="var(--muted-foreground)">
                拍摄食物照片
              </ChineseHandwritten>
              <HandwrittenLabel size="sm" color="var(--muted-foreground)">
                Tap to take a photo of your meal
              </HandwrittenLabel>
            </div>
          )}
          {/* Polaroid border decoration */}
          <WashiTape
            color="#F2C4C4"
            width="70px"
            rotation="2deg"
            pattern="stripes"
            className="top-2 left-2"
          />
        </button>
      </Section>

      <PencilDivider />

      {/* === SECTION: Time & Duration === */}
      <Section icon="⏱️" title="进食时间">
        <div
          className="rounded-xl p-4"
          style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
        >
          <div className="flex gap-4 items-center">
            <TimeInput
              label="开始时间"
              value={form.startTime}
              onChange={(v) => update('startTime', v)}
            />
            <div className="flex flex-col items-center">
              <span style={{ color: 'var(--muted-foreground)', fontSize: '18px' }}>→</span>
            </div>
            <TimeInput
              label="结束时间"
              value={form.endTime}
              onChange={(v) => update('endTime', v)}
            />
          </div>

          <div
            className="mt-4 pt-3 flex items-center justify-center gap-3"
            style={{ borderTop: '1px dashed var(--border)' }}
          >
            <Clock size={16} style={{ color: 'var(--accent)' }} />
            <ChineseHandwritten size="base" color="var(--foreground)">
              进食时长：
            </ChineseHandwritten>
            <HandwrittenLabel size="xl" color="var(--primary)">
              {durationMinutes} {typeof durationMinutes === 'number' ? '分钟' : ''}
            </HandwrittenLabel>
          </div>
        </div>
      </Section>

      <PencilDivider />

      {/* === SECTION: Chewing Frequency === */}
      <Section icon="🦷" title="咀嚼频率估计">
        <div
          className="rounded-xl p-5"
          style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
        >
          <ChewCounter
            value={form.chewFreq}
            onChange={(v) => update('chewFreq', v)}
          />
          <div className="mt-3 flex justify-between">
            {[5, 10, 15, 20, 25, 30].map((n) => (
              <button
                key={n}
                onClick={() => update('chewFreq', n)}
                className="text-xs px-1.5 py-0.5 rounded"
                style={{
                  fontFamily: "'Caveat', cursive",
                  fontSize: '13px',
                  background: form.chewFreq === n ? 'var(--primary)' : 'var(--muted)',
                  color: form.chewFreq === n ? 'var(--primary-foreground)' : 'var(--muted-foreground)',
                  transition: 'all 0.15s',
                }}
              >
                {n}
              </button>
            ))}
          </div>
          <HandwrittenLabel size="sm" color="var(--muted-foreground)" className="block mt-2 text-center">
            Estimated chews per minute
          </HandwrittenLabel>
        </div>
      </Section>

      <PencilDivider />

      {/* === SECTION: Eating Location === */}
      <Section icon="📍" title="进食地点">
        <div className="flex flex-wrap gap-2">
          {LOCATIONS.map((loc) => (
            <TagChip
              key={loc}
              label={loc}
              active={form.location === loc}
              onClick={() => update('location', form.location === loc ? '' : loc)}
              color="var(--primary)"
            />
          ))}
        </div>
      </Section>

      <PencilDivider />

      {/* === SECTION: Companions === */}
      <Section icon="👥" title="用餐陪伴">
        <div className="flex flex-wrap gap-2">
          {COMPANIONS.map((c) => (
            <TagChip
              key={c}
              label={c}
              active={form.companions.includes(c)}
              onClick={() => toggleArr('companions', c)}
              color="var(--secondary)"
            />
          ))}
        </div>
      </Section>

      <PencilDivider />

      {/* === SECTION: Phone/Media Usage === */}
      <Section icon="📱" title="手机及媒体使用">
        <div className="flex flex-wrap gap-2">
          {MEDIA.map((m) => (
            <TagChip
              key={m}
              label={m}
              active={form.media.includes(m)}
              onClick={() => toggleArr('media', m)}
              color="var(--accent)"
            />
          ))}
        </div>
      </Section>

      <PencilDivider />

      {/* === SECTION: Mood Before === */}
      <Section icon="🌱" title="餐前心情">
        <div
          className="rounded-xl p-4"
          style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
        >
          <ChineseHandwritten size="sm" color="var(--muted-foreground)" className="block mb-3 text-center">
            进食前的心情状态
          </ChineseHandwritten>
          <EmojiRating
            value={form.moodBefore}
            onChange={(v) => update('moodBefore', v)}
          />
          <div className="flex justify-between mt-2">
            <HandwrittenLabel size="sm" color="var(--muted-foreground)">很差</HandwrittenLabel>
            <HandwrittenLabel size="sm" color="var(--muted-foreground)">很好</HandwrittenLabel>
          </div>
        </div>
      </Section>

      <PencilDivider />

      {/* === SECTION: Post-meal Satisfaction === */}
      <Section icon="✨" title="餐后满足感">
        <div
          className="rounded-xl p-4"
          style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
        >
          <ChineseHandwritten size="sm" color="var(--muted-foreground)" className="block mb-3 text-center">
            用餐后的整体满足感
          </ChineseHandwritten>
          <EmojiRating
            value={form.satisfaction}
            onChange={(v) => update('satisfaction', v)}
          />
          <div className="flex justify-between mt-2">
            <HandwrittenLabel size="sm" color="var(--muted-foreground)">不满足</HandwrittenLabel>
            <HandwrittenLabel size="sm" color="var(--muted-foreground)">非常满足</HandwrittenLabel>
          </div>
        </div>
      </Section>

      <PencilDivider />

      {/* === SECTION: Hunger Return === */}
      <Section icon="🕐" title="饥饿感回归时间">
        <ChineseHandwritten size="sm" color="var(--muted-foreground)" className="block mb-2">
          预计多久后再次感到饥饿？
        </ChineseHandwritten>
        <div className="flex flex-wrap gap-2">
          {HUNGER_TIMING.map((t) => (
            <TagChip
              key={t}
              label={t}
              active={form.hungerReturn === t}
              onClick={() => update('hungerReturn', form.hungerReturn === t ? '' : t)}
              color="var(--accent)"
            />
          ))}
        </div>
      </Section>

      <PencilDivider />

      {/* === SECTION: Additional Notes === */}
      <Section icon="📝" title="补充备注">
        <div
          className="rounded-xl p-4 relative overflow-hidden"
          style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
            minHeight: '100px',
          }}
        >
          <PaperRuledLines />
          <NotebookMarginLine />
          <div className="pl-12 relative z-10">
            <PaperTextarea
              value={form.notes}
              onChange={(v) => update('notes', v)}
              placeholder="其他补充... (Any other notes?)"
              rows={3}
            />
          </div>
        </div>
      </Section>

      {/* Save button */}
      <div className="px-6 pb-8">
        <button
          onClick={handleSave}
          className="w-full py-4 rounded-2xl relative overflow-hidden transition-transform active:scale-[0.97]"
          style={{
            background: saved ? 'var(--secondary)' : 'var(--primary)',
            boxShadow: '0 6px 20px rgba(139, 94, 60, 0.3)',
            transition: 'background 0.3s ease',
          }}
        >
          <span
            className="flex items-center justify-center gap-2"
            style={{ fontFamily: "'Ma Shan Zheng', serif", fontSize: '18px', color: 'var(--primary-foreground)' }}
          >
            {saved ? <Check size={20} /> : ''}
            {saved ? '记录已保存 ✓' : '保存本次记录'}
          </span>
          {!saved && (
            <span
              className="block mt-0.5"
              style={{ fontFamily: "'Caveat', cursive", fontSize: '13px', color: 'rgba(251,247,238,0.7)' }}
            >
              Save Meal Entry
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
