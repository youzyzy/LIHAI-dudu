import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import {
  WashiTape,
  StickyNote,
  ChineseHandwritten,
  HandwrittenLabel,
  PencilDivider,
} from './SharedElements';

const durationData = [
  { day: '周一', duration: 22, target: 25 },
  { day: '周二', duration: 12, target: 25 },
  { day: '周三', duration: 35, target: 25 },
  { day: '周四', duration: 18, target: 25 },
  { day: '周五', duration: 28, target: 25 },
  { day: '周六', duration: 40, target: 25 },
  { day: '周日', duration: 15, target: 25 },
];

const environmentData = [
  { name: '家里', value: 8, color: '#8FA98A' },
  { name: '餐厅', value: 5, color: '#D4856A' },
  { name: '食堂', value: 6, color: '#C4A882' },
  { name: '办公室', value: 3, color: '#B8866E' },
  { name: '其他', value: 2, color: '#E8C5A0' },
];

const chewData = [
  { day: '周一', chew: 14 },
  { day: '周二', chew: 11 },
  { day: '周三', chew: 18 },
  { day: '周四', chew: 13 },
  { day: '周五', chew: 16 },
  { day: '周六', chew: 20 },
  { day: '周日', chew: 12 },
];

const hungerPatterns = [
  { time: '早8时', hunger: 4.5 },
  { time: '早10时', hunger: 2.5 },
  { time: '午12时', hunger: 4.2 },
  { time: '午14时', hunger: 2.0 },
  { time: '下16时', hunger: 3.5 },
  { time: '晚18时', hunger: 4.8 },
  { time: '晚20时', hunger: 2.2 },
];

const findings = [
  {
    icon: '📉',
    zh: '工作日进食速度显著快于周末（均值差：15分钟）',
    en: 'Weekday meals significantly shorter than weekends (avg diff: 15 min)',
    color: '#FFD6D6',
    rotation: '-1.2deg',
  },
  {
    icon: '📱',
    zh: '手机使用与进食速度呈正相关（r=0.68）',
    en: 'Phone use positively correlated with eating speed (r=0.68)',
    color: '#FFF3A3',
    rotation: '1deg',
  },
  {
    icon: '👥',
    zh: '独自进食时平均咀嚼频率最低（11次/分钟）',
    en: 'Solo eating associated with lowest chewing freq (11 chews/min)',
    color: '#D6F0D6',
    rotation: '-0.5deg',
  },
  {
    icon: '🌱',
    zh: '满足感与进食时长正相关，与手机使用负相关',
    en: 'Satisfaction positively correlates with duration, negatively with phone use',
    color: '#D6E8FF',
    rotation: '1.5deg',
  },
];

function StatCard({
  icon,
  value,
  unit,
  label,
  sublabel,
  color = 'var(--card)',
}: {
  icon: string;
  value: string | number;
  unit?: string;
  label: string;
  sublabel?: string;
  color?: string;
}) {
  return (
    <div
      className="rounded-xl p-3 flex flex-col items-center gap-1"
      style={{
        background: color,
        border: '1px solid var(--border)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      }}
    >
      <span style={{ fontSize: '22px' }}>{icon}</span>
      <div className="flex items-baseline gap-0.5">
        <HandwrittenLabel size="xl" color="var(--primary)">
          {value}
        </HandwrittenLabel>
        {unit && (
          <ChineseHandwritten size="sm" color="var(--muted-foreground)">
            {unit}
          </ChineseHandwritten>
        )}
      </div>
      <ChineseHandwritten size="sm" color="var(--foreground)" className="text-center">
        {label}
      </ChineseHandwritten>
      {sublabel && (
        <HandwrittenLabel size="sm" color="var(--muted-foreground)" className="text-center">
          {sublabel}
        </HandwrittenLabel>
      )}
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="px-3 py-2 rounded-lg"
        style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          fontFamily: "'Caveat', cursive",
          fontSize: '14px',
          color: 'var(--foreground)',
        }}
      >
        <div>{label}</div>
        {payload.map((p: any, i: number) => (
          <div key={i} style={{ color: p.color }}>
            {p.name}: {p.value}{p.name === '时长' ? ' min' : p.name === '咀嚼' ? ' /min' : ''}
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function WeeklySummaryPage() {
  const avgDuration = Math.round(durationData.reduce((sum, d) => sum + d.duration, 0) / durationData.length);
  const avgChew = Math.round(chewData.reduce((sum, d) => sum + d.chew, 0) / chewData.length);

  return (
    <div className="flex-1 overflow-y-auto" style={{ background: 'var(--background)' }}>
      {/* Washi tape decoration */}
      <WashiTape
        color="#C4D9C4"
        width="120px"
        rotation="-1.5deg"
        pattern="stripes"
        className="top-3 left-2"
      />
      <WashiTape
        color="#F2C4C4"
        width="80px"
        rotation="2deg"
        pattern="dots"
        className="top-3 right-4"
      />

      {/* Header */}
      <div className="px-6 pt-10 pb-4">
        <ChineseHandwritten size="2xl" color="var(--primary)" className="block">
          本周总结
        </ChineseHandwritten>
        <HandwrittenLabel size="base" color="var(--muted-foreground)" className="block mt-0.5">
          Week 2 Summary · May 30 – Jun 5
        </HandwrittenLabel>
        <div className="flex gap-2 mt-2">
          <span
            className="px-2 py-0.5 rounded-full"
            style={{
              fontFamily: "'Caveat', cursive",
              fontSize: '13px',
              background: 'var(--secondary)',
              color: 'var(--secondary-foreground)',
            }}
          >
            研究第 8–14 天
          </span>
          <span
            className="px-2 py-0.5 rounded-full"
            style={{
              fontFamily: "'Caveat', cursive",
              fontSize: '13px',
              background: 'var(--muted)',
              color: 'var(--muted-foreground)',
            }}
          >
            共记录 21 餐
          </span>
        </div>
      </div>

      {/* Stats grid */}
      <div className="px-6 pb-4 grid grid-cols-2 gap-3">
        <StatCard icon="⏱️" value={avgDuration} unit="分钟" label="平均进食时长" sublabel="Avg meal duration" />
        <StatCard icon="🦷" value={avgChew} unit="次/分" label="平均咀嚼频率" sublabel="Avg chewing rate" color="var(--muted)" />
        <StatCard icon="😊" value="3.8" unit="/5" label="平均餐后满足感" sublabel="Avg satisfaction" />
        <StatCard icon="🏠" value="33%" unit="" label="家中进食比例" sublabel="Meals eaten at home" color="var(--muted)" />
      </div>

      <PencilDivider label="进食时长趋势" />

      {/* Duration trend chart */}
      <div className="px-6 pb-4">
        <div className="flex items-center gap-2 mb-3">
          <span style={{ fontSize: '18px' }}>📈</span>
          <ChineseHandwritten size="base" color="var(--primary)">
            进食时长趋势（分钟）
          </ChineseHandwritten>
        </div>

        <div
          className="rounded-xl p-3 pb-4"
          style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
          }}
        >
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={durationData} margin={{ top: 8, right: 8, bottom: 0, left: -24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--paper-line)" />
              <XAxis
                dataKey="day"
                tick={{ fontFamily: "'Ma Shan Zheng', serif", fontSize: 12, fill: 'var(--muted-foreground)' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontFamily: "'Caveat', cursive", fontSize: 11, fill: 'var(--muted-foreground)' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="target"
                name="目标"
                stroke="var(--muted-foreground)"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="duration"
                name="时长"
                stroke="var(--primary)"
                strokeWidth={2.5}
                dot={{ r: 4, fill: 'var(--primary)', stroke: 'var(--card)', strokeWidth: 2 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex gap-4 justify-center mt-2">
            <div className="flex items-center gap-1">
              <div className="w-6 h-0.5 rounded" style={{ background: 'var(--primary)' }} />
              <ChineseHandwritten size="sm" color="var(--muted-foreground)">实际时长</ChineseHandwritten>
            </div>
            <div className="flex items-center gap-1">
              <div
                className="w-6 h-0.5"
                style={{
                  background: 'none',
                  borderTop: '1.5px dashed var(--muted-foreground)',
                }}
              />
              <ChineseHandwritten size="sm" color="var(--muted-foreground)">目标25分钟</ChineseHandwritten>
            </div>
          </div>
        </div>
      </div>

      <PencilDivider label="咀嚼频率" />

      {/* Chewing frequency chart */}
      <div className="px-6 pb-4">
        <div className="flex items-center gap-2 mb-3">
          <span style={{ fontSize: '18px' }}>🦷</span>
          <ChineseHandwritten size="base" color="var(--primary)">
            每日咀嚼频率（次/分钟）
          </ChineseHandwritten>
        </div>

        <div
          className="rounded-xl p-3 pb-4"
          style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
          }}
        >
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={chewData} margin={{ top: 8, right: 8, bottom: 0, left: -24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--paper-line)" vertical={false} />
              <XAxis
                dataKey="day"
                tick={{ fontFamily: "'Ma Shan Zheng', serif", fontSize: 12, fill: 'var(--muted-foreground)' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontFamily: "'Caveat', cursive", fontSize: 11, fill: 'var(--muted-foreground)' }}
                axisLine={false}
                tickLine={false}
                domain={[0, 25]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="chew"
                name="咀嚼"
                radius={[4, 4, 0, 0]}
                fill="var(--accent)"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <PencilDivider label="进食环境分布" />

      {/* Environment distribution */}
      <div className="px-6 pb-4">
        <div className="flex items-center gap-2 mb-3">
          <span style={{ fontSize: '18px' }}>🗺️</span>
          <ChineseHandwritten size="base" color="var(--primary)">
            进食环境分布
          </ChineseHandwritten>
        </div>

        <div
          className="rounded-xl p-3"
          style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
          }}
        >
          <div className="flex items-center">
            <ResponsiveContainer width="55%" height={160}>
              <PieChart>
                <Pie
                  data={environmentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={65}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {environmentData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 flex flex-col gap-1.5">
              {environmentData.map((env) => (
                <div key={env.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ background: env.color }}
                  />
                  <ChineseHandwritten size="sm" color="var(--foreground)">
                    {env.name}
                  </ChineseHandwritten>
                  <HandwrittenLabel size="sm" color="var(--muted-foreground)" className="ml-auto">
                    {env.value}餐
                  </HandwrittenLabel>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <PencilDivider label="饥饿感规律" />

      {/* Hunger pattern */}
      <div className="px-6 pb-4">
        <div className="flex items-center gap-2 mb-3">
          <span style={{ fontSize: '18px' }}>🌡️</span>
          <ChineseHandwritten size="base" color="var(--primary)">
            日内饥饿感规律（均值）
          </ChineseHandwritten>
        </div>

        <div
          className="rounded-xl p-3 pb-4"
          style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
          }}
        >
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={hungerPatterns} margin={{ top: 8, right: 8, bottom: 0, left: -24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--paper-line)" />
              <XAxis
                dataKey="time"
                tick={{ fontFamily: "'Ma Shan Zheng', serif", fontSize: 10, fill: 'var(--muted-foreground)' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 5]}
                tick={{ fontFamily: "'Caveat', cursive", fontSize: 11, fill: 'var(--muted-foreground)' }}
                axisLine={false}
                tickLine={false}
                ticks={[0, 1, 2, 3, 4, 5]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="hunger"
                name="饥饿感"
                stroke="var(--secondary)"
                strokeWidth={2.5}
                dot={{ r: 4, fill: 'var(--secondary)', stroke: 'var(--card)', strokeWidth: 2 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="text-center mt-1">
            <HandwrittenLabel size="sm" color="var(--muted-foreground)">
              1 = 不饿 · 5 = 非常饥饿
            </HandwrittenLabel>
          </div>
        </div>
      </div>

      <PencilDivider label="研究发现" />

      {/* Research findings */}
      <div className="px-6 pb-4">
        <div className="flex items-center gap-2 mb-4">
          <span style={{ fontSize: '18px' }}>🔍</span>
          <ChineseHandwritten size="base" color="var(--primary)">
            本周研究发现
          </ChineseHandwritten>
        </div>

        <div className="flex flex-col gap-4">
          {findings.map((f, i) => (
            <div key={i} style={{ marginLeft: i % 2 === 1 ? '10px' : '0' }}>
              <StickyNote color={f.color} rotation={f.rotation} className="rounded-xl">
                <div className="flex gap-2">
                  <span style={{ fontSize: '20px', flexShrink: 0 }}>{f.icon}</span>
                  <div>
                    <ChineseHandwritten size="sm" color="var(--foreground)" className="block">
                      {f.zh}
                    </ChineseHandwritten>
                    <HandwrittenLabel size="sm" color="var(--muted-foreground)" className="block mt-1">
                      {f.en}
                    </HandwrittenLabel>
                  </div>
                </div>
              </StickyNote>
            </div>
          ))}
        </div>
      </div>

      {/* Researcher export note */}
      <div className="px-6 pb-8">
        <StickyNote color="#E8D6F0" rotation="-0.8deg" className="rounded-xl">
          <div className="flex gap-2">
            <span style={{ fontSize: '20px' }}>💾</span>
            <div>
              <ChineseHandwritten size="sm" color="var(--foreground)" className="block">
                数据导出提示
              </ChineseHandwritten>
              <HandwrittenLabel size="sm" color="var(--muted-foreground)" className="block mt-1">
                All entries auto-synced to research database. Export CSV from settings for manual analysis. Next lab meeting: Jun 12.
              </HandwrittenLabel>
            </div>
          </div>
        </StickyNote>
      </div>
    </div>
  );
}
