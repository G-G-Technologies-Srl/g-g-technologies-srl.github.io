/* Image viewer: the screenshots of a page, enlarged over the page itself.
   Every <a data-zoom href="picture"><img></a> of the page is one picture of the same gallery. The
   links stay plain links: without this script, or with a modifier key, they open the picture as they
   always did. The file is self-contained, stylesheet included, because three kinds of page load it:
   the two homes, the inner pages, and the Titanium pages served from the gg-releases repository. */
{
  'use strict';

  // -----------------------------------------------------------------------------------------------------------------
  //  c o n s t
  // -----------------------------------------------------------------------------------------------------------------

  const WORDS = {
    it: { label: 'Immagini ingrandite', close: 'Chiudi e torna alla pagina', prev: 'Immagine precedente', next: 'Immagine successiva', of: 'di' },
    en: { label: 'Enlarged images', close: 'Close and return to the page', prev: 'Previous image', next: 'Next image', of: 'of' },
  };
  const MAX_SCALE = 5;
  const PHONE = '(hover: none) and (max-width: 900px)';
  const ICONS = { close: 'M6 6l12 12M18 6L6 18', prev: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7' };

  // The viewer is dark in both themes, so it carries its own colours instead of the variables of the page.
  const CSS = `
a[data-zoom] { cursor: zoom-in; }
html.has-viewer { overflow: hidden; }
.viewer { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; background: #070a13; color: #eef1f8; overflow: hidden; }
.viewer[open] { display: grid; grid-template-rows: auto minmax(0, 1fr) auto; }
.viewer::backdrop { background: #070a13; }
.viewer-bar { display: flex; align-items: center; justify-content: space-between; min-height: 64px; padding: 8px 8px 8px 20px; }
.viewer-count { color: #aab3c9; font-size: 0.95rem; font-variant-numeric: tabular-nums; }
.viewer button { display: grid; place-items: center; width: 48px; height: 48px; margin: 0; padding: 0; border: 1px solid rgba(255, 255, 255, 0.17); border-radius: 50%; background: rgba(23, 33, 54, 0.92); color: #eef1f8; cursor: pointer; }
.viewer button:hover { border-color: #34d399; }
.viewer button:focus-visible { outline: 3px solid #34d399; outline-offset: 2px; }
.viewer button[disabled] { visibility: hidden; }
.viewer svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.viewer-track { display: flex; min-width: 0; overflow-x: auto; overflow-y: hidden; scroll-snap-type: x mandatory; overscroll-behavior: contain; scrollbar-width: none; }
.viewer-track::-webkit-scrollbar, .viewer-slide::-webkit-scrollbar { display: none; }
.viewer-slide { flex: 0 0 100%; display: flex; min-width: 0; overflow: hidden; scroll-snap-align: center; scroll-snap-stop: always; touch-action: pan-x pan-y; scrollbar-width: none; }
.viewer-slide img { display: block; flex: none; max-width: none; margin: auto; border-radius: 8px; cursor: zoom-in; user-select: none; -webkit-user-drag: none; }
.viewer.is-zoomed .viewer-track { overflow-x: hidden; }
.viewer.is-zoomed .viewer-slide { overflow: auto; overscroll-behavior: contain; }
.viewer.is-zoomed .viewer-slide img { border-radius: 0; cursor: zoom-out; }
.viewer.is-zoomed .viewer-caption { visibility: hidden; }
.viewer-caption { width: 100%; max-width: 80ch; max-height: 36vh; margin: 0 auto; padding: 12px 20px 20px; overflow: auto; font-size: 0.95rem; line-height: 1.45; text-align: center; }
.viewer-prev, .viewer-next { position: absolute; top: 50%; transform: translateY(-50%); }
.viewer-prev { left: 16px; }
.viewer-next { right: 16px; }
/* On a phone the arrows sit in the bar, beside the close button: the picture keeps the whole width. */
@media ${PHONE} {
  .viewer .viewer-prev, .viewer .viewer-next { top: 8px; left: auto; transform: none; }
  .viewer .viewer-prev { right: 120px; }
  .viewer .viewer-next { right: 64px; }
}
/* A phone held sideways has no height to spare for the words. */
@media (max-height: 480px) { .viewer .viewer-caption { display: none; } }
`;

  class ImageViewer {
    // ---------------------------------------------------------------------------------------------------------------
    //  c t r
    // ---------------------------------------------------------------------------------------------------------------

    constructor() {
      const style = document.createElement('style');
      style.textContent = CSS;
      document.head.append(style);
      this.words = WORDS[document.documentElement.lang.slice(0, 2)] || WORDS.en;
      this.dialog = null;
      this.index = 0;
      this.scale = 1;
      this.pinch = null;
      document.addEventListener('click', (event) => this._onLink(event));
    }

    // ---------------------------------------------------------------------------------------------------------------
    //  p u b l i c
    // ---------------------------------------------------------------------------------------------------------------

    open(links, index) {
      this._build(links);
      document.documentElement.classList.add('has-viewer');
      this.dialog.showModal();
      this._layout();
      this._goTo(index, 'instant');
      this._show(index);
      // One history entry, so the Back button of the phone closes the viewer and not the page.
      history.pushState({ viewer: true }, '');
    }

    close() {
      if (history.state && history.state.viewer) history.back();
      else this._dispose();
    }

    // ---------------------------------------------------------------------------------------------------------------
    //  p r i v a t e
    // ---------------------------------------------------------------------------------------------------------------

    _onLink(event) {
      const link = event.target.closest('a[data-zoom]');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      // Pages that carry a picture per theme hide one of the two: only the visible ones are the gallery.
      const links = [...document.querySelectorAll('a[data-zoom]')].filter((item) => item.offsetParent !== null);
      event.preventDefault();
      this.open(links, links.indexOf(link));
    }

    _build(links) {
      const button = (name) => `<button type="button" class="viewer-${name}" aria-label="${this.words[name]}">`
        + `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name]}"/></svg></button>`;
      const dialog = document.createElement('dialog');
      dialog.className = 'viewer';
      dialog.setAttribute('aria-label', this.words.label);
      dialog.innerHTML = `<div class="viewer-bar"><span class="viewer-count" aria-live="polite"></span>${button('close')}</div>`
        + `<div class="viewer-track"></div><p class="viewer-caption"></p>${button('prev')}${button('next')}`;
      this.dialog = dialog;
      this.track = dialog.querySelector('.viewer-track');
      this.caption = dialog.querySelector('.viewer-caption');
      this.slides = links.map((link) => this._slide(link));
      this.track.append(...this.slides.map((slide) => slide.node));
      document.body.append(dialog);

      dialog.querySelector('.viewer-close').addEventListener('click', () => this.close());
      dialog.querySelector('.viewer-prev').addEventListener('click', () => this._goTo(this.index - 1));
      dialog.querySelector('.viewer-next').addEventListener('click', () => this._goTo(this.index + 1));
      dialog.addEventListener('cancel', (event) => { event.preventDefault(); this.close(); });
      dialog.addEventListener('keydown', (event) => this._onKey(event));
      this.track.addEventListener('scroll', () => this._onScroll(), { passive: true });
      this.track.addEventListener('click', (event) => this._onTap(event));
      this.track.addEventListener('touchstart', (event) => this._onPinchStart(event), { passive: true });
      this.track.addEventListener('touchmove', (event) => this._onPinchMove(event), { passive: false });
      this.onPop = () => this._dispose();
      let wide = innerWidth;
      this.onResize = () => {
        // The address bar of a phone changes the height alone: that must not undo an enlargement.
        if (this.scale > 1 && innerWidth === wide) return;
        wide = innerWidth;
        this._layout();
        this._goTo(this.index, 'instant');
      };
      addEventListener('popstate', this.onPop);
      addEventListener('resize', this.onResize);
    }

    _slide(link) {
      const thumb = link.querySelector('img');
      const width = Number(thumb.getAttribute('width')) || thumb.naturalWidth || 1600;
      const height = Number(thumb.getAttribute('height')) || thumb.naturalHeight || 1000;
      const node = document.createElement('div');
      const image = document.createElement('img');
      node.className = 'viewer-slide';
      image.loading = 'lazy';
      image.alt = thumb.alt;
      image.src = link.href;
      node.append(image);
      // The words under the picture: those of `data-zoom`, if it has any, otherwise the ones the page
      // already shows. The description for screen readers is the last resort, because it can be long.
      const figure = link.closest('figure');
      const words = link.querySelector('span') || (figure && figure.querySelector('figcaption'));
      return { node, image, width, ratio: width / height, caption: (link.dataset.zoom || (words ? words.textContent : thumb.alt)).trim() };
    }

    _dispose() {
      if (!this.dialog) return;
      removeEventListener('popstate', this.onPop);
      removeEventListener('resize', this.onResize);
      document.documentElement.classList.remove('has-viewer');
      this.dialog.close();
      this.dialog.remove();
      this.dialog = null;
      this.scale = 1;
    }

    // The longest caption sets the height of them all, so the picture does not jump from one to the next.
    _layout() {
      this.caption.style.height = '';
      let height = 0;
      for (const slide of this.slides) {
        this.caption.textContent = slide.caption;
        height = Math.max(height, this.caption.offsetHeight);
      }
      this.caption.textContent = this.slides[this.index] ? this.slides[this.index].caption : '';
      this.caption.style.height = `${height}px`;
      this._fitAll();
    }

    _fitWidth(slide) {
      const arrows = this.slides.length > 1 && !matchMedia(PHONE).matches ? 160 : 0;
      return Math.min(this.track.clientWidth - arrows, this.track.clientHeight * slide.ratio, slide.width);
    }

    _fitAll() {
      this.scale = 1;
      this.dialog.classList.remove('is-zoomed');
      for (const slide of this.slides) this._size(slide, 1);
    }

    _size(slide, scale) {
      const width = this._fitWidth(slide) * scale;
      slide.image.style.width = `${width}px`;
      slide.image.style.height = `${width / slide.ratio}px`;
    }

    // Changes the scale and keeps the point under the finger, or under the pointer, where it is.
    _zoom(scale, x, y) {
      const slide = this.slides[this.index];
      const before = slide.image.getBoundingClientRect();
      const px = (x - before.left) / before.width;
      const py = (y - before.top) / before.height;
      this.scale = Math.min(MAX_SCALE, Math.max(1, scale));
      this.dialog.classList.toggle('is-zoomed', this.scale > 1.02);
      this._size(slide, this.scale);
      const after = slide.image.getBoundingClientRect();
      slide.node.scrollLeft += after.left + px * after.width - x;
      slide.node.scrollTop += after.top + py * after.height - y;
    }

    _goTo(index, behavior) {
      if (index < 0 || index >= this.slides.length) return;
      if (this.scale > 1) this._fitAll();
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.track.scrollTo({ left: index * this.track.clientWidth, behavior: still ? 'instant' : behavior || 'smooth' });
    }

    _show(index) {
      const total = this.slides.length;
      this.index = index;
      this.caption.textContent = this.slides[index].caption;
      this.dialog.querySelector('.viewer-count').textContent = total > 1 ? `${index + 1} ${this.words.of} ${total}` : '';
      this.dialog.querySelector('.viewer-prev').disabled = index === 0;
      this.dialog.querySelector('.viewer-next').disabled = index === total - 1;
      for (const near of this.slides.slice(Math.max(0, index - 1), index + 2)) near.image.loading = 'eager';
    }

    _onScroll() {
      if (!this.dialog) return;
      const index = Math.round(this.track.scrollLeft / this.track.clientWidth);
      if (index !== this.index && this.slides[index]) this._show(index);
    }

    _onKey(event) {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (!step) return;
      event.preventDefault();
      this._goTo(this.index + step);
    }

    _onTap(event) {
      const slide = this.slides[this.index];
      if (event.target !== slide.image) {
        this.close();
        return;
      }
      const full = slide.width / this._fitWidth(slide);
      this._zoom(this.scale > 1.02 ? 1 : Math.min(3, Math.max(1.6, full)), event.clientX, event.clientY);
    }

    _onPinchStart(event) {
      this.pinch = event.touches.length === 2 ? { span: this._span(event), scale: this.scale } : null;
    }

    _onPinchMove(event) {
      if (!this.pinch || event.touches.length !== 2) return;
      event.preventDefault();
      const [a, b] = event.touches;
      this._zoom(this.pinch.scale * this._span(event) / this.pinch.span, (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2);
    }

    _span(event) {
      const [a, b] = event.touches;
      return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    }
  }

  if (window.HTMLDialogElement && document.querySelector('a[data-zoom]')) new ImageViewer();
}
