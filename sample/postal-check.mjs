import assert from 'node:assert/strict';
import {postal} from './checkout.mjs';
assert.equal(postal('XX','12345'),false);
assert.equal(postal('IN',123456),false);
assert.equal(postal('IN','560001'),true);
assert.equal(postal('IN','56000'),false);
assert.equal(postal("AD", "AD100"), true);
