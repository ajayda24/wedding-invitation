/**
 * CountdownTimer — counts down to content.weddingDate. Pure HTML/Tailwind (part
 * of the overlay layer). Updates once per second.
 */
import { useEffect, useState } from 'react';

type Remaining = { days: number; hours: number; minutes: number; seconds: number };

function diff(target: number): Remaining {
  const total = Math.max(0, target - Date.now());
  const days = Math.floor(total / 86_400_000);
  const hours = Math.floor((total % 86_400_000) / 3_600_000);
  const minutes = Math.floor((total % 3_600_000) / 60_000);
  const seconds = Math.floor((total % 60_000) / 1000);
  return { days, hours, minutes, seconds };
}

export default function CountdownTimer({ date }: { date: string }) {
  const target = new Date(date).getTime();
  const [t, setT] = useState<Remaining>(() => diff(target));

  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const units: [string, number][] = [
    ['Days', t.days],
    ['Hours', t.hours],
    ['Minutes', t.minutes],
    ['Seconds', t.seconds],
  ];

  return (
    <div className="flex items-center justify-center gap-4 sm:gap-7">
      {units.map(([label, value]) => (
        <div key={label} className="flex flex-col items-center">
          <span className="font-serif text-3xl sm:text-5xl tabular-nums text-glow-gold text-goldink dark:text-gold-light">
            {String(value).padStart(2, '0')}
          </span>
          <span className="mt-1 text-[10px] sm:text-xs uppercase tracking-[0.25em] text-goldink/70 dark:text-gold/70">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
