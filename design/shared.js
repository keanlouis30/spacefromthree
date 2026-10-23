/* Shared demo data + draft-room preview for the three design directions.
   ALL STAT NUMBERS BELOW ARE SAMPLE DATA. Replace with livestats.ph sync. */
(function () {
  var LEAGUES = {
    uaap: {
      label: 'UAAP',
      season: 'Season 89',
      schools: ['ADMU', 'ADU', 'DLSU', 'FEU', 'NU', 'UE', 'UP', 'UST'],
      pool: [
        { n: 'Quiambao', s: 'DLSU', p: 'F', ppg: 17.4, rpg: 8.1, apg: 4.9, fp: 38.6 },
        { n: 'Tuano', s: 'ADMU', p: 'F', ppg: 17.0, rpg: 7.2, apg: 2.1, fp: 31.2 },
        { n: 'Espinosa', s: 'ADMU', p: 'G', ppg: 12.8, rpg: 4.0, apg: 4.0, fp: 27.9 },
        { n: 'Amos', s: 'DLSU', p: 'C', ppg: 11.2, rpg: 9.6, apg: 1.3, fp: 29.4 },
        { n: 'Pablo', s: 'DLSU', p: 'G', ppg: 9.5, rpg: 3.2, apg: 5.1, fp: 24.8 },
        { n: 'Cortez', s: 'ADMU', p: 'G', ppg: 8.9, rpg: 2.8, apg: 2.0, fp: 19.5 }
      ]
    },
    ncaa: {
      label: 'NCAA',
      season: 'Season 101',
      schools: ['CSB', 'ARE', 'EAC', 'JRU', 'LET', 'LYC', 'MAP', 'PER', 'SBU', 'SSC'],
      pool: [
        { n: 'Escamis', s: 'MAP', p: 'G', ppg: 16.1, rpg: 4.3, apg: 5.2, fp: 34.0 },
        { n: 'Barba', s: 'LYC', p: 'G', ppg: 19.8, rpg: 3.9, apg: 3.4, fp: 33.1 },
        { n: 'Liwag', s: 'CSB', p: 'F', ppg: 14.6, rpg: 11.3, apg: 2.2, fp: 36.7 },
        { n: 'Flores', s: 'ARE', p: 'F', ppg: 13.0, rpg: 10.4, apg: 1.8, fp: 30.5 },
        { n: 'Oczon', s: 'CSB', p: 'G', ppg: 15.0, rpg: 3.1, apg: 4.4, fp: 28.2 },
        { n: 'Are', s: 'SSC', p: 'F', ppg: 15.7, rpg: 6.6, apg: 1.9, fp: 27.0 }
      ]
    }
  };
  var TEAMS = ['Third Space FC', 'Rebound Szn', 'Dos Por Tres', 'Mid-Range Mafia', 'Bench Mob', 'Kuya’s Corner', 'Sunday League', 'Pick & Roll Call'];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function init(root) {
    var current = 'uaap';
    var left = 47;
    var q = function (s) { return root.querySelector(s); };
    var qa = function (s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };

    function render() {
      var L = LEAGUES[current];
      qa('[data-league]').forEach(function (b) {
        var on = b.getAttribute('data-league') === current;
        b.setAttribute('aria-pressed', on);
        b.classList.toggle('is-on', on);
      });
      qa('.js-league-name').forEach(function (e) { e.textContent = L.label; });
      qa('.js-season').forEach(function (e) { e.textContent = L.season; });
      var pool = q('.js-pool');
      if (pool) {
        pool.innerHTML = L.pool.map(function (p, i) {
          var gone = i < 3;
          return '<tr class="' + (gone ? 'is-gone' : '') + '"><td class="c-rank">' + (i + 1) + '</td><td class="c-name"><b>' + esc(p.n) + '</b><span>' + esc(p.s) + ' · ' + esc(p.p) + '</span></td>' +
            '<td>' + p.ppg.toFixed(1) + '</td><td>' + p.rpg.toFixed(1) + '</td><td>' + p.apg.toFixed(1) + '</td><td class="c-fp">' + p.fp.toFixed(1) + '</td>' +
            '<td class="c-act">' + (gone ? '<span class="gone">1.0' + (i + 1) + '</span>' : '<button type="button" class="draft-btn" data-i="' + i + '">Draft</button>') + '</td></tr>';
        }).join('');
      }
      var ticker = q('.js-ticker');
      if (ticker) {
        ticker.innerHTML = [1, 2, 3].map(function (n, k) {
          var p = L.pool[k];
          return '<li><em>1.0' + n + '</em><b>' + esc(p.n) + '</b><span>' + esc(TEAMS[n - 1]) + '</span></li>';
        }).join('');
      }
      var roster = q('.js-roster');
      if (roster) {
        var slots = ['G', 'G', 'F', 'F', 'C', 'BN', 'BN', 'BN'];
        roster.innerHTML = slots.map(function (s, i) {
          var p = null;
          return '<li class="' + (p ? 'is-filled' : '') + '"><i>' + s + '</i>' + (p ? '<b>' + esc(p.n) + '</b><span>' + esc(p.s) + '</span>' : '<span class="empty">Open</span>') + '</li>';
        }).join('');
      }
    }

    qa('[data-league]').forEach(function (b) {
      b.addEventListener('click', function () { current = b.getAttribute('data-league'); render(); });
    });

    var clock = qa('.js-clock');
    setInterval(function () {
      left = left <= 0 ? 60 : left - 1;
      var t = '0:' + (left < 10 ? '0' : '') + left;
      clock.forEach(function (c) { c.textContent = t; c.classList.toggle('is-low', left <= 10); });
    }, 1000);

    render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    Array.prototype.slice.call(document.querySelectorAll('[data-draft]')).forEach(init);
  });
})();
