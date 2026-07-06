/**
 * Generic measurement-based pagination engine.
 *
 * Both exercises are built from a linear list of "blocks" (a section box,
 * a heading, a table row, a plain field row, ...). We don't know in advance
 * how many pages the data needs -- a table with 1 row fits on one page,
 * a table with 10 rows may spill onto a third page. So instead of hardcoding
 * page breaks, we:
 *
 *   1. Render every block once into a hidden measuring container that has
 *      the exact width of the real page content area (so wrapping/line
 *      breaks are identical to the final layout).
 *   2. Read each block's rendered height (offsetHeight).
 *   3. Greedily bin-pack the blocks into pages, so that the running height
 *      total per page never exceeds the usable content height of a page.
 *   4. Move (not clone) the real DOM nodes into their assigned page once
 *      the split is known, so no work is done twice.
 *
 * A block may set `keepWithNext: true` (e.g. a section heading, or a table
 * header row) so the algorithm never strands it alone at the bottom of a
 * page with its content pushed to the next one.
 */
(function (global) {
  function paginateBlocks(blocks, maxContentHeight, contentWidth) {
    if (!blocks.length) return [[]];

    const measureRoot = document.createElement('div');
    measureRoot.style.position = 'absolute';
    measureRoot.style.visibility = 'hidden';
    measureRoot.style.pointerEvents = 'none';
    measureRoot.style.left = '-99999px';
    measureRoot.style.top = '0';
    measureRoot.style.width = contentWidth + 'px';
    document.body.appendChild(measureRoot);
    blocks.forEach((b) => measureRoot.appendChild(b.el));

    const heights = blocks.map((b) => b.el.offsetHeight);

    blocks.forEach((b) => measureRoot.removeChild(b.el));
    document.body.removeChild(measureRoot);

    const pages = [];
    let current = [];
    let currentHeight = 0;

    for (let i = 0; i < blocks.length; i++) {
      const block = blocks[i];
      const h = heights[i];
      let requiredHeight = h;

      // Don't let a heading/table-header be the last thing on a page
      // with nothing following it.
      if (block.keepWithNext && i + 1 < blocks.length) {
        requiredHeight += heights[i + 1];
      }

      if (current.length > 0 && currentHeight + requiredHeight > maxContentHeight) {
        pages.push(current);
        current = [];
        currentHeight = 0;
      }

      current.push(block);
      currentHeight += h;
    }

    if (current.length) pages.push(current);
    return pages;
  }

  global.paginateBlocks = paginateBlocks;
})(window);
