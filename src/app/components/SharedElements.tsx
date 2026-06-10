import React from 'react';

export function WashiTape({
  color = '#F2C4C4',
  width = '100%',
  rotation = '0deg',
  pattern = 'dots',
  className = '',
}: {
  color?: string;
  width?: string;
  rotation?: string;
  pattern?: 'dots' | 'stripes' | 'solid';
  className?: string;
}) {
  const patterns: Record<string, string> = {
    dots: 'radial-gradient(circle, rgba(255,255,255,0.45) 1.5px, transparent 1.5px)',
    stripes: 'repeating-linear-gradient(90deg, transparent, transparent 6px, rgba(255,255,255,0.3) 6px, rgba(255,255,255,0.3) 9px)',
    solid: 'none',
  };

  return (
    <div
      className={`absolute z-10 ${className}`}
      style={{
        width,
        height: '22px',
        backgroundColor: color,
        backgroundImage: patterns[pattern],
        backgroundSize: pattern === 'dots' ? '10px 10px' : undefined,
        opacity: 0.82,
        transform: `rotate(${rotation})`,
        boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
      }}
    />
  );
}

export function StickyNote({
  children,
  color = '#FFF3A3',
  rotation = '1deg',
  className = '',
  shadow = true,
}: {
  children: React.ReactNode;
  color?: string;
  rotation?: string;
  className?: string;
  shadow?: boolean;
}) {
  return (
    <div
      className={`relative p-3 ${className}`}
      style={{
        backgroundColor: color,
        transform: `rotate(${rotation})`,
        boxShadow: shadow ? '2px 4px 10px rgba(0,0,0,0.14), 0 1px 3px rgba(0,0,0,0.08)' : undefined,
      }}
    >
      {/* top fold shadow */}
      <div
        className="absolute top-0 left-0 right-0 h-3 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(0,0,0,0.07) 0%, transparent 100%)',
        }}
      />
      {children}
    </div>
  );
}

export function PaperRuledLines({ lineHeight = 32, offset = 8 }: { lineHeight?: number; offset?: number }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: `repeating-linear-gradient(
          0deg,
          transparent,
          transparent ${lineHeight - 1}px,
          var(--paper-line) ${lineHeight - 1}px,
          var(--paper-line) ${lineHeight}px
        )`,
        backgroundPosition: `0 ${offset}px`,
      }}
    />
  );
}

export function NotebookMarginLine() {
  return (
    <div
      className="absolute top-0 bottom-0 pointer-events-none"
      style={{
        left: '44px',
        width: '1px',
        background: 'var(--paper-margin)',
      }}
    />
  );
}

export function SpiralBinding() {
  const rings = Array.from({ length: 18 });
  return (
    <div className="absolute left-0 top-0 bottom-0 w-7 flex flex-col items-center justify-evenly z-20 pointer-events-none">
      {rings.map((_, i) => (
        <div
          key={i}
          className="w-5 h-4 rounded-full border-2"
          style={{
            borderColor: 'var(--primary)',
            opacity: 0.45,
            background: 'transparent',
          }}
        />
      ))}
    </div>
  );
}

export function ProgressRing({
  progress,
  size = 80,
  strokeWidth = 6,
  color = '#8B5E3C',
  trackColor = '#E8DFD0',
  children,
}: {
  progress: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  children?: React.ReactNode;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

export function PencilDivider({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-2 my-3">
      <div className="flex-1 h-px" style={{ background: 'var(--paper-line)', borderTop: '1px dashed var(--paper-margin)' }} />
      {label && (
        <span
          className="px-2 text-xs"
          style={{
            fontFamily: "'Caveat', cursive",
            color: 'var(--muted-foreground)',
          }}
        >
          {label}
        </span>
      )}
      <div className="flex-1 h-px" style={{ borderTop: '1px dashed var(--paper-margin)' }} />
    </div>
  );
}

export function EmojiRating({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const emojis = ['😞', '😕', '😐', '😊', '😄'];
  return (
    <div className="flex gap-2 justify-center">
      {emojis.map((emoji, i) => (
        <button
          key={i}
          onClick={() => onChange(i + 1)}
          className="transition-transform"
          style={{
            fontSize: value === i + 1 ? '28px' : '22px',
            transform: value === i + 1 ? 'scale(1.15) translateY(-2px)' : 'scale(1)',
            filter: value === i + 1 ? 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' : 'grayscale(0.3)',
            transition: 'all 0.15s ease',
          }}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
}

export function HandwrittenLabel({
  children,
  className = '',
  size = 'base',
  color,
}: {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'base' | 'lg' | 'xl' | '2xl';
  color?: string;
}) {
  const sizes = { sm: '13px', base: '16px', lg: '19px', xl: '22px', '2xl': '26px' };
  return (
    <span
      className={className}
      style={{
        fontFamily: "'Caveat', cursive",
        fontSize: sizes[size],
        color: color || 'var(--foreground)',
        lineHeight: 1.3,
      }}
    >
      {children}
    </span>
  );
}

export function ChineseHandwritten({
  children,
  className = '',
  size = 'base',
  color,
}: {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'base' | 'lg' | 'xl' | '2xl';
  color?: string;
}) {
  const sizes = { sm: '12px', base: '15px', lg: '18px', xl: '21px', '2xl': '26px' };
  return (
    <span
      className={className}
      style={{
        fontFamily: "'Ma Shan Zheng', 'Noto Serif SC', serif",
        fontSize: sizes[size],
        color: color || 'var(--foreground)',
        lineHeight: 1.6,
      }}
    >
      {children}
    </span>
  );
}

export function TagChip({
  label,
  active,
  onClick,
  color,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  color?: string;
}) {
  return (
    <button
      onClick={onClick}
      className="px-3 py-1 rounded-full border transition-all"
      style={{
        fontFamily: "'Ma Shan Zheng', serif",
        fontSize: '13px',
        backgroundColor: active ? (color || 'var(--primary)') : 'transparent',
        color: active ? 'var(--primary-foreground)' : 'var(--foreground)',
        borderColor: active ? (color || 'var(--primary)') : 'var(--border)',
        transform: active ? 'scale(1.05)' : 'scale(1)',
        transition: 'all 0.15s ease',
        boxShadow: active ? '0 2px 6px rgba(0,0,0,0.12)' : 'none',
      }}
    >
      {label}
    </button>
  );
}

export function PaperTextarea({
  value,
  onChange,
  placeholder,
  rows = 4,
  className = '',
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
  className?: string;
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className={`w-full resize-none outline-none bg-transparent placeholder:text-muted-foreground ${className}`}
      style={{
        fontFamily: "'Caveat', cursive",
        fontSize: '16px',
        color: 'var(--foreground)',
        lineHeight: '32px',
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 31px, var(--paper-line) 31px, var(--paper-line) 32px)',
        backgroundAttachment: 'local',
        paddingTop: '4px',
        border: 'none',
        caretColor: 'var(--accent)',
      }}
    />
  );
}
