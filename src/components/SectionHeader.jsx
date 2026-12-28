import { motion } from 'framer-motion';

export function StarIndicators({ filled = 5, accent = '#FF854A' }) {
  return (
    <span className="inline-flex items-center gap-1" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((idx) => (
        <svg
          key={idx}
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill={idx < filled ? accent : 'rgba(243,241,245,0.16)'}
        >
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </span>
  );
}

export function SectionHeader({
  code,
  kicker,
  title,
  accentWord,
  description,
  align = 'left',
  stars = 0,
}) {
  const centered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={centered ? 'max-w-3xl mx-auto text-center' : 'max-w-2xl'}
    >
      <div
        className={`flex flex-wrap items-center gap-3 mb-4 ${
          centered ? 'justify-center' : ''
        }`}
      >
        <span className="font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-[#FF854A] border-l-2 border-[#FF854A] pl-2.5">
          {code}
        </span>
        {kicker && (
          <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#A9A4B8]">
            // {kicker}
          </span>
        )}
        {stars > 0 && <StarIndicators filled={stars} accent="#FF854A" />}
      </div>

      <h2 className="font-display text-4xl sm:text-5xl md:text-[3.5rem] font-extrabold uppercase tracking-[-0.01em] leading-[0.95] text-[#F3F1F5]">
        {title}{' '}
        {accentWord && <span className="text-[#FF854A]">{accentWord}</span>}
      </h2>

      {description && (
        <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#A9A4B8]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
