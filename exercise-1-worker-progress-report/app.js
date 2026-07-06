/**
 * Renders the Worker Progress Report as a *live, editable* form.
 *
 * `state` is a mutable, plain-JS clone of whichever sample dataset is
 * selected (see data.js). Every checkbox, text field, and textarea below
 * reads from `state` and writes back to it on interaction, then calls
 * `rerender()` -- which rebuilds the whole block list and re-paginates
 * (../shared/paginate.js), so typing a long answer or ticking a box can
 * genuinely push content onto a new page, live, in front of the grader.
 *
 * `rerender` is wrapped by ../shared/live-render.js so the field the user
 * was typing in keeps focus + caret position across that full remount.
 */

let state = null;
let rerender = null;

function get(path) {
  return path.split('.').reduce((o, k) => (o == null ? o : o[k]), state);
}

function set(path, value) {
  const parts = path.split('.');
  let obj = state;
  for (let i = 0; i < parts.length - 1; i++) obj = obj[parts[i]];
  obj[parts[parts.length - 1]] = value;
}

/** A "Select one" style checkbox. Clicking it selects `value` at `path`;
 * clicking the already-selected one clears the group back to nothing.
 * If `fieldPath` is given, an inline text input appears next to the label,
 * enabled only while this choice is the active selection. */
function choice(label, path, value, fieldPath) {
  const checked = get(path) === value;
  const children = [
    h('input', {
      type: 'checkbox',
      checked,
      onchange: (e) => {
        set(path, e.target.checked ? value : null);
        rerender();
      },
    }),
    h('span', {}, label),
  ];
  if (fieldPath !== undefined) {
    children.push(
      h('input', {
        type: 'text',
        class: 'field-value inline-input',
        value: get(fieldPath) || '',
        disabled: !checked,
        'data-field': fieldPath,
        oninput: (e) => {
          set(fieldPath, e.target.value);
          rerender();
        },
      })
    );
  }
  return h('label', { class: 'choice' + (checked ? ' filled' : '') }, children);
}

function textField(path) {
  return h('input', {
    type: 'text',
    class: 'field-value',
    value: get(path) || '',
    'data-field': path,
    oninput: (e) => {
      set(path, e.target.value);
      rerender();
    },
  });
}

function plainRow(caption, path, suffixCaption, suffixPath) {
  return h(
    'div',
    { class: 'plain-row' },
    h('span', {}, caption + ':'),
    textField(path),
    suffixCaption
      ? h('span', { style: 'display:flex;gap:8px;align-items:baseline;' }, suffixCaption + ':', textField(suffixPath))
      : null
  );
}

function textBox(label, path) {
  const value = get(path) || '';
  const lineBreaks = (value.match(/\n/g) || []).length;
  const rows = Math.max(2, Math.min(12, Math.ceil(value.length / 70) + lineBreaks + 1));
  return h(
    'div',
    { class: 'box' },
    h('div', { class: 'box-label' }, label),
    h('textarea', {
      class: 'answer-text',
      rows,
      'data-field': path,
      value,
      oninput: (e) => {
        set(path, e.target.value);
        rerender();
      },
    })
  );
}

function toggle(path) {
  return h('input', {
    type: 'checkbox',
    checked: !!get(path),
    onchange: (e) => {
      set(path, e.target.checked);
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
      ' provided the following updates in relation to their claim:'
    )
  );

  // ---- Return to Work ----
  push(h('h2', { class: 'section-heading' }, 'Return to Work'), true);

  push(
    h(
      'div',
      { class: 'box' },
      h('div', { class: 'box-label' }, 'Select one:'),
      h(
        'div',
        { class: 'choice-row' },
        choice('I have not missed time from work', 'returnToWork.option', 'not_missed'),
        choice('I have not returned to work', 'returnToWork.option', 'not_returned'),
        choice('I returned to work on:', 'returnToWork.option', 'returned', 'returnToWork.returnedDate')
      )
    )
  );

  push(
    h(
      'div',
      { class: 'box' },
      h('div', { class: 'box-label' }, 'I am working:'),
      h(
        'div',
        { class: 'choice-row' },
        choice('Full duties, regular hours', 'working.option', 'full_regular'),
        choice('Full duties, reduced hours', 'working.option', 'full_reduced'),
        choice('Modified duties, regular hours', 'working.option', 'modified_regular'),
        choice('Modified duties, reduced hours', 'working.option', 'modified_reduced')
      ),
      h('div', { class: 'choice-row', style: 'margin-top:8px;' }, choice('Other:', 'working.option', 'other', 'working.otherText'))
    )
  );

  push(textBox('My return to work is going:', 'goingComment'));
  push(plainRow('I expect to return to work on', 'expectedReturnDate'));
  push(textBox('I have the following concerns about returning to work:', 'concerns'));
  push(plainRow('I was most recently in contact with (Name of employer contact)', 'recentContact.name', 'Date', 'recentContact.date'));

  // ---- Recovery ----
  push(h('h2', { class: 'section-heading' }, 'Recovery'), true);

  push(
    h(
      'div',
      { class: 'box' },
      h('div', { class: 'box-label' }, 'Select one:'),
      h(
        'div',
        { class: 'choice-row' },
        choice('I have not fully recovered from my workplace injury.', 'recovery.option', 'not_recovered'),
        choice('I have fully recovered from my workplace injury.', 'recovery.option', 'recovered')
      )
    )
  );
  push(textBox('I have provided the following comments about my recovery:', 'recovery.comment'));

  push(
    h(
      'div',
      { class: 'box' },
      h(
        'div',
        { class: 'box-label' },
        'I rate my current pain/discomfort on a scale of 1-10, where 1 is no pain and 10 is severe pain out of 10.'
      ),
      h(
        'div',
        { class: 'pain-scale' },
        Array.from({ length: 10 }, (_, i) => i + 1).map((n) => choice(String(n), 'painScale', n))
      )
    )
  );

  push(
    h(
      'div',
      { class: 'box' },
      h('div', { class: 'box-label' }, 'Select one:'),
      h(
        'div',
        { class: 'choice-row' },
        choice('I am not continuing to receive medical treatment for my workplace injury.', 'treatment.option', 'not_continuing'),
        choice(
          'I am continuing to receive medical treatment for my workplace injury from:',
          'treatment.option',
          'continuing',
          'treatment.providerType'
        )
      )
    )
  );

  push(plainRow('My last medical treatment was', 'lastTreatment.date', 'from', 'lastTreatment.providerName'));
  push(plainRow('My next medical treatment is', 'nextTreatment.date', 'from', 'nextTreatment.providerName'));
  push(plainRow('I am attending a Chiropractor or Physiotherapist', 'chiroFrequency'));

  push(
    h(
      'div',
      { class: 'box' },
      h('div', { class: 'box-label' }, 'Select one:'),
      h(
        'div',
        { class: 'choice-row' },
        choice('I am not taking medication for my workplace injury.', 'medication.option', 'not_taking'),
        choice('I am taking medication for my workplace injury:', 'medication.option', 'taking', 'medication.name')
      )
    )
  );

  push(
    h(
      'div',
      { class: 'box' },
      h('div', { class: 'box-label' }, 'Select one:'),
      h(
        'div',
        { class: 'choice-row' },
        choice('I am not doing home exercises for my workplace injury.', 'homeExercises.option', 'not_doing'),
        choice('I am doing home exercises for my workplace injury.', 'homeExercises.option', 'doing')
      )
    )
  );
  push(textBox('List the exercises you are doing:', 'homeExercises.list'));

  // ---- Other Information ----
  push(h('h2', { class: 'section-heading' }, 'Other Information'), true);
  push(textBox('I would like to provide the following additional information about my claim/injury:', 'otherInfo'));

  // ---- Certification ----
  push(
    h(
      'label',
      { class: 'certify-box' },
      toggle('certify'),
      h(
        'span',
        {},
        'I certify that the information given on this form is true, correct and complete to the best of my ' +
          'knowledge. I agree to notify the Workers Compensation Board of Manitoba (WCB) immediately once I ' +
          'return to any form of work and/or employment. I understand that it is an offence to knowingly make ' +
          'a false statement to the WCB. I also understand that it is an offence to withhold information from ' +
          'WCB which affects my entitlement to compensation (e.g., full or partial recovery from injury, ability to ' +
          'return to work, sources of additional income, etc.). I understand that refusing to co-operate with, or ' +
          'follow my treatment, may result in the WCB reducing or suspending my benefits.'
      )
    )
  );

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
      title: 'Worker Progress Report',
      claimNo: state.claimNo,
      formCode: state.formCode,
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
  state = JSON.parse(JSON.stringify(WORKER_PROGRESS_DATASETS[key]));
  rerender();
}

function init() {
  rerender = createLiveRenderer(doRender);

  const select = document.getElementById('datasetSelect');
  Object.keys(WORKER_PROGRESS_DATASETS).forEach((key) => {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = WORKER_PROGRESS_DATASETS[key].label;
    select.appendChild(opt);
  });

  select.addEventListener('change', () => loadDataset(select.value));
  document.getElementById('printBtn').addEventListener('click', () => window.print());

  loadDataset(select.value);
}

document.addEventListener('DOMContentLoaded', init);
