import { useState } from 'react';
import { Check, Feather } from 'lucide-react';
import {
  WashiTape,
  StickyNote,
  PaperRuledLines,
  NotebookMarginLine,
  ChineseHandwritten,
  HandwrittenLabel,
  PencilDivider,
  PaperTextarea,
} from './SharedElements';

const PROMPTS = [
  {
    id: 'mindfulness',
    icon: '🌸',
    zh: '今日最印象深刻的一餐是哪餐？当时的感受是什么？',
    en: 'Which meal was most memorable today? How did it feel?',
    color: '#FFF3A3',
    rotation: '-1deg',
  },
  {
    id: 'speed',
    icon: '⏳',
    zh: '今天进食速度如何？是否注意到自己在咀嚼？',
    en: 'How was your eating pace today? Did you notice your chewing?',
    color: '#FFD6D6',
    rotation: '1.2deg',
  },
  {
    id: 'environment',
    icon: '🌿',
    zh: '进食环境对今天的饮食体验有什么影响？',
    en: 'How did your eating environment influence your meal experience?',
    color: '#D6F0D6',
    rotation: '-0.5deg',
  },
  {
    id: 'hunger',
    icon: '🌡️',
    zh: '今天能够清楚感受到饥饿信号和饱腹感吗？',
    en: 'Were you able to sense hunger and fullness cues clearly today?',
    color: '#D6E8FF',
    rotation: '0.8deg',
  },
  {
    id: 'distraction',
    icon: '📱',
    zh: '手机/媒体的使用如何影响了你的进食专注度？',
    en: 'How did phone/media use affect your eating focus?',
    color: '#E8D6F0',
    rotation: '-1.5deg',
  },
];

const RESEARCH_OBSERVATIONS = [
  {
    id: 'obs1',
    label: '今日整体进食速度评估',
    en: 'Overall eating speed assessment',
    options: ['非常慢', '较慢', '适中', '较快', '非常快'],
  },
  {
    id: 'obs2',
    label: '主观饥饿感水平（全天平均）',
    en: 'Subjective hunger level (daily avg)',
    options: ['1', '2', '3', '4', '5', '6', '7'],
  },
];

function PromptCard({
  prompt,
  value,
  onChange,
}: {
  prompt: (typeof PROMPTS)[0];
  value: string;
  onChange: (v: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mb-5">
      <StickyNote color={prompt.color} rotation={prompt.rotation} className="rounded-xl mb-2">
        <button
          className="w-full text-left"
          onClick={() => setExpanded(!expanded)}
        >
          <div className="flex items-start gap-2">
            <span style={{ fontSize: '20px', flexShrink: 0 }}>{prompt.icon}</span>
            <div className="flex-1">
              <ChineseHandwritten size="base" color="var(--foreground)" className="block">
                {prompt.zh}
              </ChineseHandwritten>
              <HandwrittenLabel size="sm" color="var(--muted-foreground)" className="block mt-1">
                {prompt.en}
              </HandwrittenLabel>
            </div>
            <span
              className="ml-2 flex-shrink-0"
              style={{
                color: 'var(--muted-foreground)',
                transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s',
                fontSize: '14px',
              }}
            >
              ▼
            </span>
          </div>
        </button>
      </StickyNote>

      {expanded && (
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
              value={value}
              onChange={onChange}
              placeholder="写下你的想法... (Write your thoughts here)"
              rows={4}
            />
          </div>
        </div>
      )}

      {value && !expanded && (
        <div
          className="px-4 py-2 rounded-lg relative overflow-hidden"
          style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}
        >
          <NotebookMarginLine />
          <div className="pl-10">
            <ChineseHandwritten size="sm" color="var(--muted-foreground)">
              {value.length > 60 ? value.slice(0, 60) + '...' : value}
            </ChineseHandwritten>
          </div>
        </div>
      )}
    </div>
  );
}

export function DailyReflectionPage() {
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [obsValues, setObsValues] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const [overallNote, setOverallNote] = useState('');
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);

  const toggleMood = (key: string) => {
    setSelectedMoods((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const setResponse = (id: string, value: string) => {
    setResponses((prev) => ({ ...prev, [id]: value }));
  };

  const completedCount = PROMPTS.filter((p) => responses[p.id]?.trim()).length;

  return (
    <div className="flex-1 overflow-y-auto" style={{ background: 'var(--background)' }}>
      {/* Washi tape header accents */}
      <WashiTape
        color="#D4C4E8"
        width="140px"
        rotation="-2deg"
        pattern="stripes"
        className="top-4 left-0"
      />
      <WashiTape
        color="#F2DBA4"
        width="90px"
        rotation="1.5deg"
        pattern="dots"
        className="top-4 right-4"
      />

      {/* Header */}
      <div className="px-6 pt-10 pb-4">
        <div className="flex items-start gap-3">
          <Feather size={22} style={{ color: 'var(--accent)', marginTop: '4px' }} />
          <div>
            <ChineseHandwritten size="2xl" color="var(--primary)" className="block">
              每日反思
            </ChineseHandwritten>
            <HandwrittenLabel size="base" color="var(--muted-foreground)" className="block mt-0.5">
              Daily Reflection · 2026年6月5日
            </HandwrittenLabel>
          </div>
        </div>

        {/* Progress bar */}
        <div
          className="mt-4 rounded-full overflow-hidden"
          style={{ background: 'var(--muted)', height: '8px' }}
        >
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${(completedCount / PROMPTS.length) * 100}%`,
              background: 'var(--accent)',
            }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <ChineseHandwritten size="sm" color="var(--muted-foreground)">
            已完成 {completedCount}/{PROMPTS.length} 个问题
          </ChineseHandwritten>
          <HandwrittenLabel size="sm" color="var(--muted-foreground)">
            {Math.round((completedCount / PROMPTS.length) * 100)}% done
          </HandwrittenLabel>
        </div>
      </div>

      {/* Prompts section */}
      <div className="px-6 pb-2">
        <div className="flex items-center gap-2 mb-4">
          <span style={{ fontSize: '18px' }}>💬</span>
          <ChineseHandwritten size="base" color="var(--primary)">
            反思提示
          </ChineseHandwritten>
          <HandwrittenLabel size="sm" color="var(--muted-foreground)" className="ml-1">
            Reflection Prompts
          </HandwrittenLabel>
        </div>

        {PROMPTS.map((prompt) => (
          <PromptCard
            key={prompt.id}
            prompt={prompt}
            value={responses[prompt.id] || ''}
            onChange={(v) => setResponse(prompt.id, v)}
          />
        ))}
      </div>

      <PencilDivider label="研究观察" />

      {/* Research observations */}
      <div className="px-6 pb-4">
        <div className="flex items-center gap-2 mb-4">
          <span style={{ fontSize: '18px' }}>🔬</span>
          <ChineseHandwritten size="base" color="var(--primary)">
            研究观察指标
          </ChineseHandwritten>
        </div>

        {RESEARCH_OBSERVATIONS.map((obs) => (
          <div key={obs.id} className="mb-4">
            <ChineseHandwritten size="sm" color="var(--foreground)" className="block mb-2">
              {obs.label}
            </ChineseHandwritten>
            <HandwrittenLabel size="sm" color="var(--muted-foreground)" className="block mb-2">
              {obs.en}
            </HandwrittenLabel>
            <div className="flex gap-2 flex-wrap">
              {obs.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => setObsValues((prev) => ({ ...prev, [obs.id]: opt }))}
                  className="px-3 py-1.5 rounded-lg border transition-all"
                  style={{
                    fontFamily: "'Ma Shan Zheng', serif",
                    fontSize: '14px',
                    background: obsValues[obs.id] === opt ? 'var(--primary)' : 'var(--card)',
                    color: obsValues[obs.id] === opt ? 'var(--primary-foreground)' : 'var(--foreground)',
                    borderColor: obsValues[obs.id] === opt ? 'var(--primary)' : 'var(--border)',
                    transform: obsValues[obs.id] === opt ? 'scale(1.05)' : 'scale(1)',
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <PencilDivider label="研究者备忘" />

      {/* Overall notes for researcher */}
      <div className="px-6 pb-4">
        <StickyNote color="#FFF3A3" rotation="-0.5deg" className="rounded-xl mb-3">
          <div className="flex gap-2">
            <span style={{ fontSize: '18px' }}>📌</span>
            <ChineseHandwritten size="sm" color="var(--foreground)">
              研究员可在此记录额外观察、异常情况或今日特殊事件
            </ChineseHandwritten>
          </div>
        </StickyNote>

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
              value={overallNote}
              onChange={setOverallNote}
              placeholder="研究者备注... (Researcher notes — special circumstances, deviations, additional observations)"
              rows={5}
            />
          </div>
        </div>
      </div>

      {/* Mood & wellbeing quick capture */}
      <div className="px-6 pb-4">
        <div className="flex items-center gap-2 mb-3">
          <span style={{ fontSize: '18px' }}>🌙</span>
          <ChineseHandwritten size="base" color="var(--primary)">
            今日整体状态
          </ChineseHandwritten>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: '😴', label: '疲惫', key: 'tired' },
            { icon: '😊', label: '愉快', key: 'happy' },
            { icon: '😰', label: '压力大', key: 'stressed' },
            { icon: '🤔', label: '分心', key: 'distracted' },
            { icon: '😌', label: '平静', key: 'calm' },
            { icon: '😤', label: '忙碌', key: 'busy' },
          ].map((mood) => {
            const isSelected = selectedMoods.includes(mood.key);
            return (
              <button
                key={mood.key}
                onClick={() => toggleMood(mood.key)}
                className="py-3 rounded-xl flex flex-col items-center gap-1 transition-all"
                style={{
                  background: isSelected ? 'var(--accent)' : 'var(--card)',
                  border: `1.5px solid ${isSelected ? 'var(--accent)' : 'var(--border)'}`,
                  transform: isSelected ? 'scale(1.04)' : 'scale(1)',
                }}
              >
                <span style={{ fontSize: '24px' }}>{mood.icon}</span>
                <ChineseHandwritten size="sm" color={isSelected ? 'var(--accent-foreground)' : 'var(--foreground)'}>
                  {mood.label}
                </ChineseHandwritten>
              </button>
            );
          })}
        </div>
      </div>

      {/* Save button */}
      <div className="px-6 pb-8">
        <button
          onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }}
          className="w-full py-4 rounded-2xl relative overflow-hidden transition-transform active:scale-[0.97]"
          style={{
            background: saved ? 'var(--secondary)' : 'var(--accent)',
            boxShadow: '0 6px 20px rgba(212, 133, 106, 0.3)',
            transition: 'background 0.3s',
          }}
        >
          <span
            className="flex items-center justify-center gap-2"
            style={{ fontFamily: "'Ma Shan Zheng', serif", fontSize: '18px', color: 'var(--accent-foreground)' }}
          >
            {saved && <Check size={18} />}
            {saved ? '反思已保存 ✓' : '保存今日反思'}
          </span>
          {!saved && (
            <span
              className="block mt-0.5"
              style={{ fontFamily: "'Caveat', cursive", fontSize: '13px', color: 'rgba(251,247,238,0.75)' }}
            >
              Save Daily Reflection
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
