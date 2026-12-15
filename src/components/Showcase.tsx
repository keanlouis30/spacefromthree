'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';
import { REELS, Reel, reelCover, reelUrl } from '@/lib/reels';
import { FEATURED, STORY_MARKS } from '@/lib/stories';

/* Scroll distance, as a share of the viewport height, that moves the rail by one reel. */
const STEP = 0.32;
const STEP_PHONE = 0.24;

/* Every featured article, the one closest to the reel's topic first. */
function related(reel: Reel) {
  const first = reel.topic === 'Gilas' ? 'new-age-gilas' : 'rivalry-resurgence';
  return [...FEATURED].sort((a, b) => Number(b.slug === first) - Number(a.slug === first));
}

const HEADLINE = ['A', 'third', 'space', 'for', 'sports'];
const BRACKET = 'M0 0H100C62 25 62 75 100 100H0Z';
const EDGE = 'M100 0C62 25 62 75 100 100';

function Wipe({ children }: { children: React.ReactNode }) {
  const side = (cls: string) => (
    <svg className={cls} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path d={BRACKET} />
      <path d={EDGE} />
    </svg>
  );
  return (
    <div className="wipe">
      <div className="pin">
        {side('l')}
        {side('r')}
        {children}
      </div>
    </div>
  );
}

/* The homepage above the index: a scroll-driven reel rail, then a bracket transition into the stacked
   long reads, then another into whatever follows. */
export function Showcase() {
  const root = useRef<HTMLDivElement>(null);
  const goRef = useRef<(i: number) => void>(() => {});
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const el = root.current!;
    const q = <T extends HTMLElement>(s: string) => el.querySelector(s) as T;
    const track = q('.track');
    const stage = q('.stage');
    const rail = q('.rail');
    const bar = q('.rail-bar b');
    const stories = q('.reads');
    const stack = q('.stack');
    const cards = Array.from(rail.children) as HTMLElement[];
    const slabs = Array.from(stack.children) as HTMLElement[];
    const wipes = Array.from(el.querySelectorAll<HTMLElement>('.wipe'));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const last = cards.length - 1;
    let frame = 0;

    const head = () => document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0;
    const spanOf = (w: HTMLElement) => w.offsetHeight - (w.firstElementChild as HTMLElement).offsetHeight;
    const hold = () => (still ? 0 : 0.4 * spanOf(wipes[0]));
    const span = () => track.offsetHeight - stage.offsetHeight - hold();
    const ease = (t: number) => { const c = Math.max(0, Math.min(1, t)); return c * c * (3 - 2 * c); };
    const center = (c: HTMLElement) => c.offsetLeft + c.offsetWidth / 2 - rail.clientWidth / 2;

    function paintRail() {
      if (!still) {
        const p = Math.max(0, Math.min(1, (head() - track.getBoundingClientRect().top) / (span() || 1)));
        rail.scrollLeft = p * (rail.scrollWidth - rail.clientWidth);
      }
      const mid = rail.scrollLeft + rail.clientWidth / 2;
      let best = 0;
      let bestDistance = Infinity;
      cards.forEach((c, i) => {
        const d = (c.offsetLeft + c.offsetWidth / 2 - mid) / c.offsetWidth;
        const a = Math.abs(d);
        if (a < bestDistance) { bestDistance = a; best = i; }
        if (!still) c.style.transform = `rotate(${Math.max(-7, Math.min(7, d * 4))}deg) translateY(${Math.min(40, a * a * 14)}px) scale(${Math.max(0.86, 1 - a * 0.07)})`;
      });
      bar.style.transform = `scaleX(${(best + 1) / cards.length})`;
      if (best !== activeRef.current) { activeRef.current = best; setActive(best); setOpen(null); }
    }

    /* each transition closes over what is above, names what is next, then opens */
    function paintWipes() {
      if (still) return;
      const under = [stage, stories];
      wipes.forEach((w, i) => {
        const [left, right] = Array.from(w.querySelectorAll('svg'));
        const title = w.querySelector('h2')!;
        const p = Math.max(0, Math.min(1, (head() - w.getBoundingClientRect().top) / (spanOf(w) || 1)));
        const shut = p < 0.4 ? ease(p / 0.4) : p < 0.6 ? 1 : 1 - ease((p - 0.6) / 0.4);
        const t = ease((p - 0.22) / 0.2);
        const line = String(1 - ease((shut - 0.55) / 0.35));
        left.style.transform = `translateX(${-101 * (1 - shut)}%)`;
        right.style.transform = `translateX(${101 * (1 - shut)}%) scaleX(-1)`;
        (left.lastElementChild as SVGElement).style.opacity = line;
        (right.lastElementChild as SVGElement).style.opacity = line;
        title.style.opacity = String(t);
        title.style.transform = `translateY(${60 * (1 - t)}px) scale(${0.9 + 0.1 * t})`;
        w.classList.toggle('shut', shut > 0.6);
        /* what was underneath is gone by the time the brackets reopen */
        under[i].style.opacity = p >= 0.4 ? '0' : '';
        under[i].style.pointerEvents = p >= 0.4 ? 'none' : '';
      });
    }

    function paintStack() {
      if (still) return;
      slabs.forEach((s, i) => {
        const next = slabs[i + 1];
        if (!next) return;
        const k = Math.max(0, Math.min(1, 1 - (next.getBoundingClientRect().top - s.getBoundingClientRect().top) / s.offsetHeight));
        s.style.transform = `scale(${1 - k * 0.05})`;
      });
    }

    function paint() { frame = 0; paintRail(); paintWipes(); paintStack(); }
    function schedule() { if (!frame) frame = requestAnimationFrame(paint); }

    function size() {
      if (!still) {
        const h = stage.offsetHeight;
        wipes[0].style.marginTop = `${-(h + hold())}px`;
        wipes[1].style.marginTop = `${-(wipes[1].firstElementChild as HTMLElement).offsetHeight}px`;
        track.style.height = `${h + last * (h + head()) * (window.innerWidth <= 760 ? STEP_PHONE : STEP) + hold()}px`;
      }
      paint();
    }

    const reelTop = (n: number) => track.getBoundingClientRect().top + window.scrollY - head() + (span() * n) / last;
    goRef.current = (i) => {
      const n = Math.max(0, Math.min(last, i));
      if (still) rail.scrollTo({ left: center(cards[n]) });
      else window.scrollTo({ top: reelTop(n), behavior: 'smooth' });
    };
    /* keyboard focus on a reel or its links moves the page to that reel */
    function follow(e: FocusEvent) {
      const target = e.target as HTMLElement;
      const n = cards.findIndex((c) => c.contains(target));
      if (still || n < 0 || !target.matches(':focus-visible')) return;
      window.scrollTo({ top: reelTop(n), behavior: 'instant' });
      schedule();
    }

    /* sideways drag or swipe moves the page, which moves the rail */
    let down = false;
    let moved = 0;
    let lastX = 0;
    function press(e: PointerEvent) {
      if (still || e.button !== 0 || (e.target as HTMLElement).closest('.idx, .more')) return;
      down = true; moved = 0; lastX = e.clientX;
    }
    function drag(e: PointerEvent) {
      if (!down) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      moved += Math.abs(dx);
      if (moved > 6) rail.classList.add('drag');
      const ratio = span() / (rail.scrollWidth - rail.clientWidth || 1);
      window.scrollBy({ top: -dx * ratio, behavior: 'instant' });
    }
    function release() { down = false; rail.classList.remove('drag'); }
    function swallow(e: MouseEvent) {
      if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; }
    }

    rail.addEventListener('focusin', follow);
    rail.addEventListener('pointerdown', press);
    rail.addEventListener('click', swallow, true);
    rail.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('pointermove', drag);
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', size);
    size();
    const rejump = window.setTimeout(() => {
      if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }, 80);

    return () => {
      window.clearTimeout(rejump);
      cancelAnimationFrame(frame);
      rail.removeEventListener('focusin', follow);
      rail.removeEventListener('pointerdown', press);
      rail.removeEventListener('click', swallow, true);
      rail.removeEventListener('scroll', schedule);
      window.removeEventListener('pointermove', drag);
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', size);
    };
  }, []);

  return (
    <div ref={root}>
      <div className="track" id="reels">
        <section className="stage" aria-label="Latest reels">
          <div className="ghost" aria-hidden="true"><span key={active}>{REELS[active].tag.split(' · ')[0]}</span></div>
          <div className="intro">
            <h1>
              {HEADLINE.map((w, i) => (
                <Fragment key={w}>
                  {i === 3 ? <br /> : i > 0 && ' '}
                  <span className={`w${w === 'third' ? ' accent' : ''}`}>
                    <span className="wi" style={{ '--i': i } as CSSProperties}>{w}</span>
                  </span>
                </Fragment>
              ))}
            </h1>
            <p>Not home, not the arena. A carefully crafted place where sports fans read, watch, and analyze together.</p>
          </div>

          <div className="rail">
            {REELS.map((r, i) => (
              <div key={r.code} className={`card${open === i ? ' open' : ''}`} style={{ '--i': Math.min(i, 3) } as CSSProperties}>
                <a className="cover" href={reelUrl(r.code)} target="_blank" rel="noopener noreferrer" draggable={false} aria-label={`${r.title}, reel on Instagram`}>
                  <Image src={reelCover(r.code)} alt="" width={1080} height={1920} sizes="(max-width: 640px) 62vw, 330px" priority={i < 3} draggable={false} />
                  <span className="play" aria-hidden="true" />
                </a>
                <div className="pop">
                  <div className="idx">
                    <p>Read with this reel</p>
                    {related(r).map((s) => (
                      <Link key={s.slug} href={`/stories/${s.slug}`}><span>{s.title}</span><small>{s.tag}</small></Link>
                    ))}
                  </div>
                </div>
                <button type="button" className="more" aria-label={`Articles for ${r.title}`} aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                  {open === i ? '×' : '+'}
                </button>
              </div>
            ))}
          </div>

          <div className="hud">
            <div className="count">{active + 1}<small>/ {REELS.length}</small></div>
            <div className="rail-bar"><b /></div>
            <a className="skip" href="#stories">Skip to stories &darr;</a>
            <div className="arrows">
              <button className="btn line" type="button" aria-label="Previous reel" onClick={() => goRef.current(activeRef.current - 1)}>&larr;</button>
              <button className="btn ink" type="button" aria-label="Next reel" onClick={() => goRef.current(activeRef.current + 1)}>&rarr;</button>
            </div>
          </div>
        </section>
      </div>

      <Wipe><h2>The long<br />reads</h2></Wipe>

      <section className="reads" id="stories" aria-label="The long reads">
        <div className="stack">
          {FEATURED.map((s, i) => (
            <Link key={s.slug} className="slab" href={`/stories/${s.slug}`} style={{ '--i': i } as CSSProperties}>
              <div className="words">
                <small>{s.tag}</small>
                <h3>{s.title}</h3>
                <div><p>{s.blurb}</p><p className="go">Read &rarr;</p></div>
              </div>
              <div className={`mark m${i}`} aria-hidden="true">{STORY_MARKS[s.slug]}</div>
            </Link>
          ))}
        </div>
      </section>

      <Wipe><h2>Everything</h2></Wipe>
    </div>
  );
}
