/**
 * Renders the Medical & Travel Expense Request as a *live, editable* form.
 *
 * `state.sections` is built by merging the fixed EXPENSE_CATEGORIES schema
 * (columns/notes, from data.js) with whichever sample dataset's `rows` are
 * selected. A category with zero rows is collapsed down to a pill in the
 * "Add expense category" bar; clicking it (or "+ Add row" on a visible
 * table) pushes a blank row into `state` and re-renders.
 *
 * Every row renders as its own <table> fragment (sharing one <colgroup>
 * with the category's header fragment) so the pagination engine
 * (../shared/paginate.js) can split a long table row-by-row across pages
 * while keeping columns pixel-aligned.
 */

let state = null;
let rerender = null;

function colgroup(columns) {
  const cols = columns.map((c) => h('col', { style: `width:${c.width}%` }));
  cols.push(h('col', { style: 'width:6%' })); // row-action column
  return h('colgroup', {}, cols);
}

function headerBlock(section) {
  return h(
    'div',
    {},
    h('h2', { class: 'section-heading' }, section.title),
    section.note ? h('p', { class: 'expense-note' }, section.note) : null,
    h(
      'table',
      { class: 'data-table' },
      colgroup(section.columns),
      h('thead', {}, h('tr', {}, section.columns.map((c) => h('th', {}, c.label)), h('th', { class: 'row-action-header' })))
    )
  );
}

function rowBlock(section, rowIndex) {
  const row = section.rows[rowIndex];
  return h(
    'table',
    { class: 'data-table', style: 'margin-top:-1px;' },
    colgroup(section.columns),
    h(
      'tbody',
      {},
      h(
        'tr',
        {},
        row.map((cell, colIndex) =>
          h(
            'td',
            {},
            h('input', {
              type: 'text',
              value: cell,
              'data-field': `${section.key}.${rowIndex}.${colIndex}`,
              oninput: (e) => {
                section.rows[rowIndex][colIndex] = e.target.value;
                rerender();
              },
            })
          )
        ),
        h(
          'td',
          { class: 'row-action-cell' },
          h(
            'button',
            {
              class: 'remove-row-btn no-print',
              type: 'button',
              title: 'Remove this row',
              onclick: () => {
                section.rows.splice(rowIndex, 1);
                rerender();
              },
            },
            'Remove'
          )
        )
      )
    )
  );
}

function addRowButton(section) {
  return h(
    'button',
    {
      class: 'add-row-btn no-print',
      type: 'button',
      onclick: () => {
        section.rows.push(section.columns.map(() => ''));
        rerender();
      },
    },
    `+ Add ${section.title} row`
  );
}

function computeTotal(sections) {
  let total = 0;
  sections.forEach((section) => {
    if (section.amountIndex < 0) return;
    section.rows.forEach((row) => {
      const n = parseFloat(String(row[section.amountIndex] || '').replace(/[^0-9.]/g, ''));
      if (!isNaN(n)) total += n;
    });
  });
  return total;
}

function toggle(path) {
  return h('input', {
    type: 'checkbox',
    checked: !!state[path],
    onchange: (e) => {
      state[path] = e.target.checked;
      rerender();
    },
  });
}

function buildBlocks() {
  const blocks = [];
  const push = (el, keepWithNext) => blocks.push({ el, keepWithNext: !!keepWithNext });

  push(
    h(
      'p',
      { class: 'intro-line' },
      h('span', { class: 'name' }, state.workerName),
      ' requested reimbursement for the following medical and/or travel expenses:'
    )
  );

  const activeSections = state.sections.filter((s) => s.rows.length > 0);
  const hiddenSections = state.sections.filter((s) => s.rows.length === 0);

  if (hiddenSections.length) {
    push(
      h(
        'div',
        { class: 'add-category-bar no-print' },
        h('span', { class: 'label' }, 'Add expense category:'),
        hiddenSections.map((s) =>
          h(
            'button',
            {
              class: 'add-category-btn',
              type: 'button',
              onclick: () => {
                s.rows.push(s.columns.map(() => ''));
                rerender();
              },
            },
            `+ ${s.title}`
          )
        )
      )
    );
  }

  if (!activeSections.length) {
    push(h('p', { class: 'empty-note' }, 'No expenses have been added yet - use the buttons above to add a category.'));
  }

  activeSections.forEach((section) => {
    push(headerBlock(section), true);
    section.rows.forEach((_, rowIndex) => push(rowBlock(section, rowIndex)));
    push(addRowButton(section));
  });

  if (activeSections.some((s) => s.amountIndex >= 0)) {
    const total = computeTotal(activeSections);
    push(h('div', { class: 'summary-box' }, h('span', {}, 'Total Amount Requested'), h('span', {}, `$${total.toFixed(2)}`)));
  }

  push(
    h(
      'label',
      { class: 'certify-box' },
      toggle('privacyNotice'),
      h('span', {}, 'I understand that the ', h('a', { href: '#' }, 'Privacy Notice'), ' applies to the personal information collected in this document.')
    )
  );

  return blocks;
}

function doRender() {
  const mount = document.getElementById('pages');
  const total = renderDocument({
    mount,
    headerConfig: {
      logoSrc: '../shared/logo.svg',
      title: 'Medical & Travel Expense Request',
      claimNo: state.claimNo,
      formCode: null,
    },
    footerConfig: {
      workerAppId: state.workerAppId,
      submittedDate: state.submittedDate,
      submittedTime: state.submittedTime,
    },
    blocks: buildBlocks(),
  });
  document.getElementById('pageCount').textContent = `${total} page${total === 1 ? '' : 's'} generated`;
}

function loadDataset(key) {
  const ds = EXPENSE_DATASETS[key];
  state = {
    claimNo: ds.claimNo,
    workerName: ds.workerName,
    workerAppId: ds.workerAppId,
    submittedDate: ds.submittedDate,
    submittedTime: ds.submittedTime,
    privacyNotice: ds.privacyNotice,
    sections: EXPENSE_CATEGORIES.map((cat) => ({
      ...JSON.parse(JSON.stringify(cat)),
      rows: JSON.parse(JSON.stringify(ds.rows[cat.key] || [])),
    })),
  };
  rerender();
}

function init() {
  rerender = createLiveRenderer(doRender);

  const select = document.getElementById('datasetSelect');
  Object.keys(EXPENSE_DATASETS).forEach((key) => {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = EXPENSE_DATASETS[key].label;
    select.appendChild(opt);
  });

  select.addEventListener('change', () => loadDataset(select.value));
  document.getElementById('printBtn').addEventListener('click', () => window.print());

  loadDataset(select.value);
}

document.addEventListener('DOMContentLoaded', init);
