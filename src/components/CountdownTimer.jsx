
import { useEffect, useState } from 'react';
import { CalendarClock } from 'lucide-react';

function computeTimeLeft(targetIso) {
  const target = new Date(targetIso).getTime();
  if (Number.isNaN(target)) return null;

  const diff = target - Date.now();

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      reached: true,
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, reached: false };
}

function pad(n) {
  return String(n).padStart(2, '0');
}

export function CountdownTimer({ targetIso, dateLabel }) {
  const [timeLeft, setTimeLeft] = useState(() =>
    computeTimeLeft(targetIso)
  );

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(computeTimeLeft(targetIso));
    }, 1000);

    return () => clearInterval(id);
  }, [targetIso]);

  if (!timeLeft) return null;

  const units = [
    { label: 'DAYS', value: pad(timeLeft.days) },
    { label: 'HRS', value: pad(timeLeft.hours) },
    { label: 'MIN', value: pad(timeLeft.minutes) },
    { label: 'SEC', value: pad(timeLeft.seconds) },
  ];

  return (
    <div className="w-full max-w-md border border-[#F3F1F5]/12 bg-[#111323]/90 p-4 clip-chamfer-sm">

      {/* Countdown Heading */}
      <div className="flex items-center gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#48C9E8]">
          <CalendarClock
            className="w-3.5 h-3.5"
            aria-hidden="true"
          />
          {timeLeft.reached
            ? 'Event Window Active'
            : 'Kickoff Countdown'}
        </span>
      </div>

      {/* Countdown Numbers */}
      {timeLeft.reached ? (
        <div className="font-display text-2xl uppercase tracking-wide text-[#F3F1F5]">
          HYP 8.0 Is Live — Ship Your Build
        </div>
      ) : (
        <div
          className="grid grid-cols-4 gap-2"
          role="timer"
          aria-live="off"
        >
          {units.map((u, i) => (
            <div
              key={u.label}
              className="relative bg-[#090A10] border border-[#F3F1F5]/10 px-2 py-2.5 text-center"
            >
              <div className="font-mono text-2xl sm:text-[26px] font-semibold leading-none text-[#F3F1F5] tabular-nums">
                {u.value}
              </div>

              <div className="font-mono text-[9px] tracking-[0.2em] text-[#A9A4B8] mt-1.5">
                {u.label}
              </div>

              {i < units.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -right-[5px] top-1/2 -translate-y-1/2 text-[#48C9E8]/60 font-mono text-xs"
                >
                  :
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Enlarged Event Date */}
      <p className="mt-4 font-mono text-sm sm:text-base font-semibold tracking-[0.12em] text-[#F3F1F5]">
        {dateLabel}
      </p>

    </div>
  );
}
