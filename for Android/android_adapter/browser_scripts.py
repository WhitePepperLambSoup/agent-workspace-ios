# ruff: noqa: E501 -- JavaScript source kept readable as written.
"""What the in-app browser's tools run inside a page (browser.py), for Android's WebView and iOS's.

Each script is one expression. `build` puts LIBRARY in front: the helpers every script shares.
They look through the document, its open shadow roots and its same-origin frames, so a shop
built from web components reads like any other page.
"""

from __future__ import annotations

import json
import re
from typing import Any

# The numbers (refs) stay on the elements as data-agent-ref until the next snapshot or search.
LIBRARY = r"""
  const words = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();
  const styleOf = (el, pseudo) => (el.ownerDocument.defaultView || window).getComputedStyle(el, pseudo);
  const parentOf = (node) => node.parentElement || (node.getRootNode && node.getRootNode().host) || null;
  const inside = (outer, node) => { for (let at = node; at; at = parentOf(at)) if (at === outer) return true; return false; };
  const roots = () => {
    const found = [], queue = [document];
    while (queue.length && found.length < 120) {
      const root = queue.shift();
      found.push(root);
      for (const el of root.querySelectorAll('*')) {
        if (el.shadowRoot) queue.push(el.shadowRoot);
        if (el.tagName === 'IFRAME' || el.tagName === 'FRAME') {
          try { const inner = el.contentDocument; if (inner && inner.body && el.getBoundingClientRect().height > 1) queue.push(inner); } catch { /* another site's frame */ }
        }
      }
    }
    return found;
  };
  const visible = (el) => {
    const box = el.getBoundingClientRect();
    if (box.width < 1 || box.height < 1) return false;
    const style = styleOf(el);
    return style.visibility !== 'hidden' && style.display !== 'none';
  };
  // Shops hide the radio button and draw its label: what is seen and pressed is the label.
  const faceOf = (el) => {
    if (el.tagName !== 'INPUT' || !/^(radio|checkbox|file)$/.test(el.type)) return el;
    for (const label of el.labels || []) if (visible(label)) return label;
    return el;
  };
  const CONTROLS = 'a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=link],'
    + '[role=checkbox],[role=radio],[role=switch],[role=tab],[role=menuitem],[role=menuitemradio],[role=option],[role=combobox],[role=textbox],'
    + '[onclick],[contenteditable=""],[contenteditable=true]';
  const labelOf = (el, face) => {
    const tag = el.tagName.toLowerCase(), box = tag === 'input' || tag === 'textarea' || tag === 'select';
    const named = (el.getAttribute('aria-labelledby') || '').split(/\s+/).filter(Boolean)
      .map((id) => { const at = el.getRootNode().getElementById?.(id); return at ? at.innerText || at.textContent : ''; }).join(' ');
    const picture = el.querySelector?.('img[alt],svg title,[aria-label],[title]');
    const options = [el.getAttribute('aria-label'), named, face !== el ? face.innerText || face.textContent || face.title : '',
      box ? [...(el.labels || [])].map((label) => label.innerText || label.textContent).join(' ') : el.innerText || (el.children.length ? '' : el.textContent),
      tag === 'input' && /^(button|submit|reset)$/.test(el.type) ? el.value : '',
      el.placeholder, el.title, el.alt, picture && (picture.alt || picture.getAttribute('aria-label') || picture.getAttribute('title') || picture.textContent),
      el.getAttribute('data-value') || el.getAttribute('data-name') || el.getAttribute('data-color'), el.name];
    for (const option of options) { const text = words(option); if (text) return text.slice(0, 120); }
    return '';
  };
  // Signs that a choice cannot be bought, as the page draws them: evidence, not a verdict.
  const GONE = /sold-?_?out|unavailable|out-?_?of-?_?stock|no-?_?stock|not-?_?available|disabled|crossed|strike-?through/i;
  const looksOf = (el, face, label) => {
    const signs = [];
    for (const node of new Set([el, face, face.parentElement])) {
      if (!node) continue;
      // "disabled:opacity-50" names a rule, not the state: such classes are on every button.
      const name = (node.getAttribute('class') || '').split(/\s+/).find((part) => !part.includes(':') && GONE.test(part));
      if (name) signs.push('class ' + name.slice(0, 60));
      for (const { name: key, value } of node.attributes) {
        if (!key.startsWith('data-') || key === 'data-agent-ref' || value.length > 60) continue;
        const no = /^(false|0|no|null|undefined)$/i.test(value);
        if ((GONE.test(key) && !no) || (/(^|-)(available|availability|in-?stock)$/i.test(key) && (no || GONE.test(value)))) signs.push(`${key}=${value}`);
      }
    }
    for (let node = face, depth = 0; node && depth < 4; node = node.firstElementChild, depth += 1) {
      if (String(styleOf(node).textDecorationLine || styleOf(node).textDecoration || '').includes('line-through')) { signs.push('line-through'); break; }
    }
    let shown = 1;
    for (let node = face, depth = 0; node && depth < 3; node = node.parentElement, depth += 1) shown *= Number(styleOf(node).opacity || 1);
    if (shown > 0 && shown <= 0.5) signs.push('faded');
    if (label.length <= 24) {
      const slanted = /to (top|bottom|left|right) (top|bottom|left|right)|\b(45|135|225|315)deg/;
      const line = [null, '::before', '::after'].some((pseudo) => {
        const style = styleOf(face, pseudo);
        if (pseudo && (!style.content || style.content === 'none' || style.content === 'normal')) return false;
        const turned = pseudo && /^matrix\(([^,]+), ([^,]+)/.exec(style.transform || '');
        return (String(style.backgroundImage).includes('gradient') && slanted.test(style.backgroundImage)) || (turned && Math.abs(Number(turned[2])) > 0.2 && parseFloat(style.height) <= 4);
      });
      if (line || face.querySelector('svg line')) signs.push('diagonal line');
    }
    return [...new Set(signs)].slice(0, 4);
  };
  // What lies over the page (a cookie notice, a sign-up box), seen at its middle and its foot.
  const popups = () => {
    const found = [], all = words(document.body && (document.body.innerText || document.body.textContent)).length;
    const add = (el) => {
      const box = el.getBoundingClientRect();
      if (!visible(el) || box.right <= 0 || box.bottom <= 0 || box.left >= innerWidth || box.top >= innerHeight) return;
      if (found.some((other) => inside(other, el))) return;
      if (words(el.innerText || el.textContent).length > all * 0.7 && all > 400) return;
      // Shops keep closed menus and search boxes in the page: what is open is on top where it lies.
      const left = Math.max(0, box.left), right = Math.min(innerWidth, box.right), top = Math.max(0, box.top), bottom = Math.min(innerHeight, box.bottom);
      const onTop = (x, y) => {
        let at = document.elementFromPoint(x, y);
        while (at && at.shadowRoot) { const deeper = at.shadowRoot.elementFromPoint(x, y); if (!deeper || deeper === at) break; at = deeper; }
        return at && inside(el, at);
      };
      if (document.elementFromPoint && ![0.5, 0.2, 0.8].some((share) => onTop((left + right) / 2, top + (bottom - top) * share))) return;
      found.push(el);
    };
    for (const root of roots()) root.querySelectorAll('dialog[open],[role=dialog],[role=alertdialog],[aria-modal=true]').forEach(add);
    if (document.elementFromPoint) {
      for (const y of [innerHeight / 2, innerHeight - 24]) {
        let at = document.elementFromPoint(innerWidth / 2, y);
        while (at && at.shadowRoot) { const deeper = at.shadowRoot.elementFromPoint(innerWidth / 2, y); if (!deeper || deeper === at) break; at = deeper; }
        for (; at && at !== document.body; at = parentOf(at)) {
          const box = at.getBoundingClientRect();
          if (styleOf(at).position === 'fixed' && box.width * box.height >= innerWidth * innerHeight * 0.12) { add(at); break; }
        }
      }
    }
    return found.slice(0, 3);
  };
  // Every element that can be used, the ones in a popup first; their numbers are the refs.
  const collect = () => {
    const places = roots(), over = popups(), chosen = [], seen = new Set();
    places.forEach((root) => root.querySelectorAll('[data-agent-ref]').forEach((el) => el.removeAttribute('data-agent-ref')));
    const take = (el, extra) => {
      const face = faceOf(el);
      if (seen.has(el) || !(visible(el) || (face !== el && visible(face)))) return;
      seen.add(el);
      chosen.push({ el, face, extra, over: over.some((box) => inside(box, el)) });
    };
    let looked = 0;
    for (const root of places) {
      const taken = new Set(root.querySelectorAll(CONTROLS));
      for (const el of root.querySelectorAll('*')) {
        if (chosen.length >= 1500) break;
        if (taken.has(el)) { take(el); continue; }
        // Swatches and cards without a role: the outermost element with a hand cursor.
        if (looked > 6000 || /^(LABEL|SVG|PATH|IMG|SPAN|OPTION)$/i.test(el.tagName) && el.closest(CONTROLS)) continue;
        looked += 1;
        if (el.tagName === 'LABEL' && el.control) continue;
        if (styleOf(el).cursor !== 'pointer' || (el.parentElement && styleOf(el.parentElement).cursor === 'pointer')) continue;
        if (el.closest(CONTROLS) || el.querySelector(CONTROLS)) continue;
        take(el, true);
      }
    }
    chosen.sort((a, b) => Number(b.over) - Number(a.over));
    chosen.forEach((item, index) => { item.ref = index + 1; item.el.setAttribute('data-agent-ref', String(index + 1)); });
    return { chosen, over };
  };
  const describe = ({ el, face, extra, over, ref }) => {
    const tag = el.tagName.toLowerCase(), label = labelOf(el, face), item = { ref, tag };
    if (tag === 'input') item.type = el.type;
    else if (el.getAttribute('role')) item.role = el.getAttribute('role');
    if (extra) item.clickable = true;
    if (label) item.label = label;
    if (el.href) item.href = String(el.href).slice(0, 300);
    if (tag === 'input' || tag === 'textarea') {
      // What the user typed to sign in or to pay is theirs.
      const secret = el.type === 'password' || /password|cc-|one-time-code/.test(el.autocomplete || '');
      if (/^(radio|checkbox)$/.test(el.type)) item.checked = !!el.checked;
      else if (el.value && !/^(button|submit|reset)$/.test(el.type)) item.value = secret ? '(filled)' : String(el.value).slice(0, 120);
    }
    if (tag === 'select' && el.selectedOptions && el.selectedOptions[0]) {
      item.value = el.selectedOptions[0].text.trim().slice(0, 120);
      const options = [...el.options];
      item.options = options.slice(0, 30).map((option) => option.text.trim().slice(0, 60) + (option.disabled ? ' (disabled)' : ''));
      if (options.length > 30) item.more_options = options.length - 30;
    }
    const aria = (name) => el.getAttribute('aria-' + name);
    if (el.matches(':disabled') || aria('disabled') === 'true') item.disabled = true;
    if (['selected', 'pressed', 'checked', 'current'].some((name) => aria(name) && aria(name) !== 'false')) item.selected = true;
    if (aria('expanded')) item.expanded = aria('expanded') === 'true';
    if (over) item.popup = true;
    const looks = label ? looksOf(el, face, label) : [];
    if (looks.length) item.looks = looks;
    const box = face.getBoundingClientRect();
    if (el.ownerDocument === document && (box.bottom < 0 || box.top > innerHeight)) item.offscreen = true;
    return item;
  };
  const pageText = () => {
    const parts = roots().map((root, index) => {
      const top = root.body || root;
      const own = root.body ? [root.body] : [...root.children].filter((el) => !/^(STYLE|SCRIPT|TEMPLATE|SLOT)$/.test(el.tagName));
      const text = own.map((el) => el.innerText ?? el.textContent ?? '').join('\n').trim();
      return index && text ? (top === root ? '' : `[frame ${root.location?.href || ''}]\n`) + text : text;
    });
    return parts.filter(Boolean).join('\n\n').replace(/\n{3,}/g, '\n\n').trim();
  };
  const place = () => ({ y: Math.round(scrollY), height: document.documentElement.scrollHeight, viewport: innerHeight });
  const findTarget = (ref, selector) => {
    if (ref === null && !selector) return document.activeElement;
    for (const root of roots()) { const el = root.querySelector(ref === null ? selector : `[data-agent-ref="${ref}"]`); if (el) return el; }
    return null;
  };
"""

SNAPSHOT = r"""
  const { chosen, over } = collect(), text = pageText();
  const result = { url: location.href, title: document.title, text: text.slice(OFFSET, OFFSET + MAX_TEXT),
    truncated: text.length > OFFSET + MAX_TEXT, elements: chosen.slice(0, LIMIT).map(describe), scroll: place() };
  if (result.truncated) { result.next_offset = OFFSET + MAX_TEXT; result.text_chars = text.length; }
  if (chosen.length > LIMIT) result.more_elements = chosen.length - LIMIT;
  if (over.length) result.popup = over.map((el) => words(el.innerText || el.textContent).slice(0, 200)).join(' | ');
  return result;
"""

FIND = r"""
  const query = words(QUERY).toLowerCase(), { chosen } = collect(), text = pageText().replace(/[ \t]+/g, ' '), low = text.toLowerCase();
  const matches = chosen.map(describe).filter((item) => [item.label, item.href, item.value, ...(item.options || [])].some((part) => part && String(part).toLowerCase().includes(query)));
  matches.sort((a, b) => Number(words(b.label).toLowerCase() === query) - Number(words(a.label).toLowerCase() === query));
  const excerpts = [];
  let count = 0, shown = -1;
  for (let at = low.indexOf(query); at >= 0 && count < 500; at = low.indexOf(query, at + query.length)) {
    count += 1;
    if (excerpts.length >= 8 || at < shown) continue;
    const from = Math.max(0, at - 160);
    shown = Math.min(text.length, at + query.length + 240);
    excerpts.push((from ? '…' : '') + text.slice(from, shown).trim() + (shown < text.length ? '…' : ''));
  }
  const result = { url: location.href, title: document.title, found: count + matches.length > 0, in_text: count, excerpts, elements: matches.slice(0, 25) };
  if (matches.length > 25) result.more_elements = matches.length - 25;
  return result;
"""

DATA = r"""
  const short = (value, depth = 0) => {
    if (typeof value === 'string') return value.length > 400 ? value.slice(0, 400) + '…' : value;
    if (!value || typeof value !== 'object') return value;
    if (depth > 8) return '…';
    if (Array.isArray(value)) { const list = value.slice(0, 80).map((item) => short(item, depth + 1)); if (value.length > 80) list.push(`… ${value.length - 80} more`); return list; }
    return Object.fromEntries(Object.entries(value).filter(([key]) => !/^(review|reviews)$/.test(key)).slice(0, 60).map(([key, item]) => [key, short(item, depth + 1)]));
  };
  const blocks = [];
  for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
    try { const read = JSON.parse(script.textContent.trim().replace(/^<!--|-->$/g, '')); for (const item of [read].flat()) blocks.push(...(item && Array.isArray(item['@graph']) ? item['@graph'] : [item])); } catch { /* not valid JSON */ }
  }
  const kind = (item) => [item && item['@type']].flat().join(' ');
  const result = { url: location.href, title: document.title, json_ld: [] };
  let room = MAX_TEXT;
  // Products in a line per colour and size: the whole block often runs to 50 KB.
  const list = (value) => (value === undefined || value === null ? [] : [value].flat());
  const text = (value) => words(typeof value === 'object' && value ? value.name || value.value || value['@id'] : value);
  const offerLine = (offer, item) => {
    const price = list(offer.priceSpecification)[0] || {};
    const color = text(item.color || offer.color), size = text(item.size || offer.size), address = String(offer.url || item.url || '');
    const parts = [color && size ? '' : text(offer.name) || (item !== offer ? text(item.name) : ''), color, size,
      [offer.price ?? offer.lowPrice ?? price.price, offer.priceCurrency || price.priceCurrency].filter((part) => part !== undefined && part !== '').join(' '),
      text(offer.availability).replace(/^https?:\/\/schema\.org\//, ''), text(offer.sku || item.sku), address && !address.includes(location.pathname) ? address.slice(0, 160) : ''];
    return [...new Set(parts.filter(Boolean))].join(' | ');
  };
  const offersOf = (item) => list(item.offers).flatMap((offer) => (offer && offer.offers ? list(offer.offers) : [offer])).filter((offer) => offer && typeof offer === 'object');
  // A shop may state the same product once per picture or size: each is told once, with all its lines.
  const known = new Map();
  for (const item of blocks.filter((one) => /Product/.test(kind(one))).slice(0, 60)) {
    const lines = [...offersOf(item).map((offer) => offerLine(offer, item)), ...list(item.hasVariant).filter((one) => one && typeof one === 'object').flatMap((one) => { const own = offersOf(one); return own.length ? own.map((offer) => offerLine(offer, one)) : [offerLine(one, one)]; })];
    const product = { name: text(item.name), brand: text(item.brand), sku: text(item.sku || item.productGroupID || item.mpn), color: text(item.color), description: words(item.description).slice(0, 300), offers: [] };
    const key = [product.name, product.sku, product.color].join('|');
    if (!known.has(key)) known.set(key, { product, lines: new Set() });
    for (const line of lines) known.get(key).lines.add(line);
  }
  const products = [...known.values()].slice(0, 12).map(({ product, lines: all }) => {
    const lines = [...all];
    for (const line of lines) { if (room < line.length + 4) break; room -= line.length + 4; product.offers.push(line); }
    if (lines.length > product.offers.length) product.more_offers = lines.length - product.offers.length;
    return Object.fromEntries(Object.entries(product).filter(([, value]) => value && value.length !== 0));
  });
  if (products.length) result.products = products;
  for (const item of blocks) {
    if (/Product/.test(kind(item)) || /^(BreadcrumbList|WebSite|Organization)$/.test(kind(item))) continue;
    if (/ItemList/.test(kind(item)) && Array.isArray(item.itemListElement)) {
      result.items = result.items || [];
      for (const one of item.itemListElement) {
        const entry = (one && one.item && typeof one.item === 'object' ? one.item : one) || {}, offer = offersOf(entry)[0] || {};
        const line = [text(entry.name), [offer.price ?? offer.lowPrice, offer.priceCurrency].filter(Boolean).join(' '), String(entry.url || entry['@id'] || '').slice(0, 200)].filter(Boolean).join(' | ');
        if (!line || room < line.length + 4) continue;
        room -= line.length + 4;
        result.items.push(line);
      }
      continue;
    }
    const trimmed = short(item), size = JSON.stringify(trimmed ?? null).length;
    if (size > room) { result.left_out = [...(result.left_out || []), `${kind(item) || 'block'} (${size} characters)`].slice(0, 20); continue; }
    room -= size;
    result.json_ld.push(trimmed);
  }
  const meta = {};
  for (const tag of document.querySelectorAll('meta[property],meta[name]')) {
    const name = tag.getAttribute('property') || tag.getAttribute('name');
    if (/^(og:|product:|article:|description$|author$|date$|twitter:(label|data))/.test(name) && tag.content && Object.keys(meta).length < 40) meta[name] = tag.content.slice(0, 400);
  }
  if (Object.keys(meta).length) result.meta = meta;
  const canonical = document.querySelector('link[rel=canonical]');
  if (canonical) result.canonical = canonical.href;
  const items = [...document.querySelectorAll('[itemprop]')].filter((el) => /^(name|price|priceCurrency|availability|sku|gtin\w*|color|size|itemCondition|datePublished)$/.test(el.getAttribute('itemprop')))
    .slice(0, 80).map((el) => `${el.getAttribute('itemprop')}: ${words(el.content || el.href || el.getAttribute('datetime') || el.textContent).slice(0, 160)}`);
  if (items.length) result.microdata = items;
  const product = /^(.*\/products\/[^/?#]+)/.exec(location.origin + location.pathname);
  if (window.Shopify && product) { result.shopify_product_json = product[1].replace(/\.js(on)?$/, '') + '.js'; result.currency = window.Shopify.currency?.active; }
  const stores = ['__NEXT_DATA__', '__NUXT__', '__INITIAL_STATE__', '__PRELOADED_STATE__', '__APOLLO_STATE__'].filter((name) => window[name] || document.getElementById(name));
  if (stores.length) result.page_state = stores;
  return result;
"""

# One element, by the number the latest snapshot or search gave it, or by a CSS selector.
TARGET = r"""
  const ref = REF, el = findTarget(ref, SELECTOR);
  if (!el) return { ok: false, error: ref !== null ? 'element_not_found: take a new snapshot' : 'element_not_found' };
"""

# What a finger does, in order: menus open on pointerdown, buttons act on click.
POINTER = r"""
  const face = faceOf(el);
  face.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
  const box = face.getBoundingClientRect(), x = box.left + box.width / 2, y = box.top + box.height / 2;
  const send = (Kind, type, more) => face.dispatchEvent(new Kind(type, { bubbles: !/enter$/.test(type), cancelable: true, composed: true, clientX: x, clientY: y, button: 0, ...more }));
  const point = (type, more) => { if (typeof PointerEvent === 'function') send(PointerEvent, type, { pointerId: 1, pointerType: 'mouse', isPrimary: true, ...more }); };
  point('pointerover'); point('pointerenter'); send(MouseEvent, 'mouseover'); send(MouseEvent, 'mouseenter'); point('pointermove'); send(MouseEvent, 'mousemove');
"""

CLICK = (
    r"""
  if (el.matches(':disabled')) return { ok: false, error: 'element_disabled: the page has switched this control off' };
  // One page only: what would open in a new tab opens here.
  const link = el.closest('a[target],area[target],form[target]');
  if (link) link.target = '_self';
"""
    + POINTER
    + r"""
  const top = face.getRootNode().elementFromPoint?.(x, y);
  const cover = top && !inside(face, top) && !inside(top, face) ? words(top.innerText || top.getAttribute('aria-label') || top.tagName).slice(0, 80) : '';
  point('pointerdown', { buttons: 1 }); send(MouseEvent, 'mousedown', { buttons: 1, detail: 1 });
  if (el.focus) el.focus({ preventScroll: true });
  point('pointerup'); send(MouseEvent, 'mouseup', { detail: 1 });
  if (face.isConnected) face.click();
  return cover ? { ok: true, covered_by: cover } : { ok: true };
"""
)

HOVER = POINTER + "  return { ok: true };\n"

FILL = r"""
  const text = TEXT;
  if (el.matches(':disabled')) return { ok: false, error: 'element_disabled' };
  if (el.readOnly) return { ok: false, error: 'element_readonly' };
  if (el.tagName === 'INPUT' && /^(radio|checkbox|file|button|submit)$/.test(el.type)) return { ok: false, error: `a ${el.type} input takes no text: click it` };
  el.scrollIntoView({ block: 'center', behavior: 'instant' });
  el.focus();
  if (el.isContentEditable) { el.textContent = text; el.dispatchEvent(new InputEvent('input', { bubbles: true })); return { ok: true }; }
  if (el.tagName === 'SELECT') {
    const options = [...el.options], wanted = words(text).toLowerCase();
    const option = options.find((item) => item.value === text || item.text.trim() === text) || options.find((item) => words(item.text).toLowerCase() === wanted);
    if (!option) return { ok: false, error: 'option_not_found: ' + options.slice(0, 30).map((item) => item.text.trim()).join(', ') };
    el.value = option.value;
  } else {
    const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value')?.set;
    if (setter) setter.call(el, text); else el.value = text;
  }
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
  return { ok: true };
"""

PRESS = r"""
  const key = KEY;
  const codes = { Enter: 13, Escape: 27, Tab: 9, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 };
  const options = { key, code: key, keyCode: codes[key], which: codes[key], bubbles: true, cancelable: true, composed: true };
  const proceed = el.dispatchEvent(new KeyboardEvent('keydown', options));
  if (key === 'Enter') el.dispatchEvent(new KeyboardEvent('keypress', options));
  el.dispatchEvent(new KeyboardEvent('keyup', options));
  if (key === 'Enter' && proceed && el.form && el.tagName !== 'TEXTAREA') {
    if (el.form.target) el.form.target = '_self';
    if (el.form.requestSubmit) el.form.requestSubmit(); else el.form.submit();
    return { ok: true, submitted: true };
  }
  return { ok: true };
"""

# Where an element is on the screen, as shares of the visible part (a wide page is drawn smaller).
BOX = r"""
  const face = faceOf(el);
  face.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
  const box = face.getBoundingClientRect();
  if (box.width < 1 || box.height < 1) return { ok: false, error: 'element_not_visible' };
  const left = Math.max(0, box.left - 24), top = Math.max(0, box.top - 24);
  const right = Math.min(innerWidth, box.right + 24), bottom = Math.min(innerHeight, box.bottom + 24);
  if (right - left < 4 || bottom - top < 4) return { ok: false, error: 'element_not_visible' };
  return { ok: true, rect: { x: left / innerWidth, y: top / innerHeight, width: (right - left) / innerWidth, height: (bottom - top) / innerHeight } };
"""

# Every colour and size of a Shopify product as its shop has it now, not as the page was cached.
SHOPIFY = r"""await (async () => {
  const answer = await fetch(%s, { headers: { Accept: 'application/json' }, cache: 'no-store' });
  if (!answer.ok) return { problem: `HTTP ${answer.status}` };
  const product = await answer.json();
  return { title: product.title, options: (product.options || []).map((option) => option.name || option),
    variants: (product.variants || []).slice(0, 250).map((one) => `${one.title} | ${one.available ? 'available' : 'sold out'} | ${(one.price / 100).toFixed(2)} | ${one.sku || one.id}`) };
})()"""

PRESENT = r"""
  const text = words(QUERY).toLowerCase(), selector = SELECTOR;
  const shown = selector ? roots().some((root) => [...root.querySelectorAll(selector)].some((el) => visible(faceOf(el)))) : words(pageText()).toLowerCase().includes(text);
  return { found: shown };
"""

# Two equal answers in a row: scripts have stopped changing the page.
QUIET = "(() => [location.href, document.getElementsByTagName('*').length, document.body ? document.body.textContent.length : 0])()"

SCROLL = {
    "down": "window.scrollBy({ top: Math.round(innerHeight * 0.8), behavior: 'instant' })",
    "up": "window.scrollBy({ top: -Math.round(innerHeight * 0.8), behavior: 'instant' })",
    "top": "window.scrollTo({ top: 0, behavior: 'instant' })",
    "bottom": "window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' })",
}

# evaluate: the answer waits in the page, so an expression may use await. The box is asked for it.
_EVALUATE = r"""(() => {
  const box = window.__agentAnswer = { done: false };
  const finish = (name) => (value) => {
    try { box[name] = name === 'error' ? String((value && value.message) || value) : JSON.stringify(value === undefined ? null : value); } catch (error) { box.error = String(error.message || error); }
    box.done = true;
  };
  (async () => %s)().then(finish('value'), finish('error'));
  return { started: true };
})()"""
ANSWER = "(() => { const box = window.__agentAnswer; return box ? { done: box.done, value: box.value, error: box.error } : { lost: true }; })()"


def build(body: str, **values: Any) -> str:
    """The script for `body`, with its capitalized names replaced by these values as JSON."""
    if values:
        # In one pass: a text to type may hold any word, also one of these names.
        names = re.compile(r"\b(" + "|".join(name.upper() for name in values) + r")\b")
        body = names.sub(lambda m: json.dumps(values[m[0].lower()], ensure_ascii=False), body)
    return "(() => {" + LIBRARY + body + "})()"


def act(body: str, ref: int | None, selector: str | None, **values: Any) -> str:
    """`body` on one element (`el`)."""
    return build(TARGET + body, ref=ref, selector=selector, **values)


def evaluation(expression: str) -> tuple[str, str | None]:
    """The model writes an expression ("await fetch(…)") or a function's body ("…; return x")."""
    plain = expression.strip().rstrip(";")
    as_body = _EVALUATE % ("{\n" + expression + "\n}") if "return" in expression else None
    return _EVALUATE % ("(\n" + plain + "\n)"), as_body
