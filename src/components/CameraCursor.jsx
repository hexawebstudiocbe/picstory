import { useEffect, useRef } from 'react';

/* Camera that trails the normal mouse pointer, tilts as it moves, and snaps a "shot" on click. */
export default function CameraCursor() {
  const root = useRef(null);
  const cam = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const el = root.current;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let tilt = 0, raf = 0, shown = false;

    const onMove = (e) => {
      target.x = e.clientX; target.y = e.clientY;
      if (!shown) { shown = true; pos.x = target.x; pos.y = target.y; el.classList.add('on'); }
      const t = e.target;
      const text = t.closest?.('input,textarea,select,[contenteditable]');
      const link = t.closest?.('a,button,[role=button],.gallery-card,.service-card');
      el.classList.toggle('hide', !!text);
      el.classList.toggle('link', !!link && !text);
    };
    const onLeave = () => el.classList.remove('on');
    const onEnter = () => shown && el.classList.add('on');
    const onDown = (e) => {
      el.classList.add('down');
      if (e.target.closest?.('input,textarea,select')) return; // no capture effect while typing
      const add = (cls, styles) => {
        const n = document.createElement('span');
        n.className = cls;
        Object.assign(n.style, styles);
        document.body.appendChild(n);
        setTimeout(() => n.remove(), 900);
      };
      // viewfinder frame snaps shut around the click point
      add('cam-frame', { left: target.x + 'px', top: target.y + 'px' });
      // shutter flash across the screen (skipped for reduced-motion users)
      if (!calm) add('cam-shot-flash', {});
    };
    const onUp = () => el.classList.remove('down');

    const loop = () => {
      const k = calm ? 1 : 0.14;
      const dx = target.x - pos.x;
      pos.x += dx * k; pos.y += (target.y - pos.y) * k;
      tilt += (Math.max(-22, Math.min(22, dx * 0.9)) - tilt) * 0.2; // lean into the direction of travel
      el.style.transform = `translate3d(${pos.x}px,${pos.y}px,0)`;
      cam.current.style.transform = `translate(14px,14px) rotate(${tilt}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
    };
  }, []);

  return (
    <div className="cam-cursor" ref={root} aria-hidden="true">
      <div className="cam" ref={cam}>
        <svg width="38" height="38" viewBox="0 0 48 48" fill="none">
          <path d="M16 12l2.2-3.4A2 2 0 0 1 19.9 8h8.2a2 2 0 0 1 1.7.9L32 12" className="cam-top" />
          <rect x="5" y="12" width="38" height="26" rx="7" className="cam-body" />
          <circle cx="24" cy="25" r="8.5" className="cam-lens" />
          <circle cx="24" cy="25" r="4" className="cam-glass" />
          <circle cx="37" cy="18" r="1.6" className="cam-dot" />
        </svg>
        <span className="cam-focus" />
      </div>
    </div>
  );
}
