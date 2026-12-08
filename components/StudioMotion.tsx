import React, { useEffect, useRef } from 'react';

/** A contextual pointer for photographs. Links and buttons retain their native input behavior. */
export function PhotoPointer() {
  const label = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLSpanElement>(null);
  const arrow = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const node = label.current!;
    const media = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let x = 0, y = 0, currentX = 0, currentY = 0, visible = false;
    let clickMotion: Animation | undefined;
    const hide = () => {
      clickMotion?.cancel();
      visible = false;
      node.removeAttribute('data-visible');
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const follow = () => {
      currentX += (x - currentX) * .32;
      currentY += (y - currentY) * .32;
      node.style.transform = `translate3d(${currentX}px,${currentY}px,0)`;
      frame = Math.abs(x-currentX) + Math.abs(y-currentY) > .35 ? requestAnimationFrame(follow) : 0;
    };
    const move = (event: PointerEvent) => {
      const image = event.target instanceof Element && event.target.closest<HTMLElement>('[data-photo-action]');
      if (!media.matches || event.pointerType !== 'mouse' || !image) { if (visible) hide(); return; }
      const text = image.dataset.photoAction!;
      const isArrow = image.hasAttribute('data-arrow-cursor');
      node.toggleAttribute('data-arrow', isArrow);
      if (caption.current!.textContent !== text) caption.current!.textContent = text;
      x = Math.max(2, Math.min(event.clientX + (isArrow ? -node.offsetWidth / 2 : 14), innerWidth - node.offsetWidth - 2));
      y = Math.max(2, Math.min(event.clientY + (isArrow ? -node.offsetHeight / 2 : 16), innerHeight - node.offsetHeight - 2));
      if (!visible) { currentX = x; currentY = y; }
      visible = true;
      node.dataset.visible = '';
      if (!frame) follow();
    };
    const press = (event: PointerEvent) => {
      if (!visible || !media.matches || event.pointerType !== 'mouse' || event.button !== 0 ||
          !(event.target instanceof Element && event.target.closest('[data-arrow-cursor]'))) { hide(); return; }
      clickMotion?.cancel();
      clickMotion = arrow.current!.animate([
        { transform:'translateX(0)' },
        { transform:'translateX(-4px) scaleX(.88)', offset:.2 },
        { transform:'translateX(10px) scaleX(1.1)', offset:.52 },
        { transform:'translateX(0)' },
      ], {duration:440, easing:'cubic-bezier(.24,.74,.2,1)'});
    };
    document.addEventListener('pointermove', move, {passive:true});
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('scroll', hide, {passive:true});
    window.addEventListener('hashchange', hide);
    window.addEventListener('blur', hide);
    document.addEventListener('pointerdown', press);
    media.addEventListener('change', hide);
    return () => {
      hide();
      document.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('scroll', hide);
      window.removeEventListener('hashchange', hide);
      window.removeEventListener('blur', hide);
      document.removeEventListener('pointerdown', press);
      media.removeEventListener('change', hide);
    };
  }, []);
  return <div className="photo-pointer" ref={label} aria-hidden="true">
    <span ref={caption}/>
    <svg className="pointer-arrow" ref={arrow} viewBox="0 0 56 32" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false">
      <path className="arrow-shaft" pathLength="1" d="M5 18C17 18 22 15 32 15H49"/>
      <path className="arrow-head" d="m39 5 10 10-10 10"/>
    </svg>
  </div>;
}

export function RollingLabel({ text }: { text: string }) {
  return <span className="rolling-label"><span className="sr-only">{text}</span>
    <span className="rolling-line" aria-hidden="true">{Array.from(text).map((letter, index) =>
      <span className="rolling-glyph" key={index} style={{'--delay': index * 15 + 'ms'} as React.CSSProperties}>
        <span data-letter={letter}>{letter}</span>
      </span>
    )}</span>
  </span>;
}

export function useStudioMotion() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const home = root.current!;
    const cover = home.querySelector<HTMLElement>('.cover')!;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let observer: IntersectionObserver | undefined;
    let frame = 0;
    const parallax = () => {
      frame = 0;
      const offset = Math.max(0, -cover.getBoundingClientRect().top);
      cover.style.setProperty('--photo-offset', Math.min(54, offset * .12) + 'px');
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(parallax); };
    const stop = () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
      frame = 0;
      cover.style.removeProperty('--photo-offset');
      home.querySelectorAll('[data-arrived]').forEach(el => el.removeAttribute('data-arrived'));
    };
    const start = () => {
      stop();
      if (preference.matches) return;
      parallax();
      window.addEventListener('scroll', onScroll, {passive:true});
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) {
          entry.target.setAttribute('data-arrived', '');
          observer?.unobserve(entry.target);
        }
      }, {threshold:.12});
      home.querySelectorAll('.section-title,.material-card,.studio-grid figure,.studio-grid h2,.work-pair a').forEach(el => observer!.observe(el));
    };
    start();
    preference.addEventListener('change', start);
    return () => {stop(); preference.removeEventListener('change', start);};
  }, []);
  return root;
}
