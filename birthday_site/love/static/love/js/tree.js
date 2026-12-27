/* Heart tree: builds the heart-shaped canopy and the falling hearts.
   Needs: <div class="tree" id="tree"> ... <div class="canopy" id="canopy"></div> </div> */
(function () {
  var tree = document.getElementById('tree');
  var canopy = document.getElementById('canopy');
  if (!tree || !canopy) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var COLORS = ['#ff4081', '#ff6fa5', '#f06292', '#e91e63', '#ffb300', '#ffd54f', '#ba68c8', '#ff8a65', '#ffa6c1'];
  var HEART = '\u2665';
  var rand = function (a, b) { return a + Math.random() * (b - a); };
  var pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };

  // random point inside a heart: returns percentages of the canopy box
  function heartPoint() {
    for (var i = 0; i < 200; i++) {
      var x = rand(-1.2, 1.2), y = rand(-1.0, 1.3);
      var a = x * x + y * y - 1;
      if (a * a * a - x * x * y * y * y <= 0) {
        return { x: 50 + (x / 1.2) * 48, y: ((1.3 - y) / 2.3) * 100 * 0.96 + 2 };
      }
    }
    return { x: 50, y: 40 };
  }

  // clear anything an older script put in the canopy
  canopy.innerHTML = '';
  var old = tree.querySelectorAll('.fall');
  for (var k = 0; k < old.length; k++) old[k].remove();

  // ---- leaves: bloom from the bottom of the heart upwards ----
  var count = window.innerWidth < 600 ? 150 : 210;
  var frag = document.createDocumentFragment();
  for (var i = 0; i < count; i++) {
    var p = heartPoint();
    var s = document.createElement('span');
    s.className = 'lv';
    s.textContent = HEART;
    s.style.setProperty('--x', p.x.toFixed(1) + '%');
    s.style.setProperty('--y', p.y.toFixed(1) + '%');
    s.style.setProperty('--s', rand(9, 18).toFixed(0) + 'px');
    s.style.setProperty('--c', pick(COLORS));
    s.style.setProperty('--r', rand(-35, 35).toFixed(0) + 'deg');
    s.style.setProperty('--delay', (1.8 + ((100 - p.y) / 100) * 1.8 + rand(0, 0.5)).toFixed(2) + 's');
    frag.appendChild(s);
  }
  canopy.appendChild(frag);

  // ---- falling hearts ----
  if (reduce) return;
  var alive = 0;
  function drop() {
    if (document.hidden || alive > 40) return;
    var p = heartPoint();
    var f = document.createElement('span');
    f.className = 'fall';
    f.textContent = HEART;
    f.style.left = (canopy.offsetLeft + (p.x / 100) * canopy.offsetWidth) + 'px';
    f.style.top  = (canopy.offsetTop  + (p.y / 100) * canopy.offsetHeight) + 'px';
    f.style.setProperty('--s', rand(10, 18).toFixed(0) + 'px');
    f.style.setProperty('--c', pick(COLORS));
    f.style.setProperty('--t', rand(4.5, 7).toFixed(1) + 's');
    f.style.setProperty('--dx', rand(-60, 60).toFixed(0) + 'px');
    f.style.setProperty('--fall', (tree.offsetHeight - canopy.offsetTop - (p.y / 100) * canopy.offsetHeight - 10).toFixed(0) + 'px');
    f.style.setProperty('--spin', rand(-200, 200).toFixed(0) + 'deg');
    f.addEventListener('animationend', function () { f.remove(); alive--; });
    tree.appendChild(f);
    alive++;
  }
  setTimeout(function () { setInterval(drop, 600); }, 5200);
})();