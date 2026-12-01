(function (root) {
  'use strict';
  function number(value) {
    const text = String(value).trim();
    if (!/^\d+(?:[.,]\d+)?$/.test(text)) return NaN;
    return Number(text.replace(',', '.'));
  }
  function calculate(volume, concentration) {
    const total = number(volume), percent = number(concentration);
    if (!Number.isFinite(total) || total <= 0 || total > 10000)
      throw new RangeError('Indiquez un volume final supérieur à 0 et inférieur ou égal à 10 000 mL.');
    if (!Number.isFinite(percent) || percent <= 0 || percent >= 100)
      throw new RangeError('Indiquez une concentration supérieure à 0 et strictement inférieure à 100 %.');
    const oil = total * percent / 100;
    return { total, percent, oil, carrier: total - oil };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { calculate };
  else root.CapaDilution = { calculate };
})(typeof window !== 'undefined' ? window : globalThis);
