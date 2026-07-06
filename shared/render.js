/**
 * Shared page-shell builder + top-level render loop.
 * Both exercises call renderDocument() with the same header/footer shape
 * (matching the WCB form layout: logo + address on the left, title and
 * claim-number badges on the right, and a two-line footer with worker app
 * id / submission timestamp / "Page X of Y").
 */
(function (global) {
  const CONTENT_WIDTH = 816 - 48 * 2; // --page-width minus left/right padding
  const MAX_CONTENT_HEIGHT = 700; // usable vertical budget per page (tuned to header+footer chrome, with safety margin)

  function buildHeader(headerConfig) {
    return h(
      'header',
      { class: 'doc-header' },
      h(
        'div',
        { class: 'brand' },
        h('img', { src: headerConfig.logoSrc, alt: 'Workers Compensation Board of Manitoba' }),
        h(
          'div',
          { class: 'address' },
          h('div', {}, '333 Broadway'),
          h('div', {}, 'Winnipeg, MB R3C 4W3'),
          h('div', {}, 'Phone: (204) 954-4321'),
          h('div', {}, 'Toll Free: 1-855-954-4321'),
          h('div', {}, 'wcb.mb.ca')
        )
      ),
      h(
        'div',
        { class: 'title-block' },
        h('h1', {}, headerConfig.title),
        h(
          'div',
          { class: 'badges' },
          h('div', { class: 'badge' }, `Claim No. ${headerConfig.claimNo}`),
          headerConfig.formCode ? h('div', { class: 'badge' }, headerConfig.formCode) : null
        )
      )
    );
  }

  function buildFooter(footerConfig, pageIndex, totalPages) {
    return h(
      'footer',
      { class: 'doc-footer' },
      h('div', { class: 'footer-left' }, `Worker App ID: ${footerConfig.workerAppId}`),
      h(
        'div',
        { class: 'footer-right' },
        h('div', {}, `Submitted: ${footerConfig.submittedDate} ${footerConfig.submittedTime}`),
        h('div', { class: 'page-num' }, `Page ${pageIndex} of ${totalPages}`)
      )
    );
  }

  function renderDocument({ mount, headerConfig, footerConfig, blocks }) {
    const pages = paginateBlocks(blocks, MAX_CONTENT_HEIGHT, CONTENT_WIDTH);
    const total = pages.length;

    mount.innerHTML = '';
    pages.forEach((pageBlocks, idx) => {
      const contentEl = h('div', { class: 'doc-content' }, pageBlocks.map((b) => b.el));
      const pageEl = h(
        'article',
        { class: 'doc-page' },
        buildHeader(headerConfig),
        contentEl,
        buildFooter(footerConfig, idx + 1, total)
      );
      mount.appendChild(pageEl);
    });

    return total;
  }

  global.renderDocument = renderDocument;
})(window);
