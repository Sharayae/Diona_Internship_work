/**
 * Every keystroke/checkbox click mutates the in-memory `state` object and
 * triggers a full re-render (rebuild blocks -> re-paginate -> remount),
 * because the height of a growing textarea can push content onto a new
 * page. A full remount replaces the DOM node the user was just typing
 * into, so the browser would otherwise drop focus after every character.
 *
 * createLiveRenderer wraps a render function so it remembers which
 * `data-field` had focus (and the caret position) before remounting, and
 * restores both afterwards.
 */
(function (global) {
  function createLiveRenderer(renderFn) {
    return function rerender() {
      const active = document.activeElement;
      let restore = null;
      if (active && active.dataset && active.dataset.field) {
        restore = {
          field: active.dataset.field,
          start: 'selectionStart' in active ? active.selectionStart : null,
          end: 'selectionEnd' in active ? active.selectionEnd : null,
        };
      }

      renderFn();

      if (restore) {
        const el = document.querySelector(`[data-field="${CSS.escape(restore.field)}"]`);
        if (el) {
          el.focus();
          if (restore.start !== null && typeof el.setSelectionRange === 'function') {
            try {
              el.setSelectionRange(restore.start, restore.end);
            } catch (e) {
              /* not a text-selectable input type; ignore */
            }
          }
        }
      }
    };
  }

  global.createLiveRenderer = createLiveRenderer;
})(window);
