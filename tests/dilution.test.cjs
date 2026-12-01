const { test } = require('node:test');
const assert = require('node:assert/strict');
const { calculate } = require('../dilution.js');
test('volume final : le support complète le total', () => {
  assert.deepEqual(calculate('30', '2'), {total:30,percent:2,oil:0.6,carrier:29.4});
});
test('accepte les décimales françaises et conserve le bilan des volumes', () => {
  const x = calculate('12,5','0,5');
  assert.equal(x.oil,0.0625); assert.equal(x.oil+x.carrier,x.total);
});
test('refuse les valeurs absentes, non finies, négatives ou incohérentes', () => {
  for (const [v,c] of [['',1],[0,1],[-1,1],['abc',1],[10001,1],[10,0],[10,100],[10,101],[10,'Infinity'],['1e2',1]])
    assert.throws(() => calculate(v,c), RangeError);
});
