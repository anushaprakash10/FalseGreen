## Evidence

Exit codes in order — original, mutant, original with test, mutant with test.

### delivery

shipping(subtotal) costs 599 cents below 5000 cents and 0 at or above 5000.

0 / 1

Already caught by existing tests

### promotion

discount(subtotal) returns 10 percent rounded down at or above 10000 cents and zero below.

0 / 0 / 0 / 1

    assert.equal(discount(10000), 1000);

### returns

refund(days) returns true through day 30 inclusive and false after.

0 / 0 / 0 / 1

    assert.equal(refund(30), true);

### refund-zero

refund(days) returns true through day 30 inclusive and false after.

0 / 0 / 1 / 0

Rejected by original — human review required

### rounding

discount(subtotal) returns 10 percent rounded down at or above 10000 cents and zero below.

0 / 1

Already caught by existing tests

### early-discount

discount(subtotal) returns 10 percent rounded down at or above 10000 cents and zero below.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-AED

minor(code) reads the precision group for AED.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-AD-reject

postal(country,code) validates local postal format for AD. Compare ["AD100","AD100!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("AD", "AD100!"), false);

### postal-AU-accept

postal(country,code) validates local postal format for AU. Compare ["4000","4000!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("AU", "4000"), true);

### format-EUR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EUR, retaining trailing zeros.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-JPY-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for JPY, retaining trailing zeros.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "JPY"), "1");

### format-USD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for USD, retaining trailing zeros.

0 / 0 / 1 / 1

Rejected by original — human review required
