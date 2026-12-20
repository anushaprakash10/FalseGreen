import assert from 'node:assert/strict';
import {minor,displayUnits} from './checkout.mjs';
assert.equal(displayUnits(125,'USD'),'1.25');
assert.equal(displayUnits(125,'JPY'),'125');
assert.equal(displayUnits(125,'KWD'),'0.125');
assert.throws(()=>minor('ZZZ'),RangeError);
