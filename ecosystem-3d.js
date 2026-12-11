/* Visual enhancement only: app.js continues to own selection, tabs, content and keyboard events. */
(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const assetRoot = new URL('assets/ecosystem-3d/', document.currentScript.src);
  const keys = ['solar', 'wind', 'bess', 'bio', 'hydrogen', 'digital'];
  const midpoint = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const translated = (p, origin) => [p[0] + origin[0], p[1] + origin[1]];
  const diamond = (rx, ry) => [[0, -ry], [rx, 0], [0, ry], [-rx, 0]];
  const outline = points => points.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join(' ') + 'Z';
  const line = points => points.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join(' ');
  function geometry(compact) {
    const center = compact ? [280, 243] : [410, 297.5];
    const dx = compact ? 190 : 255, dy = dx / 2;
    const positions = {
      solar: [center[0] - dx, center[1] - dy], wind: [center[0], center[1] - dy], bess: [center[0] + dx, center[1] - dy],
      bio: [center[0] - dx, center[1] + dy], hydrogen: [center[0], center[1] + dy], digital: [center[0] + dx, center[1] + dy]
    };
    const base = diamond(compact ? 64 : 82, compact ? 32 : 41);
    const hub = diamond(compact ? 54 : 64, compact ? 27 : 32);
    const sideIndex = {ne: 0, se: 1, sw: 2, nw: 3};
    const port = (vertices, origin, side) => {
      const i = sideIndex[side];
      return translated(midpoint(vertices[i], vertices[(i + 1) % 4]), origin);
    };
    const outer = (key, side) => port(base, positions[key], side);
    const inner = side => port(hub, center, side);
    // The two central technologies share the hub's vertical axis; peripheral ports remain side midpoints.
    const routes = {
      solar: [[outer('solar', 'se'), inner('nw')]],
      wind: [[translated(base[2], positions.wind), translated(hub[0], center)]],
      bess: [[outer('bess', 'sw'), inner('ne')]],
      bio: [[outer('bio', 'ne'), inner('sw')]],
      hydrogen: [[translated(base[0], positions.hydrogen), translated(hub[2], center)]],
      digital: [[outer('digital', 'nw'), inner('se')]]
    };
    return {compact, center, positions, base, hub, routes, width: compact ? 560 : 820, height: compact ? 460 : 550,
      labelY: (compact ? 32 : 41) + 28, thickness: compact ? 14 : 18};
  }
  function element(tag, attributes = {}) {
    const node = document.createElementNS(NS, tag);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  }
  let svg;
  const platforms = new Map();
  const assetBoxes = {solar: [146, 142, -121], wind: [132, 150, -143], bess: [148, 130, -111],
    bio: [134, 140, -119], hydrogen: [140, 80, -69], digital: [142, 142, -123]};
  function layout(compact) {
    svg ||= document.querySelector('.ecosystem');
    if (!svg) return;
    const g = geometry(compact);
    svg.setAttribute('viewBox', `0 0 ${g.width} ${g.height}`);
    svg.querySelector('.map-grid').setAttribute('width', g.width);
    svg.querySelector('.map-grid').setAttribute('height', g.height);
    const hub = svg.querySelector('.central-node');
    hub.setAttribute('transform', `translate(${g.center.join(' ')})`);
    const [n, e, s, w] = g.hub, down = p => [p[0], p[1] + g.thickness];
    hub.querySelector('.hub-surface').setAttribute('d', outline(g.hub));
    hub.querySelector('.hub-left').setAttribute('d', outline([w, s, down(s), down(w)]));
    hub.querySelector('.hub-right').setAttribute('d', outline([s, e, down(e), down(s)]));
    hub.querySelector('.hub-outline').setAttribute('d', outline(g.hub));
    svg.querySelectorAll('[data-node]').forEach(node => {
      const key = node.dataset.node;
      node.setAttribute('transform', `translate(${g.positions[key].join(' ')})`);
      const platform = platforms.get(key);
      platform.setAttribute('transform', `translate(${g.positions[key].join(' ')})`);
      platform.querySelector('.node-base').setAttribute('d', outline(g.base));
      platform.querySelector('.node-shadow').setAttribute('rx', compact ? 42 : 54);
      platform.querySelector('.node-shadow').setAttribute('ry', compact ? 12 : 15);
      node.querySelector('.node-label').setAttribute('y', g.labelY);
      const hit = node.querySelector('.node-hit');
      const scale = compact ? .82 : 1, [width, height, y] = assetBoxes[key], image = node.querySelector('.node-asset');
      const assetY = y * scale + (compact && key === 'hydrogen' ? 7 : 0), hitY = assetY - 3;
      hit.setAttribute('x', compact ? -87 : -105); hit.setAttribute('y', hitY);
      const labelBox = node.querySelector('.node-label').getBBox();
      hit.setAttribute('x', Math.min(compact ? -87 : -105, labelBox.x - 6));
      hit.setAttribute('width', Math.max(compact ? 174 : 210, labelBox.width + 12));
      hit.setAttribute('height', Math.max(g.labelY + 13, labelBox.y + labelBox.height + 6) - hitY);
      image.setAttribute('x', -width * scale / 2); image.setAttribute('width', width * scale);
      image.setAttribute('height', height * scale); image.setAttribute('y', assetY);
    });
    svg.querySelectorAll('[data-route]').forEach(route => route.setAttribute('d', g.routes[route.dataset.route].map(line).join(' ')));
    // The central wire passes behind the word Eolico, keeping its axis continuous and the label clear.
    const label = svg.querySelector('[data-node="wind"] .node-label').getBBox();
    const cutout = svg.querySelector('#wind-label-cutout');
    cutout.setAttribute('x', g.positions.wind[0] + label.x - 4);
    cutout.setAttribute('y', g.positions.wind[1] + label.y - 3);
    cutout.setAttribute('width', label.width + 8); cutout.setAttribute('height', label.height + 6);
    const mask = svg.querySelector('#wind-label-clearance');
    mask.setAttribute('width', g.width); mask.setAttribute('height', g.height);
    mask.firstElementChild.setAttribute('width', g.width); mask.firstElementChild.setAttribute('height', g.height);
  }
  // Exposed geometry is also used for deterministic midpoint and symmetry checks.
  window.E2BEcosystem = {geometry, layout};
  svg = document.querySelector('.ecosystem');
  if (!svg) return;
  svg.classList.add('ecosystem-3d');
  const defs = svg.querySelector('defs');
  const surface = element('linearGradient', {id: 'hub-surface-3d', x1: 0, y1: 0, x2: 0, y2: 1});
  [[0, '#aada82'], [.48, '#86c553'], [1, '#5a8a33']].forEach(([offset, color]) => surface.append(element('stop', {offset, 'stop-color': color})));
  const side = element('linearGradient', {id: 'hub-side-3d', x1: 0, y1: 0, x2: 1, y2: 0});
  [[0, '#3b5d20'], [.55, '#72a945'], [1, '#8ac15e']].forEach(([offset, color]) => side.append(element('stop', {offset, 'stop-color': color})));
  defs.append(surface, side);
  const windMask = element('mask', {id: 'wind-label-clearance', maskUnits: 'userSpaceOnUse', x: 0, y: 0});
  windMask.append(element('rect', {fill: '#fff'}), element('rect', {id: 'wind-label-cutout', fill: '#000'}));
  defs.append(windMask);
  const grid = defs.querySelector('#mapgrid');
  grid.setAttribute('width', 44); grid.setAttribute('height', 44);
  const gridLine = grid.querySelector('path');
  gridLine.setAttribute('d', 'M44 0H0V44'); gridLine.setAttribute('stroke', '#2b618c'); gridLine.setAttribute('opacity', '.20');
  const network = svg.querySelector('.network-lines');
  const flows = element('g', {class: 'energy-flows', 'aria-hidden': 'true', fill: 'none'});
  keys.forEach(key => flows.append(element('path', {'data-route': key, pathLength: 100})));
  network.after(flows);
  svg.querySelectorAll('[data-route="wind"]').forEach(route => route.setAttribute('mask', 'url(#wind-label-clearance)'));
  const hub = svg.querySelector('.central-node');
  const label = hub.querySelector('.central-label');
  hub.replaceChildren(element('path', {class: 'hub-left', fill: 'url(#hub-side-3d)'}),
    element('path', {class: 'hub-right', fill: '#598535'}),
    element('path', {class: 'hub-surface', fill: 'url(#hub-surface-3d)'}),
    element('path', {class: 'hub-outline', fill: 'none'}), label);
  label.setAttribute('y', 9);
  const platformLayer = element('g', {class: 'map-platforms', 'aria-hidden': 'true', 'pointer-events': 'none'});
  flows.after(platformLayer);
  svg.querySelectorAll('[data-node]').forEach(node => {
    const platform = element('g', {class: 'map-platform', 'data-platform': node.dataset.node, transform: node.getAttribute('transform')});
    platformLayer.append(platform);
    platforms.set(node.dataset.node, platform);
    const old = node.querySelector('.node-illustration');
    const shadow = element('ellipse', {class: 'node-shadow', cx: 0, cy: 10});
    platform.append(shadow, node.querySelector('.node-base'));
    const image = element('image', {class: 'node-asset', href: new URL(`${node.dataset.node}.webp`, assetRoot).href,
      preserveAspectRatio: 'xMidYMax meet', 'aria-hidden': 'true', decoding: 'async'});
    old.replaceWith(image);
    // Keep the hit surface above decorative layers, including the complete label.
    node.append(node.querySelector('.node-hit'));
  });
  const observer = new IntersectionObserver(entries => svg.classList.toggle('ecosystem-in-view', entries[0].isIntersecting));
  observer.observe(svg);
  document.fonts?.ready.then(() => layout(matchMedia('(max-width:600px)').matches));
})();
