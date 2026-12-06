/* fig.js — draws a case study's architecture diagram from its own documented steps.
   Usage: <figure class="arch-fig" data-arch="#steps"> … </figure>, where #steps is the page's
   <ol class="flow">. Each <h3> in that list becomes one node, in order. No data is invented:
   change the list and the diagram follows. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, text) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    return n;
  }
  function wrapWords(label, max) {           /* split a label into lines of ~max characters */
    var words = label.split(' '), lines = [''], i;
    for (i = 0; i < words.length; i++) {
      var cur = lines[lines.length - 1];
      if ((cur + ' ' + words[i]).trim().length > max && cur) lines.push(words[i]);
      else lines[lines.length - 1] = (cur + ' ' + words[i]).trim();
    }
    return lines;
  }
  function draw(fig, steps) {
    var box = fig.querySelector('.arch-canvas');
    var W = box.clientWidth; if (!W) return;
    var vertical = W < 640, n = steps.length, node = 30;
    var svg = el('svg', { role: 'img', 'aria-label': 'Schematic of the build, in order: ' + steps.join(', ') + '.' });
    var H, pts = [];
    if (!vertical) {
      var col = W / n;           /* equal columns, one node centred in each, so labels never clip */
      H = 150; for (var i = 0; i < n; i++) pts.push([col * (i + .5), 52]);
    } else {
      var gap = 66; H = 40 + gap * (n - 1) + 30;
      for (var j = 0; j < n; j++) pts.push([24, 28 + j * gap]);
    }
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('height', H);
    pts.forEach(function (p, i) {
      if (i < n - 1) {
        var q = pts[i + 1];
        svg.appendChild(el('line', vertical
          ? { x1: p[0], y1: p[1] + node / 2, x2: q[0], y2: q[1] - node / 2, class: 'a-line' }
          : { x1: p[0] + node / 2, y1: p[1], x2: q[0] - node / 2, y2: q[1], class: 'a-line' }));
      }
    });
    pts.forEach(function (p, i) {
      var last = i === n - 1;
      svg.appendChild(el('rect', { x: p[0] - node / 2, y: p[1] - node / 2, width: node, height: node, class: last ? 'a-node end' : 'a-node' }));
      svg.appendChild(el('rect', { x: p[0] - 4, y: p[1] - 4, width: 8, height: 8, class: last ? 'a-core end' : 'a-core' }));
      var idx = (i + 1 < 10 ? '0' : '') + (i + 1);
      if (!vertical) {
        svg.appendChild(el('text', { x: p[0], y: p[1] - node / 2 - 10, 'text-anchor': 'middle', class: 'a-idx' }, idx));
        var max = Math.max(9, Math.floor((W / n - 12) / 8));
        wrapWords(steps[i], max).forEach(function (line, k) {
          svg.appendChild(el('text', { x: p[0], y: p[1] + node / 2 + 22 + k * 17, 'text-anchor': 'middle', class: 'a-lbl' }, line));
        });
      } else {
        svg.appendChild(el('text', { x: p[0] + node / 2 + 14, y: p[1] - 3, class: 'a-idx' }, idx));
        svg.appendChild(el('text', { x: p[0] + node / 2 + 14, y: p[1] + 14, class: 'a-lbl' }, steps[i]));
      }
    });
    /* one travelling square, removed by CSS when reduced motion is on */
    var a = pts[0], b = pts[n - 1];
    var tok = el('rect', { x: -3.5, y: -3.5, width: 7, height: 7, class: 'a-tok' });
    tok.appendChild(el('animateMotion', { dur: (n * 1.1) + 's', repeatCount: 'indefinite', path: 'M' + a[0] + ' ' + a[1] + 'L' + b[0] + ' ' + b[1] }));
    svg.appendChild(tok);
    box.innerHTML = ''; box.appendChild(svg);
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-arch]').forEach(function (fig) {
      var list = document.querySelector(fig.getAttribute('data-arch'));
      if (!list) return;
      var steps = Array.prototype.map.call(list.querySelectorAll('li > h3'), function (h) { return h.textContent.trim(); });
      if (steps.length < 2) return;
      var box = document.createElement('div'); box.className = 'arch-canvas';
      fig.insertBefore(box, fig.firstChild);
      var redraw = function () { draw(fig, steps); };
      if (window.ResizeObserver) new ResizeObserver(redraw).observe(box); else { redraw(); window.addEventListener('resize', redraw); }
    });
  });
})();
