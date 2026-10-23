import Link from 'next/link';
import { DraftPreview } from '@/components/DraftPreview';
import { UAAP_STANDINGS } from '@/lib/data';

const PAREN = 'M190 0C30 190 30 610 190 800L110 800C-30 600-30 200 110 0Z';

export default function Home() {
  return (
    <>
      <section className="hero" aria-label="Space From Three">
        <div className="wrap hero-in">
          <svg className="paren l" viewBox="0 0 200 800" aria-hidden="true"><path d={PAREN} /></svg>
          <svg className="paren r" viewBox="0 0 200 800" aria-hidden="true"><path d={PAREN} /></svg>
          <div className="hero-copy">
            <h1>A <span>third</span> space for sports</h1>
            <p>Not home, not the arena. A carefully crafted place where UAAP and NCAA fans read, watch, and draft together.</p>
          </div>
          <div className="act l"><span>Stories &middot; Recaps &middot; Video</span><Link className="btn ink" href="/stories">Read the stories</Link></div>
          <div className="act r"><span>UAAP &middot; NCAA &middot; Private leagues</span><Link className="btn green" href="/leagues/new">Start a draft</Link></div>
        </div>
      </section>

      <section className="panels" aria-label="Stories">
        <Link className="panel p-purple" href="/stories/mamba-moments"><span className="tag">Feature</span><div><h2>Mamba moments</h2><p>A career in numbers: 5 titles, 2 Finals MVPs, 81 points in a night.</p><div className="go">Read &rarr;</div></div><span className="ghostnum" aria-hidden="true">24</span></Link>
        <Link className="panel p-gold" href="/stories/anatomy-of-a-superteam"><span className="tag">Analysis</span><div><h2>Anatomy of a superteam</h2><p>Big names attract attention. Few make a splash in the playoffs. Here is why these squads defined a generation.</p><div className="go">Read &rarr;</div></div></Link>
        <Link className="panel p-ink" href="/stories/uaap-89-week-1-recap"><span className="tag">Recap</span><div><h2>UAAP 89 week 1</h2><p>Early guess on the Final 4, with key points for notable squads.</p><div className="go">Read &rarr;</div></div></Link>
        <Link className="panel p-paper" href="/stories/new-age-gilas"><span className="tag">National team</span><div><h2>New age Gilas</h2><p>Back-to-back statement wins in Window 4 without a naturalized player.</p><div className="go">Read &rarr;</div></div></Link>
        <Link className="panel p-green" href="/stories/weekend-in-60-seconds"><span className="tag">Video</span><div><div className="play" aria-hidden="true" /><h2>Weekend in 60 seconds</h2><p>Highlights and breakdowns from every game day.</p><div className="go">Watch &rarr;</div></div></Link>
      </section>

      <section className="recap" id="standings">
        <div className="wrap">
          <div>
            <h2>Weekend recap</h2>
            <p>Everything you missed this week at the U. Stakes continue to rise as parity now reigns over the league, with FEU the only team to lose just one game.</p>
          </div>
          <table className="stand">
            <thead><tr><th></th><th>UAAP 89 &middot; Men&rsquo;s</th><th>W&ndash;L</th></tr></thead>
            <tbody>
              {UAAP_STANDINGS.map((t, i) => (
                <tr key={t.code}>
                  <td>{i + 1}</td>
                  <td><i className="sw" style={{ background: t.color }} />{t.code}</td>
                  <td>{t.w}&ndash;{t.l}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <DraftPreview />
    </>
  );
}
