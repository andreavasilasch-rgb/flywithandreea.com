/* Fly with Andreea, the empty leg block on the home page.
 *
 * The same card as the empty legs page and the route pages. This file only
 * redraws #emptyGrid and rewires the region buttons above it; the headline,
 * the lede and the green updated dot are the page's own and are left alone.
 *
 * Load order: fwa-legs.css, fwa-route-legs.css, the leg data, fwa-legs.js,
 * then this.
 */
(function () {
  var SHOWN = 12;          /* the home page shows a taste, not the whole list */

  /* the block speaks the page language */
  var LANG = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  var NOLEGS = {"en": "Legs on this part of the world appear and go within hours. Look again soon, or tell us the route you fly and we will watch it for you.", "it": "Le tratte in quest'area del mondo compaiono e spariscono nel giro di poche ore. Ricontrolla presto, oppure indicaci la rotta che voli e la seguiremo per te.", "fr": "Les vols à vide sur cette partie du monde apparaissent et disparaissent en quelques heures. Revenez bientôt, ou indiquez-nous votre route et nous la surveillerons pour vous.", "es": "Los trayectos en esta parte del mundo aparecen y desaparecen en pocas horas. Vuelve a mirar pronto, o dinos la ruta que vuelas y la vigilaremos por ti.", "ro": "Rutele din această parte a lumii apar și dispar în câteva ore. Revino curând sau spune-ne ruta pe care zbori și o urmărim pentru tine.", "ar": "تظهر الرحلات في هذه المنطقة من العالم وتختفي خلال ساعات. عُد قريبًا، أو أخبرنا بالمسار الذي تسافر عليه وسنتابعه لك."};
  var NOLEG = NOLEGS[LANG] || NOLEGS.en;

  /* the buttons say us, the data says united-states */
  var ALIAS = { us: 'united-states', 'united states': 'united-states',
                'middle east': 'middle-east' };

  function go() {
    var grid = document.getElementById('emptyGrid');
    if (!grid || !window.FWA_LEGS || !window.FWA_EL) return;

    var sec = grid.closest('.empty-section') || grid.parentElement;
    sec.classList.add('fwa-legs');
    grid.classList.add('fl-list');

    var today = new Date();
    var tsk = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    var all = (window.FWA_EL.legs || [])
      .filter(function (l) { return (l.sk || 0) >= tsk; })
      .sort(function (a, b) { return (a.sk || 0) - (b.sk || 0); });

    var region = 'all';

    function wanted() {
      if (region === 'all') return all;
      return all.filter(function (l) { return l.region === region; });
    }

    function paint() {
      var rows = wanted();
      grid.innerHTML = rows.length
        ? rows.slice(0, SHOWN).map(window.FWA_LEGS.card).join('')
        : '<div class="fl-nolive"><p>' + NOLEG + '</p></div>';
      window.FWA_LEGS.wire();

      /* the line above the buttons counts what is actually on offer */
      var up = sec.querySelector('.empty-update');
      if (up) {
        var dot = up.querySelector('.empty-update-dot');
        var tpl = up.getAttribute('data-tpl');
        if (!tpl) { tpl = up.textContent.replace(/\s+/g, ' ').trim(); up.setAttribute('data-tpl', tpl); }
        up.textContent = /\d+/.test(tpl) ? tpl.replace(/\d+/, all.length) : tpl;
        if (dot) up.insertBefore(dot, up.firstChild);
      }
    }

    var btns = sec.querySelectorAll('.empty-filter');
    [].forEach.call(btns, function (b) {
      /* The page's own handler is already on these buttons and would redraw
         the old cards first, so this one takes the click on the way down and
         stops it there. Without that the row flickers through the old card
         on every filter change. */
      b.addEventListener('click', function (e) {
        e.stopImmediatePropagation();
        var v = (b.getAttribute('data-cat') || 'all').toLowerCase();
        region = ALIAS[v] || v;
        [].forEach.call(btns, function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        paint();
      }, true);
      /* a region with nothing flying is dimmed rather than hidden, so the set
         of buttons does not change shape between visits */
      var v = (b.getAttribute('data-cat') || 'all').toLowerCase();
      var key = ALIAS[v] || v;
      if (key !== 'all' && !all.some(function (l) { return l.region === key; })) {
        b.style.opacity = '.42';
      }
    });

    paint();
  }

  if (document.readyState !== 'loading') go();
  else document.addEventListener('DOMContentLoaded', go);
}());
