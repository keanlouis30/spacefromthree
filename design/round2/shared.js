/* Shared content for the round-two studies. Everything here comes from @spacefromthree's own posts. */
window.SF3 = (function () {
  var reels = [
    { code: 'Dg6iAeeSlGW', tag: 'Finals · Game 1', title: 'The gold standard', big: '89', tone: 'c-maroon', topic: 'UAAP' },
    { code: 'Dg2CmPBxmB9', tag: 'Finals preview', title: 'It all comes down to this', big: 'UP', tone: 'c-paper', topic: 'UAAP' },
    { code: 'DgovTpfKkyd', tag: 'Final Four', title: 'Thriller in Manila', big: 'F4', tone: 'c-accent', topic: 'UAAP' },
    { code: 'DgUgmgoy-H0', tag: 'Eliminations', title: 'The Tamaraws are back', big: 'FEU', tone: 'c-gold', topic: 'UAAP' },
    { code: 'DgOfs4-yqfU', tag: 'Gilas', title: 'Boatwright joins Gilas', big: 'PH', tone: '', topic: 'Gilas' },
    { code: 'DgL7fV2ybp3', tag: 'UAAP 89', title: 'Three seasons wrap up', big: '3', tone: 'c-paper', topic: 'UAAP' },
    { code: 'DgH37U-SIqs', tag: 'UAAP 89', title: 'How the Archers got it done', big: 'W', tone: 'c-accent', topic: 'UAAP' },
    { code: 'DgE3wg4SDsQ', tag: 'Standings', title: 'Standings update, 11/23', big: '11/23', tone: 'c-gold', topic: 'UAAP' }
  ];
  var stories = [
    { title: 'Mamba moments', tag: 'Feature', blurb: 'A career in numbers: 5 titles, 2 Finals MVPs, 81 points in a night.' },
    { title: 'Anatomy of a superteam', tag: 'Analysis', blurb: 'Big names attract attention. Few make a splash in the playoffs.' },
    { title: 'New age Gilas', tag: 'National team', blurb: 'Back-to-back statement wins in Window 4 without a naturalized player.' },
    { title: 'Rivalry resurgence', tag: 'Preview', blurb: 'Taft and Katipunan clash for the hundredth time.' }
  ];
  var bodies = [["Five NBA championships. Two Finals MVPs. A league MVP, a scoring title, and 81 points in a single night.","Full feature coming soon."],["Superteams create the biggest buzz in the offseason, but most fail to make a splash in the playoffs.","Most of the endless discourse, 2K simulations, and hypotheticals fizzle out long before they ever produce a ring. Cementing only a few as legends of the game.","Obviously, big names attract attention. But some of these squads failed to raise a banner, turning into mere ball knowledge. Here we take a look at why these teams defined a generation."],["Gilas Pilipinas secured back-to-back statement wins in Window 4 of the 2027 FIBA World Cup Asian Qualifiers.","The National Team played without a naturalized player and showcased a new brand of basketball with a variety of lineups and schemes, some more successful than others. Either way, we were more than glad with the outcome of the window."],["The age-old rivalry of Taft and Katipunan clash for the hundredth time tonight. The last time they went at it, DLSU knocked ADMU out of the F4. But this is a new year with new faces and both sides reloaded.","Last 3 matches in the UAAP: 78–72 DLSU, 81–74 ADMU, 80–65 DLSU."]];
  stories.forEach(function (st, i) { st.body = bodies[i]; });
  var url = function (code) { return 'https://www.instagram.com/reel/' + code + '/'; };
  var cover = function (r) {
    var size = r.big.length > 3 ? 'font-size:40cqw' : r.big.length > 2 ? 'font-size:54cqw' : '';
    /* reels get their real cover from Instagram's embed; the lettering stays underneath until it loads */
    var live = r.code ? '<span class="ig"><iframe src="' + url(r.code) + 'embed/" loading="lazy" tabindex="-1" scrolling="no" aria-hidden="true" title=""></iframe></span>' : '';
    return '<a class="cover ' + r.tone + (r.code ? ' live' : '') + '" href="' + url(r.code) + '" target="_blank" rel="noopener" draggable="false" aria-label="' + r.title + ', reel on Instagram">' +
      '<span class="k">' + r.tag + '</span><span class="big" style="' + size + '" aria-hidden="true">' + r.big + '</span>' +
      '<span class="t">' + r.title + '</span>' + live + '</a>';
  };

  var palettes = [['Green', '#0a6b3b', '#f3efde'], ['Cobalt', '#2436c9', '#f3efde'], ['Purple', '#5b22b5', '#f3efde'], ['Tangerine', '#ec6a0c', '#0f0f0c']];
  function mountPalette() {
    var box = document.createElement('div');
    box.className = 'palette'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Try an accent colour');
    var saved = 0;
    try { saved = Number(localStorage.getItem('sf3-accent')) || 0; } catch (e) {}
    function apply(i) {
      document.documentElement.style.setProperty('--accent', palettes[i][1]);
      document.documentElement.style.setProperty('--on-accent', palettes[i][2]);
      Array.prototype.forEach.call(box.children, function (b, k) { b.setAttribute('aria-pressed', k === i); });
      try { localStorage.setItem('sf3-accent', i); } catch (e) {}
    }
    palettes.forEach(function (p, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.style.background = p[1]; b.title = p[0]; b.setAttribute('aria-label', p[0]);
      b.onclick = function () { apply(i); };
      box.appendChild(b);
    });
    document.body.appendChild(box);
    apply(saved);
  }
  document.addEventListener('DOMContentLoaded', mountPalette);

  /* The embed is laid out at 400px wide: a 54px header, then a 4:5 media area with the 9:16 art centred in it.
     Scale and shift it so only the art shows in the cover box. */
  var ART = 400 * 1.25 * 9 / 16, SIDE = (400 - ART) / 2, HEAD = 54;
  var sizer = new ResizeObserver(function (entries) {
    entries.forEach(function (e) {
      var k = e.contentRect.width / ART;
      if (k) e.target.firstChild.style.transform = 'translate(' + (-SIDE * k) + 'px,' + (-HEAD * k) + 'px) scale(' + k + ')';
    });
  });
  function watch() { Array.prototype.forEach.call(document.querySelectorAll('.ig:not([data-fit])'), function (el) { el.setAttribute('data-fit', ''); sizer.observe(el); }); }
  new MutationObserver(watch).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('load', function (e) { if (e.target.tagName === 'IFRAME') e.target.classList.add('on'); }, true);
  return { reels: reels, stories: stories, cover: cover, url: url, still: window.matchMedia('(prefers-reduced-motion: reduce)').matches };
})();
