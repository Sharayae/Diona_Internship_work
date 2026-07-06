/**
 * Tiny hyperscript-style DOM helper so app.js files can build the block
 * tree declaratively without a templating engine or framework.
 *
 *   h('div', { class: 'box' }, h('strong', {}, 'Hello'), ' world')
 */
(function (global) {
  function h(tag, attrs, ...children) {
    const node = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach((key) => {
      const value = attrs[key];
      if (value === undefined || value === null || value === false) return;
      if (key === 'class') node.className = value;
      else if (key === 'html') node.innerHTML = value;
      else if (key === 'value') node.value = value;
      else if (key.startsWith('on') && typeof value === 'function') {
        node.addEventListener(key.slice(2).toLowerCase(), value);
      } else if (typeof value === 'boolean') {
        if (value) node.setAttribute(key, '');
      } else {
        node.setAttribute(key, value);
      }
    });
    children.flat(Infinity).forEach((child) => {
      if (child === undefined || child === null || child === false) return;
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    });
    return node;
  }

  function fmtBool(value, yesText, noText) {
    return value ? yesText : noText;
  }

  global.h = h;
  global.fmtBool = fmtBool;
})(window);
