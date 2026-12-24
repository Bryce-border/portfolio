import React, { useLayoutEffect, useRef } from 'react';
import Breeze from './Breeze.jsx';

const maps = [0, 0, 1, 1, 2, 3];
const ramp = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => x * x * (3 - 2 * x);

// Use real section offsets, not 100vh: a chapter may become taller after wrapping.
export function useJourney(root, progress, still, setCurrent) {
  useLayoutEffect(() => {
    const el = root.current,
      pages = [...el.querySelectorAll('.page')];
    const scenes = [...el.querySelectorAll('.season')],
      places = [...el.querySelectorAll('.place')];
    let frame = 0,
      offsets = [],
      y = 0,
      settleTimer = 0,
      gestureStart = null,
      touching = false;
    // Keep native wheel acceleration and touch momentum. Only settle once the
    // gesture ends in the transition zone, never in a long chapter's body.
    function cancelGesture() {
      clearTimeout(settleTimer);
      gestureStart = null;
      touching = false;
    }
    function beginGesture(e) {
      if (still || e.ctrlKey || e.target.closest?.('dialog')) return;
      if (e.type === 'touchstart') touching = true;
      gestureStart ??= y;
      scheduleSettle();
    }
    function endTouch() {
      touching = false;
      scheduleSettle();
    }
    function scheduleSettle() {
      clearTimeout(settleTimer);
      if (gestureStart === null || touching) return;
      settleTimer = setTimeout(() => {
        const travel = scrollY - gestureStart;
        cancelGesture();
        const next = offsets.findIndex((top) => top > scrollY + 1);
        if (next < 1 || el.querySelector('dialog[open]')) return;
        const start = Math.max(offsets[next - 1], offsets[next] - innerHeight);
        if (scrollY <= start + 1) return;
        const span = offsets[next] - start;
        const threshold = Math.min(58, span * 0.14);
        const forward =
          travel > threshold
            ? scrollY - start > threshold
            : travel < -threshold
              ? offsets[next] - scrollY < threshold
              : scrollY - start > span * 0.5;
        scrollTo({ top: forward ? offsets[next] : start, behavior: 'smooth' });
      }, 155);
    }
    function measure() {
      offsets = pages.map((p) => p.offsetTop);
      paint();
    }
    function paint() {
      frame = 0;
      const page = Math.max(
        0,
        offsets.findLastIndex((offset) => offset <= scrollY + 1),
      );
      const next = offsets[page + 1];
      const span = next ? Math.min(innerHeight, next - offsets[page]) : 0;
      const fraction = next ? ramp((scrollY - next + span) / span) : 0;
      const raw = page + fraction;
      const phase = still ? Math.round(raw) : raw;
      progress.current = phase;
      setCurrent(Math.round(phase));
      const blend = ease(ramp(((phase % 1) - 0.1) / 0.8));
      const from = Math.floor(phase),
        to = Math.ceil(phase);
      const season = maps[from] + (maps[to] - maps[from]) * blend;
      el.style.setProperty('--read', phase / (pages.length - 1));
      el.style.setProperty('--turn', still ? 0 : Math.sin(fraction * Math.PI));
      el.style.setProperty('--sign', scrollY < y ? -1 : 1);
      y = scrollY;
      scenes.forEach((s, i) => {
        s.style.visibility = i === Math.floor(season) || i === Math.ceil(season) ? 'visible' : 'hidden';
        s.style.opacity = i <= season ? 1 : season % 1;
      });
      places.forEach((s, i) => {
        s.style.opacity = i === from ? 1 - blend : i === to ? blend : 0;
        s.style.setProperty('--slide', Math.max(-1, Math.min(1, i - phase)));
      });
      pages.forEach((p, i) => {
        const d = still ? 0 : Math.max(-1, Math.min(1, i - phase));
        p.style.setProperty('--delta', d);
        p.style.setProperty('--fade', ease(ramp((Math.abs(d) - 0.18) / 0.7)));
        p.style.setProperty('--viewport-top', `${scrollY - offsets[i]}px`);
      });
    }
    function move(e) {
      if (still || e.pointerType !== 'mouse') return;
      el.style.setProperty('--x', e.clientX / innerWidth - 0.5);
      el.style.setProperty('--y', e.clientY / innerHeight - 0.5);
    }
    function scroll() {
      scheduleSettle();
      if (!frame) frame = requestAnimationFrame(paint);
    }
    const observer = new ResizeObserver(measure);
    pages.forEach((p) => observer.observe(p));
    const linked = !el.dataset.ready && pages.find((p) => p.id === location.hash.slice(1));
    if (linked) linked.scrollIntoView({ behavior: 'instant' });
    el.dataset.ready = 'true';
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('pointermove', move);
    // Browser tab navigation can put the next control underneath the fixed header.
    function revealFocus(event) {
      const field = event.target;
      if (!field.closest('.page') || !field.matches(':focus-visible')) return;
      const box = field.getBoundingClientRect();
      if (box.top < 85 || box.bottom > innerHeight - 85) {
        cancelGesture();
        const section = field.closest('.page');
        if (section.offsetHeight <= innerHeight + 2) section.scrollIntoView({ behavior: 'instant' });
        else field.scrollIntoView({ behavior: 'instant', block: 'center' });
      }
    }
    const gestures = {
      focusin: revealFocus,
      wheel: beginGesture,
      touchstart: beginGesture,
      touchend: endTouch,
      touchcancel: cancelGesture,
      click: cancelGesture,
      keydown: cancelGesture,
    };
    for (const [event, handler] of Object.entries(gestures))
      window.addEventListener(event, handler, { passive: true });
    return () => {
      cancelGesture();
      for (const [event, handler] of Object.entries(gestures)) window.removeEventListener(event, handler);
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('pointermove', move);
    };
  }, [root, progress, still, setCurrent]);
}
function Lake({ paused }) {
  const ref = useRef(null);
  React.useEffect(() => {
    const video = ref.current;
    if (paused) video.pause();
    else video.play().catch(() => {}); // The painted view underneath doubles as the poster.
    return () => video.pause();
  }, [paused]);
  return (
    <video
      className="lake"
      ref={ref}
      onPlaying={(e) => e.currentTarget.classList.add('playing')}
      muted
      playsInline
      loop
      preload="none"
      src="assets/garden/lake.mp4"
    />
  );
}
export default function Garden({ progress, still, reading, current }) {
  return (
    <div className="garden" aria-hidden="true">
      <div className="world">
        {[0, 1, 2, 3].map((i) => (
          <div className="season" key={i}>
            <div className="view">
              <img
                className="land"
                src={`assets/garden/view${i}.webp`}
                alt=""
                fetchPriority={i === 0 ? 'high' : 'low'}
              />
              {i === 0 && !still && <Lake paused={reading || current > 1} />}
            </div>
            <img
              className="bough"
              src={`assets/garden/bough${i}.webp`}
              alt=""
              fetchPriority={i === 0 ? 'high' : 'low'}
            />
          </div>
        ))}
        {maps.map((_, i) => (
          <img
            key={i}
            className="place"
            src={`assets/garden/place${i}.webp`}
            alt=""
            fetchPriority={i === 0 ? 'high' : 'low'}
          />
        ))}
      </div>
      <div className="mist" />
      <Breeze progress={progress} disabled={still || reading} />
    </div>
  );
}
