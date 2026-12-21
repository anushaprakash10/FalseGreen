import assert from 'node:assert/strict';
import {shipping, discount, refund} from './checkout.mjs';

assert.equal(shipping(2499), 599);
assert.equal(shipping(6100), 0);
assert.equal(discount(3000), 0);
assert.equal(discount(10509), 1050);
assert.equal(refund(5), true);
assert.equal(refund(31), false);
for (const fn of [shipping, discount, refund]) {
  for (const n of [-1, 0.5, Number.NaN]) assert.throws(() => fn(n), RangeError);
}
assert.equal(shipping(5000), 0);
assert.equal(shipping(4999), 599);
assert.equal(shipping(5001), 0);
assert.equal(refund(30), true);
