import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Terminal as TerminalIcon } from 'lucide-react';
import { eventConfig, domains, crewMembers } from '../data/eventData';

const INITIAL_LOG = [
  { type: 'system', text: 'HHC://TERMINAL v8.0 — initialized.' },
  { type: 'system', text: 'Type "help" for available commands. Press Esc to exit.' },
];

function runCommand(rawInput, onClose) {
  const cmd = rawInput.trim().toLowerCase();
  switch (cmd) {
    case 'help':
      return [
        {
          type: 'out',
          text: [
            'Available commands:',
            '  help      — Show this command index',
            '  about     — About HITAM Hackathon Club & HYP 8.0',
            '  hyp8      — Print event status briefing',
            '  domains   — List confirmed tracks (HYP 7.0 ref)',
            '  schedule  — Jump to the event timeline',
            '  prizes    — Print prize status',
            '  crew      — Print organizer roster count',
            '  register  — Jump to registration section',
            '  clear     — Clear terminal buffer',
            '  exit      — Close terminal overlay',
          ].join('\n'),
        },
      ];
    case 'about':
      return [
        {
          type: 'out',
          text: `${eventConfig.organizer} (${eventConfig.organizerShort})\nFlagship 24-hour hackathon at HITAM, Gowdavelly, Hyderabad.\nTheme: ${eventConfig.themeLabel} | Teams: ${eventConfig.participationLabel}.`,
        },
      ];
    case 'hyp8':
      return [
        {
          type: 'accent',
          text: [
            '╔════════════════════════════════════╗',
            '║  HYP 8.0 — HACK. YOUR. POTENTIAL.  ║',
            '╚════════════════════════════════════╝',
            `  DURATION     : ${eventConfig.durationLabel}`,
            `  PARTICIPANTS : ${eventConfig.expectedParticipants} expected`,
            `  THEME        : ${eventConfig.themeLabel}`,
            `  MODE         : ${eventConfig.modeLabel}`,
            `  STATUS       : BUILD_READY (edit src/data/eventData.js)`,
          ].join('\n'),
        },
      ];
    case 'domains':
      return [
        {
          type: 'out',
          text: domains.map((d) => `  [${d.code}] ${d.name}`).join('\n'),
        },
      ];
    case 'prizes':
      return [
        {
          type: 'out',
          text: 'HYP 8.0 prize amounts are TBA (editable in src/data/eventData.js).\nHYP 7.0 reference: ₹20,000 (1st) · ₹10,000 (2nd) · ₹5,000 (3rd).',
        },
      ];
    case 'crew':
      return [
        {
          type: 'out',
          text: `Loaded ${crewMembers.length} organizer entries from HYP 7.0 reference roster.\nContact: ${eventConfig.contact.email}`,
        },
      ];
    case 'schedule': {
      document.getElementById('schedule')?.scrollIntoView({ behavior: 'smooth' });
      onClose();
      return [];
    }
    case 'register': {
      document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' });
      onClose();
      return [];
    }
    case 'exit':
    case 'quit':
      onClose();
      return [];
    case '':
      return [];
    default:
      return [
        {
          type: 'error',
          text: `Unknown command: "${rawInput}". Type "help" to list commands.`,
        },
      ];
  }
}

export function TerminalModal({ open, onClose }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState(INITIAL_LOG);
  const inputRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (trimmed.toLowerCase() === 'clear') {
      setHistory(INITIAL_LOG);
      setInput('');
      return;
    }
    const output = runCommand(trimmed, onClose);
    setHistory((prev) => [
      ...prev,
      { type: 'cmd', text: `hhc@hyp8:~$ ${trimmed}` },
      ...output,
    ]);
    setInput('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 bg-[#090A10]/82 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="HHC Interactive Terminal"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#090A10] border border-[#FF854A]/60 clip-chamfer-md overflow-hidden"
          >
            {/* Title bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#111323] border-b border-[#F3F1F5]/12">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#48C9E8]">
                <TerminalIcon className="w-3.5 h-3.5" aria-hidden="true" />
                HHC // Interactive Console
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="text-[#A9A4B8] hover:text-[#F3F1F5] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Output */}
            <div className="h-72 sm:h-80 overflow-y-auto p-4 font-mono text-xs sm:text-[13px] leading-relaxed space-y-2">
              {history.map((entry, idx) => (
                <pre
                  key={idx}
                  className={`whitespace-pre-wrap break-words font-mono ${
                    entry.type === 'cmd'
                      ? 'text-[#F3F1F5]'
                      : entry.type === 'accent'
                      ? 'text-[#FF854A]'
                      : entry.type === 'error'
                      ? 'text-[#E94B91]'
                      : entry.type === 'system'
                      ? 'text-[#48C9E8]'
                      : 'text-[#A9A4B8]'
                  }`}
                >
                  {entry.text}
                </pre>
              ))}
              <div ref={endRef} />
            </div>

            {/* Prompt input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 px-4 py-3 bg-[#111323] border-t border-[#F3F1F5]/12"
            >
              <label
                htmlFor="hhc-terminal-input"
                className="font-mono text-xs text-[#FF854A] shrink-0"
              >
                hhc@hyp8:~$
              </label>
              <input
                id="hhc-terminal-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                autoComplete="off"
                spellCheck="false"
                placeholder="help | about | hyp8"
                className="w-full bg-transparent text-[#F3F1F5] font-mono text-xs sm:text-sm outline-none placeholder:text-[#A9A4B8]/50"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
