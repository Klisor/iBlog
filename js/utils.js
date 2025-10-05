/* 选择器 */
function $(sel) { return document.querySelector(sel); }

/* 本地读写 */
function save(k, v) {
    localStorage.setItem(k, JSON.stringify(v));
}
function load(k) {
    return JSON.parse(localStorage.getItem(k) || 'null');
}

/* 防抖 */
function debounce(fn, delay) {
    var t; return function () { clearTimeout(t); t = setTimeout(fn, delay); };
}