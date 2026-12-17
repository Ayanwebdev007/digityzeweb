import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const WORDMARK = 'Digityze International';
const LETTERS = WORDMARK.split('').map((ch) => (ch === ' ' ? ' ' : ch));

// The gradient only paints inside each letter's box (1em tall), so the tails of g and y,
// which hang below it, came out blank. This extra room below the line gives them colour.
const TAIL_ROOM = '0.3em';

// Letter rise timing
const STAGGER_MS = 20;
const RISE_MS = 650;

// Same text settings everywhere the word is drawn or measured
const TEXT_CLASS = 'whitespace-pre font-normal tracking-[-0.045em] [font-kerning:none] [font-variant-ligatures:none]';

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
 *
 * The word is drawn as one set of letters from start to finish (no swapping to another
 * layer after the rise), so it can never shift once it is on screen. For the moving tone,
 * each letter shows its own slice of one shared gradient, positioned by its measured offset.
 */
export default function GiantWordmark({ tone = 'navy', heightEm = 1.0, fitTails = false, onRisen }) {
  const boxRef = useRef(null);
  const measureRef = useRef(null);
  const letterRefs = useRef([]);
  const [fontSize, setFontSize] = useState(120);
  const [visible, setVisible] = useState(false);
  // stays hidden until the real font has loaded and the size is final, so it never visibly re-fits
  const [fontReady, setFontReady] = useState(false);
  // where the lowest ink of the word sits, from the top of the line, in em
  const [metrics, setMetrics] = useState({ bottom: 1 });
  // each letter's left offset and the word's width, in px (for the moving gradient)
  const [layout, setLayout] = useState({ lefts: [], width: 0 });

  const look = TONES[tone] || TONES.navy;

  // Fit the text to the container width
  useLayoutEffect(() => {
    const fit = () => {
      const box = boxRef.current;
      const probe = measureRef.current;
      if (!box || !probe) return;
      const width = probe.getBoundingClientRect().width; // measured at 100px, same letter boxes as shown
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

  // Measure letter positions (transforms don't affect offsetLeft) for the moving gradient
  useLayoutEffect(() => {
    if (!look.moving) return;
    const els = letterRefs.current;
    const lefts = els.map((el) => (el ? el.offsetLeft : 0));
    const last = els[els.length - 1];
    const width = last ? last.offsetLeft + last.offsetWidth : 0;
    setLayout((prev) =>
      prev.width === width && prev.lefts.every((l, i) => l === lefts[i]) ? prev : { lefts, width });
  }, [fontSize, fontReady, look.moving]);

  // Reveal when scrolled into view
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setVisible(true), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Tell the parent once the letters have fully risen
  const riseMs = LETTERS.length * STAGGER_MS + RISE_MS;
  const show = visible && fontReady;
  const onRisenRef = useRef(onRisen);
  useEffect(() => { onRisenRef.current = onRisen; });
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => onRisenRef.current?.(), riseMs);
    return () => clearTimeout(t);
  }, [show, riseMs]);

  // Moving tone: a gradient tile twice the word's width, slid left by one tile per loop
  const tile = layout.width * 2;

  return (
    <div
      ref={boxRef}
      className="relative w-full overflow-hidden select-none"
      style={{ height: `${fontSize * (fitTails ? metrics.bottom : heightEm)}px` }}
      aria-label={WORDMARK}
      role="img"
    >
      {/* hidden probe: the same letter boxes at 100px, used to fit the width */}
      <div ref={measureRef} aria-hidden="true" className={`absolute invisible ${TEXT_CLASS}`} style={{ fontSize: '100px', lineHeight: 1 }}>
        {LETTERS.map((ch, i) => <span key={i} className="inline-block">{ch}</span>)}
      </div>

      <div aria-hidden="true" className={`absolute left-0 top-0 ${TEXT_CLASS}`} style={{ fontSize: `${fontSize}px`, lineHeight: 1 }}>
        {LETTERS.map((ch, i) => (
          <span
            key={i}
            ref={(el) => { letterRefs.current[i] = el; }}
            className="inline-block transition-transform ease-[cubic-bezier(0.2,0.9,0.2,1)]"
            style={{
              color: 'transparent',
              backgroundImage: look.image,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              backgroundRepeat: 'repeat-x',
              ...(look.moving
                ? {
                    backgroundSize: `${tile}px 100%`,
                    backgroundPositionX: `${-(layout.lefts[i] || 0)}px`,
                    '--wm-x0': `${-(layout.lefts[i] || 0)}px`,
                    '--wm-tile': `${tile}px`,
                    animation: tile ? 'wordmark-flow-px 12s linear infinite' : 'none',
                  }
                : { backgroundSize: '100% 100%' }),
              paddingBottom: TAIL_ROOM,
              marginBottom: `-${TAIL_ROOM}`,
              transform: show ? 'translateY(0)' : 'translateY(105%)',
              transitionDuration: `${RISE_MS}ms`,
              transitionDelay: `${i * STAGGER_MS}ms`,
            }}
          >
            {ch}
          </span>
        ))}
      </div>
    </div>
  );
}
