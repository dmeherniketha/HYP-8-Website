
export function BrandMark({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <img
        src="/hhc-logo.png"
        alt="HITAM Hackathon Club Logo"
        className={`shrink-0 object-contain ${compact ? 'h-12 w-12' : 'h-16 w-16'
          }`}
      />

      <span className="flex flex-col leading-none">
        <span className="font-display text-xl sm:text-[22px] font-extrabold tracking-wide text-[#F3F1F5] uppercase">
          HYP <span className="text-[#FF854A]">8.0</span>
        </span>

        {!compact && (
          <span className="font-mono text-[9px] tracking-[0.22em] text-[#A9A4B8] uppercase mt-0.5">
            HHC · HITAM
          </span>
        )}
      </span>
    </span>
  );
}
