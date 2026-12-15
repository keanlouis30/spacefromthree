'use client';

import { useEffect, useRef, useState } from 'react';
import { SCHOOLS, SCHOOL_KEY } from '@/lib/schools';

/* Header button that recolours the site in a school's colours. The choice is remembered on the device;
   layout.tsx re-applies it before the first paint. */
export function SchoolPicker() {
  const menu = useRef<HTMLDivElement>(null);
  const [school, setSchool] = useState('');

  useEffect(() => { setSchool(document.documentElement.dataset.school ?? ''); }, []);

  function pick(id: string) {
    setSchool(id);
    if (id) document.documentElement.dataset.school = id;
    else delete document.documentElement.dataset.school;
    try { localStorage.setItem(SCHOOL_KEY, id); } catch { /* storage unavailable */ }
    menu.current?.hidePopover();
  }

  const current = SCHOOLS.find((s) => s.id === school) ?? SCHOOLS[0];

  return (
    <>
      <button type="button" className="school-btn" popoverTarget="school-menu" aria-label={`Colours: ${current.name}. Change school colours`}>
        <span className="swatch" aria-hidden="true" />
      </button>
      <div id="school-menu" className="school-menu" popover="auto" ref={menu}>
        <p>Wear your colours</p>
        <ul>
          {SCHOOLS.map((s) => (
            <li key={s.code}>
              <button type="button" aria-pressed={s.id === school} onClick={() => pick(s.id)}>
                {/* data-school on the swatch gives it that school's colours */}
                <span className="swatch" data-school={s.id || 'sf3'} aria-hidden="true" />
                <b>{s.code}</b>
                <span>{s.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
