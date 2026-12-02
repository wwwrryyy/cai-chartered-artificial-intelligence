import { useCallback, useRef } from 'react';

interface OptionWheelProps {
  items: string[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onReset?: () => void;
}

export default function OptionWheel({ items, activeIndex, onSelect, onReset }: OptionWheelProps) {
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Play subtle mechanical Bugatti click sound
  const playClick = useCallback(() => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      // Precision mechanical frequency
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.02);
      
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.02);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.02);
    } catch {
      // Ignore audio policy errors
    }
  }, []);

  const handleItemClick = (index: number) => {
    playClick();
    onSelect(index);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-black/90 backdrop-blur-md border-b border-[#262626] px-4 md:px-12 flex items-center justify-between select-none">
      {/* Navigation Trinity (Left) */}
      <nav aria-label="Primary Navigation" className="flex items-center space-x-3 sm:space-x-6 md:space-x-8 min-w-0 overflow-x-auto">
        {items.map((item, index) => {
          const isActive = index === activeIndex;
          const num = String(index + 1).padStart(2, '0');

          return (
            <button
              key={item}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => handleItemClick(index)}
              onMouseEnter={playClick}
              className={`group flex items-center space-x-1.5 sm:space-x-2 py-2 font-mono text-xs tracking-[1.5px] sm:tracking-[2px] uppercase transition-all duration-200 active:scale-[0.97] cursor-pointer shrink-0 ${
                isActive ? 'text-white' : 'text-[#666666] hover:text-[#cccccc]'
              }`}
            >
              <span className={`text-[10px] ${isActive ? 'text-[#c3d9f3]' : 'text-[#444444] group-hover:text-[#666666]'}`}>
                {num}
              </span>
              <span className="sr-only sm:not-sr-only">{item}</span>
              {isActive && (
                <span className="w-1 h-1 rounded-full bg-[#c3d9f3] ml-1" aria-hidden="true"></span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Brand Wordmark (Center) - Bugatti Display style with 6px tracking */}
      <div className="absolute left-1/2 -translate-x-1/2 pointer-events-none hidden md:block">
        <span className="font-display text-[15px] tracking-[6px] text-white uppercase font-normal">
          C H A R T E R E D &nbsp; A I
        </span>
      </div>

      {/* Telemetry / Specification & Reset (Right) */}
      <div className="flex items-center space-x-4">
        <div className="hidden lg:flex items-center space-x-2 border-r border-[#262626] pr-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#5fa657] animate-pulse"></span>
          <span className="font-mono text-[10px] tracking-[2px] text-[#999999] uppercase">
            SPEC 2026-27
          </span>
        </div>

        {onReset && (
          <button
            onClick={() => {
              playClick();
              onReset();
            }}
            className="bugatti-btn-ghost text-[10px] tracking-[2px] py-1.5 px-4 h-8"
            title="Reset financial session data"
          >
            RESET
          </button>
        )}
      </div>
    </header>
  );
}
