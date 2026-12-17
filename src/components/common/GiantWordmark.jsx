import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const WORDMARK = 'Digityze International';

// The gradient only paints inside each letter's box (1em tall), so the tails of g and y,
// which hang below it, came out blank. This extra room below the line gives them colour.
const TAIL_ROOM = '0.3em';

const TONES = {
  // footer: quiet navy on navy, one soft blue light sweeping through (seamless loop)
  navy: {
    image: 'linear-gradient(90deg, #0b2a4d 0%, #0b2a4d 30%, #2f6fb8 50%, #0b2a4d 70%, #0b2a4d 100%)',
    moving: true,
  },
  // over a photo: still, vertical — bright white at the top fading down
  light: {
    image: 'linear-gradient(180deg, #ffffff 0%, #ffffff 46%, rgba(255,255,255,0.6) 77%, rgba(255,255,255,0.6) 100%)',
    moving: false,
  },
};

/**
 * Giant edge-to-edge "Digityze International".
 * - Sized to exactly fill its container's width on any screen.
 * - Letters rise in one by one when it scrolls into view.
 * - Filled per tone: a flowing navy light (footer) or a still top-lit white (hero).
 */
// Letter rise timing
const STAGGER_MS = 20;
const RISE_MS = 650;

export default function GiantWordmark({ tone = 'navy', heightEm = 1.0, fitTails = false, onRisen }) {
  const boxRef = useRef(null);
  const measureRef = useRef(null);
  const [fontSize, setFontSize] = useState(120);
  const [visible, setVisible] = useState(false);
  const [risen, setRisen] = useState(false);
  // stays hidden until the real font has loaded and the size is final, so it never visibly re-fits
  const [fontReady, setFontReady] = useState(false);
  // where the lowest ink of the word sits, from the top of the line, in em
  const [metrics, setMetrics] = useState({ bottom: 1 });

  // Fit the text to the container width
  useLayoutEffect(() => {
    const fit = () => {
      const box = boxRef.current;
      const probe = measureRef.current;
      if (!box || !probe) return;
      const width = probe.getBoundingClientRect().width; // measured at 100px
      if (width > 0) setFontSize((box.clientWidth / width) * 100 * 0.995);
      if (fitTails) {
        const ctx = document.createElement('canvas').getContext('2d');
        const cs = getComputedStyle(probe);
        ctx.font = `${cs.fontWeight} 100px ${cs.fontFamily}`;
        const m = ctx.measureText('D');
        // line-height 1: the font box is centred in a 1em line
        const fa = m.fontBoundingBoxAscent / 100;
        const fd = m.fontBoundingBoxDescent / 100;
        // the box ends exactly at the bottom of the deepest tail (g, y): nothing is cut, no empty strip
        const tail = Math.max(...[...new Set(WORDMARK)].map((ch) => ctx.measureText(ch).actualBoundingBoxDescent)) / 100;
        setMetrics({ bottom: (1 - (fa + fd)) / 2 + fa + tail + 0.01 });
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (boxRef.current) ro.observe(boxRef.current);
    let alive = true;
    const done = () => { if (!alive) return; fit(); setFontReady(true); };
    if (document.fonts) document.fonts.ready.then(done); else done();
    return () => { alive = false; ro.disconnect(); };
  }, [fitTails]);

  // Reveal when scrolled into view
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setVisible(true), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // After the letters have risen, hand over to the single flowing-gradient layer
  const letters = WORDMARK.split('');
  const riseMs = letters.length * STAGGER_MS + RISE_MS;
  const show = visible && fontReady;
  const onRisenRef = useRef(onRisen);
  useEffect(() => { onRisenRef.current = onRisen; });
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => { setRisen(true); onRisenRef.current?.(); }, riseMs);
    return () => clearTimeout(t);
  }, [show, riseMs]);

  const look = TONES[tone] || TONES.navy;
  const textStyle = { fontSize: `${fontSize}px`, lineHeight: 1 };
  // Seamless brand loop: starts and ends on the same colour, tile = 50% of the 200% background
  const flowing = {
    ...textStyle,
    color: 'transparent',
    backgroundImage: look.image,
    backgroundSize: look.moving ? '200% 100%' : '100% 100%',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    animation: look.moving ? 'wordmark-flow 12s linear infinite' : 'none',
  };

  return (
    <div
      ref={boxRef}
      className="relative w-full overflow-hidden select-none"
      style={{ height: `${fontSize * (fitTails ? metrics.bottom : heightEm)}px` }}
      aria-label={WORDMARK}
      role="img"
    >
      {/* hidden probe used to measure the text at 100px */}
      <span
        ref={measureRef}
        aria-hidden="true"
        className="absolute invisible whitespace-pre font-normal tracking-[-0.045em]"
        style={{ fontSize: '100px', lineHeight: 1 }}
      >
        {WORDMARK}
      </span>

      {/* 1) letters rise in one by one (each letter carries the gradient while moving) */}
      {!risen && (
        <div aria-hidden="true" className="absolute left-0 top-0 whitespace-pre font-normal tracking-[-0.045em]" style={textStyle}>
          {letters.map((ch, i) => (
            <span
              key={i}
              className="inline-block transition-transform ease-[cubic-bezier(0.2,0.9,0.2,1)]"
              style={{
                ...flowing,
                fontSize: 'inherit',
                // each letter shows its own slice of the same 200%-wide gradient, so the hand-off is seamless
                backgroundSize: look.moving ? `${letters.length * 200}% 100%` : '100% 100%',
                backgroundPosition: look.moving ? `${(i / (letters.length * 2 - 1)) * 100}% 0` : '0 0',
                animation: 'none',
                paddingBottom: TAIL_ROOM,
                marginBottom: `-${TAIL_ROOM}`,
                transform: show ? 'translateY(0)' : 'translateY(105%)',
                transitionDuration: `${RISE_MS}ms`,
                transitionDelay: `${i * STAGGER_MS}ms`,
                whiteSpace: 'pre',
              }}
            >
              {ch}
            </span>
          ))}
        </div>
      )}

      {/* 2) one continuous, flowing gradient across the whole name */}
      {risen && (
        <div aria-hidden="true" className="absolute left-0 top-0 whitespace-pre font-normal tracking-[-0.045em]" style={{ ...flowing, paddingBottom: TAIL_ROOM }}>
          {WORDMARK}
        </div>
      )}
    </div>
  );
}
