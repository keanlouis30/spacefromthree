'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { REELS, reelCover, reelUrl } from '@/lib/reels';
import { STORIES, STORY_MARKS } from '@/lib/stories';

const ITEMS = [
  ...REELS.map((r) => ({ key: r.code, topic: r.topic as string, tag: r.tag, title: r.title, href: reelUrl(r.code), cover: reelCover(r.code), mark: '' })),
  ...STORIES.map((s) => ({ key: s.slug, topic: 'Features', tag: s.tag, title: s.title, href: `/stories/${s.slug}`, cover: '', mark: STORY_MARKS[s.slug] ?? '' })),
];
type Item = (typeof ITEMS)[number];
const FILTERS = ['All', 'UAAP', 'Gilas', 'Features'];

function Tile({ item, sizes }: { item: Item; sizes: string }) {
  return item.cover
    ? <Image src={item.cover} alt="" width={1080} height={1920} sizes={sizes} />
    : <span className="tile">{item.mark}</span>;
}

/* Everything in one filterable list. With a mouse, a preview follows the cursor. */
export function ReelIndex() {
  const [filter, setFilter] = useState('All');
  const [peek, setPeek] = useState<Item | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const at = useRef({ x: 0, y: 0 });
  const visible = useRef(false);
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    if (!peek) { visible.current = false; return; }
    const el = box.current!;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    const follow = () => {
      const k = still ? 1 : 0.16;
      at.current.x += (target.current.x - at.current.x) * k;
      at.current.y += (target.current.y - at.current.y) * k;
      const tilt = still ? 0 : Math.max(-10, Math.min(10, (target.current.x - at.current.x) * 0.06));
      el.style.transform = `translate(${at.current.x}px, ${at.current.y}px) rotate(${tilt}deg)`;
      frame = Math.abs(target.current.x - at.current.x) + Math.abs(target.current.y - at.current.y) > 0.5 ? requestAnimationFrame(follow) : 0;
    };
    wake.current = () => { if (!frame) follow(); };
    follow();
    const hide = () => setPeek(null);
    window.addEventListener('scroll', hide, { passive: true });
    return () => { wake.current = () => {}; cancelAnimationFrame(frame); window.removeEventListener('scroll', hide); };
  }, [peek]);

  function show(item: Item, px: number, py: number) {
    const w = box.current?.offsetWidth ?? 0;
    const h = w * (16 / 9);
    target.current = { x: Math.min(window.innerWidth - w - 32, px + 32), y: Math.max(12, Math.min(window.innerHeight - h - 12, py - h / 2)) };
    if (!visible.current) { at.current = { ...target.current }; visible.current = true; }
    setPeek(item);
    wake.current();
  }

  return (
    <section className="index" id="index" aria-label="Everything">
      <div className="filters" role="group" aria-label="Filter the index">
        {FILTERS.map((f) => (
          <button key={f} type="button" className="btn line" aria-pressed={filter === f} onClick={() => { setFilter(f); setPeek(null); }}>{f}</button>
        ))}
      </div>
      <ul className="list" onPointerLeave={() => setPeek(null)}>
        {ITEMS.filter((i) => filter === 'All' || i.topic === filter).map((item) => {
          const inner = (
            <>
              <span className="thumb" aria-hidden="true"><Tile item={item} sizes="96px" /></span>
              <small>{item.tag}</small>
              <span className="name">{item.title}</span>
              <span className="go">{item.cover ? 'Watch' : 'Read'} &rarr;</span>
            </>
          );
          const hover = {
            className: 'row',
            onPointerMove: (e: React.PointerEvent) => { if (e.pointerType === 'mouse') show(item, e.clientX, e.clientY); },
          };
          return (
            <li key={item.key}>
              {item.cover
                ? <a {...hover} href={item.href} target="_blank" rel="noopener noreferrer">{inner}</a>
                : <Link {...hover} href={item.href}>{inner}</Link>}
            </li>
          );
        })}
      </ul>
      <div className={`peek${peek ? ' on' : ''}`} ref={box} aria-hidden="true">
        {peek && <Tile item={peek} sizes="220px" />}
      </div>
    </section>
  );
}
