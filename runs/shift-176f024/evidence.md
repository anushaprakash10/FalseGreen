## Evidence

Exit codes in order — original, mutant, original with test, mutant with test. Reviewer text is model output, shown as plain text.

### format-AZN-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AZN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "AZN"), "100000");

### format-AZN-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AZN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "AZN"), "-1");

### format-AZN-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AZN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "AZN"), "100");

### format-AZN-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AZN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "AZN"), "-101");

### format-AZN-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AZN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "AZN"), "5000");

### format-AZN-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AZN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "AZN"), "10");

### format-AZN-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AZN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "AZN"), "10001");

### format-BAM-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BAM, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "BAM"), "100000");

### format-BAM-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BAM, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "BAM"), "-100.00");

### format-BAM-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BAM, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "BAM"), "100");

### format-BAM-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BAM, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "BAM"), "-101");

### format-BAM-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BAM, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "BAM"), "5000");

### format-BAM-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BAM, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "BAM"), "10");

### format-BAM-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BAM, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "BAM"), "10001");

### format-BBD-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BBD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "BBD"), "100000");

### format-BBD-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BBD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "BBD"), "-1");

### format-BBD-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BBD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "BBD"), "100");

### format-BBD-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BBD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "BBD"), "-101");

### format-BBD-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BBD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "BBD"), "5000");

### format-BBD-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BBD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "BBD"), "10");

### format-BBD-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BBD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "BBD"), "10001");

### format-BDT-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BDT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "BDT"), "100000");

### format-BDT-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BDT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "BDT"), "-100.00");

### format-BDT-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BDT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "BDT"), "100");

### format-BDT-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BDT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "BDT"), "-101");

### format-BDT-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BDT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "BDT"), "5000");

### format-BDT-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BDT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "BDT"), "10");

### format-BDT-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BDT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "BDT"), "10001");

### format-BGN-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "BGN"), "100000");

### format-BGN-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "BGN"), "-1");

### format-BGN-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "BGN"), "100");

### format-BGN-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "BGN"), "-101");

### format-BGN-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "BGN"), "5000");

### format-BGN-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "BGN"), "10");

### format-BGN-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "BGN"), "10001");

### format-BHD-grouping

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for BHD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(1000000, "BHD"), "1000000");

### format-BHD-refund

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for BHD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "BHD"), "-1");

### format-BHD-carry

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for BHD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "BHD"), "100");

### format-BHD-divisor

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for BHD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "BHD"), "-101");

### format-BHD-scale

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for BHD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "BHD"), "5000");

### format-BHD-zeros

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for BHD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "BHD"), "10");

### format-BHD-truncate

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for BHD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "BHD"), "10001");

### format-BIF-grouping

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for BIF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1000, "BIF"), "1000");
    Reviewer: The assertion is consistent with the contract because the function formats 1000 BIF as "1000" without decimal points or grouping separators.

### format-BIF-refund

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for BIF, retaining trailing zeros without grouping separators.

No exit codes recorded

Worker error

### format-BIF-carry

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for BIF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(99, "BIF"), "99");
    Reviewer: The assertion is consistent with the contract. The function displayUnits(99, "BIF") returns "99", which is a signed integer in minor units with no decimal point or fractional part, as required by the contract.

### format-BIF-divisor

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for BIF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-101, "BIF"), "-101");
    Reviewer: The assertion is consistent with the contract. The function displayUnits(-101, "BIF") returns "-101", which is a signed integer in minor units with no decimal point or fractional part, as required by the contract.

### format-BIF-scale

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for BIF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(5000, "BIF"), "5000");
    Reviewer: The assertion is consistent with the contract because the function formats 5000 BIF as "5000" with no decimal point or fractional part, matching the expected output.

### format-BMD-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "BMD"), "100000");

### format-BMD-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "BMD"), "-1.00");

### format-BMD-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "BMD"), "100");

### format-BMD-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "BMD"), "-101");

### format-BMD-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "BMD"), "5000");

### format-BMD-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "BMD"), "10");

### format-BMD-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "BMD"), "10001");

### format-BND-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "BND"), "100000");

### format-BND-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "BND"), "-1");

### format-BND-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "BND"), "100");

### format-BND-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "BND"), "-101");

### format-BND-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "BND"), "5000");

### format-BND-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "BND"), "10");

### format-BND-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "BND"), "10001");

### format-BOB-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BOB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "BOB"), "100000");

### format-BOB-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BOB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "BOB"), "-1");

### format-BOB-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BOB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "BOB"), "100");

### format-BOB-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BOB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "BOB"), "-101");

### format-BOB-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BOB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "BOB"), "5000");

### format-BOB-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BOB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "BOB"), "10");

### format-BOB-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BOB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "BOB"), "10001");

### format-BRL-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BRL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "BRL"), "100000");

### format-BRL-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BRL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "BRL"), "-1");

### format-BRL-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BRL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "BRL"), "100");

### format-BRL-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BRL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "BRL"), "-101");

### format-BRL-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BRL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "BRL"), "5000");

### format-BRL-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BRL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "BRL"), "10");

### format-BRL-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BRL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "BRL"), "10001");

### format-BSD-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "BSD"), "100000");

### format-BSD-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "BSD"), "-1");

### format-BSD-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "BSD"), "100");

### format-BSD-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "BSD"), "-101");

### format-BSD-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "BSD"), "5000");

### format-BSD-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "BSD"), "10");

### format-BSD-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "BSD"), "10001");

### format-BTN-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BTN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "BTN"), "100000");

### format-BTN-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BTN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "BTN"), "-1");

### format-BTN-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BTN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "BTN"), "100");

### format-BTN-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BTN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "BTN"), "-101");

### format-BTN-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BTN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "BTN"), "5000");

### format-BTN-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BTN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "BTN"), "10");

### format-BTN-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BTN, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(10001, "BTN"), "100.01");
    Reviewer: The assertion is consistent with the contract.

### format-BWP-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BWP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "BWP"), "100000");

### format-BWP-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BWP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "BWP"), "-1");

### format-BWP-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BWP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "BWP"), "100");

### format-BWP-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BWP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "BWP"), "-101");

### format-BWP-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BWP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "BWP"), "5000");

### format-BWP-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BWP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "BWP"), "10");

### format-BWP-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BWP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "BWP"), "10001");

### format-BYN-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BYN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "BYN"), "100000");

### format-BYN-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BYN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "BYN"), "-1");

### format-BYN-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BYN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "BYN"), "100");

### format-BYN-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BYN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "BYN"), "-101");

### format-BYN-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BYN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "BYN"), "5000");

### format-BYN-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BYN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "BYN"), "10");

### format-BYN-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BYN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "BYN"), "10001");

### format-BZD-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "BZD"), "100000");

### format-BZD-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "BZD"), "-100.00");

### format-BZD-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "BZD"), "100");

### format-BZD-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "BZD"), "-101");

### format-BZD-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "BZD"), "5000");

### format-BZD-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "BZD"), "10");

### format-BZD-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "BZD"), "10001");

### format-CAD-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "CAD"), "100000");

### format-CAD-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "CAD"), "-1");

### format-CAD-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "CAD"), "100");

### format-CAD-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CAD, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-101, "CAD"), "-1.01");
    Reviewer: The assertion claims displayUnits(-101, "CAD") should return "-1.01", which matches the contract's requirement to format signed integer minor units as text with 2 decimal places for CAD, retaining trailing zeros.

### format-CAD-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "CAD"), "5000");

### format-CAD-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "CAD"), "10");

### format-CAD-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "CAD"), "10001");

### format-CDF-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CDF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "CDF"), "100000");

### format-CDF-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CDF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "CDF"), "-1");

### format-CDF-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CDF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "CDF"), "100");

### format-CDF-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CDF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "CDF"), "-101");

### format-CDF-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CDF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "CDF"), "5000");

### format-CDF-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CDF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "CDF"), "10");

### format-CDF-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CDF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "CDF"), "10001");

### format-CHF-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CHF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "CHF"), "100000");

### format-CHF-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CHF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "CHF"), "-1");

### format-CHF-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CHF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "CHF"), "100");

### format-CHF-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CHF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-101, "CHF"), "-1.01");
    Reviewer: The assertion claims displayUnits(-101, "CHF") returns "-1.01", which matches the contract's requirement of formatting signed integer minor units as text with 2 decimal places for CHF, retaining trailing zeros.

### format-CHF-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CHF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "CHF"), "5000");

### format-CHF-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CHF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "CHF"), "10");

### format-CHF-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CHF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "CHF"), "10001");

### format-CLP-grouping

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for CLP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1000, "CLP"), "1000");
    Reviewer: The assertion is consistent with the contract because the function formats 1000 CLP minor units as "1000" without decimal points or grouping separators.

### format-CLP-refund

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for CLP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-1, "CLP"), "-1");
    Reviewer: The assertion is consistent with the contract.

### format-CLP-carry

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for CLP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(99, "CLP"), "99");
    Reviewer: The assertion is consistent with the contract. The function formats 99 as text without decimal points or fractional parts, matching the expected output for CLP.

### format-CLP-divisor

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for CLP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-101, "CLP"), "-101");
    Reviewer: The assertion is consistent with the contract because the function formats the signed integer -101 in minor units as text without a decimal point or fractional part, which matches the expected output "-101" for CLP.

### format-CLP-scale

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for CLP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(5000, "CLP"), "5000");
    Reviewer: The assertion is consistent with the contract because the function formats 5000 CLP as "5000" with no decimal point or fractional part, matching the expected output.

### format-CNY-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CNY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "CNY"), "100000");

### format-CNY-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CNY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "CNY"), "-1");

### format-CNY-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CNY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "CNY"), "100");

### format-CNY-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CNY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "CNY"), "-101");

### format-CNY-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CNY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "CNY"), "5000");

### format-CNY-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CNY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "CNY"), "10");

### format-CNY-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CNY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "CNY"), "10001");

### format-COP-grouping

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for COP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1000, "COP"), "1000");
    Reviewer: The assertion is consistent with the contract because the function formats 1000 COP as "1000" with no decimal point or fractional part, and no grouping separators.

### format-COP-refund

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for COP, retaining trailing zeros without grouping separators.

0 / 1

Already caught by existing tests

### format-COP-carry

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for COP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(99, "COP"), "99");
    Reviewer: The assertion is consistent with the contract. The function displayUnits(99, "COP") returns "99", which is a signed integer in minor units with no decimal point or fractional part, as required by the contract.

### format-COP-divisor

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for COP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-101, "COP"), "-101");
    Reviewer: The assertion is consistent with the contract.

### format-COP-scale

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for COP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(5000, "COP"), "5000");
    Reviewer: The assertion is consistent with the contract because the function formats 5000 COP as "5000" with no decimal point or fractional part, matching the expected output.

### format-CRC-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CRC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "CRC"), "100000");

### format-CRC-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CRC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "CRC"), "-1");

### format-CRC-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CRC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "CRC"), "100");

### format-CRC-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CRC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "CRC"), "-101");

### format-CRC-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CRC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "CRC"), "5000");

### format-CRC-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CRC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "CRC"), "10");

### format-CRC-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CRC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "CRC"), "10001");

### format-CUC-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "CUC"), "100000");

### format-CUC-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "CUC"), "-1");

### format-CUC-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(98, "CUC"), "98");

### format-CUC-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "CUC"), "-101");

### format-CUC-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "CUC"), "5000");

### format-CUC-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "CUC"), "10");

### format-CUC-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "CUC"), "10001");

### format-CUP-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "CUP"), "100000");

### format-CUP-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "CUP"), "-1");

### format-CUP-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "CUP"), "100");

### format-CUP-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "CUP"), "-101");

### format-CUP-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUP, retaining trailing zeros without grouping separators.

No exit codes recorded

Worker error

### format-CUP-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "CUP"), "10");

### format-CUP-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "CUP"), "10001");

### format-CVE-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CVE, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "CVE"), "100000");

### format-CVE-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CVE, retaining trailing zeros without grouping separators.

No exit codes recorded

Worker error

### format-CVE-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CVE, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "CVE"), "100");

### format-CVE-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CVE, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "CVE"), "-101");

### format-CVE-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CVE, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "CVE"), "5000");

### format-CVE-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CVE, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "CVE"), "10");

### format-CVE-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CVE, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "CVE"), "10001");

### format-CZK-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CZK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "CZK"), "100000");

### format-CZK-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CZK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "CZK"), "-1");

### format-CZK-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CZK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "CZK"), "100");

### format-CZK-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CZK, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-101, "CZK"), "-1.01");
    Reviewer: The assertion claims displayUnits(-101, "CZK") should return "-1.01", but the contract specifies formatting signed integer minor units as text with 2 decimal places for CZK, retaining trailing zeros without grouping separators. The input -101 in minor units is equivalent to -1.01 in major units, so"

### format-CZK-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CZK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "CZK"), "5000");

### format-CZK-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CZK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "CZK"), "10");

### format-CZK-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CZK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "CZK"), "10001");

### format-DJF-grouping

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for DJF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1000, "DJF"), "1000");
    Reviewer: The assertion is consistent with the contract because the function formats 1000 DJF as "1000" without decimal points, fractional parts, or grouping separators.

### format-DJF-refund

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for DJF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-1, "DJF"), "-1");
    Reviewer: The assertion is consistent with the contract. The function should format -1 as "-1" for DJF.

### format-DJF-carry

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for DJF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(99, "DJF"), "99");
    Reviewer: The assertion is consistent with the contract. The function formats 99 DJF as '99' with no decimal point or fractional part.

### format-DJF-divisor

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for DJF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-101, "DJF"), "-101");
    Reviewer: The assertion is consistent with the contract because the function formats the signed integer -101 in DJF as text with no decimal point or fractional part, matching the expected output.

### format-DJF-scale

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for DJF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(5000, "DJF"), "5000");
    Reviewer: The assertion is consistent with the contract because the function formats 5000 DJF as "5000" with no decimal point or fractional part, matching the expected output.

### format-DKK-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DKK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "DKK"), "100000");

### format-DKK-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DKK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "DKK"), "-1");

### format-DKK-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DKK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "DKK"), "100");

### format-DKK-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DKK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "DKK"), "-101");

### format-DKK-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DKK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "DKK"), "5000");

### format-DKK-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DKK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "DKK"), "10");

### format-DKK-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DKK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "DKK"), "10001");

### format-DOP-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "DOP"), "100000");

### format-DOP-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "DOP"), "-1");

### format-DOP-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "DOP"), "100");

### format-DOP-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "DOP"), "-101");

### format-DOP-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "DOP"), "5000");

### format-DOP-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "DOP"), "10");

### format-DOP-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "DOP"), "10001");

### format-DZD-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "DZD"), "100000");

### format-DZD-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "DZD"), "-100.00");

### format-DZD-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "DZD"), "100");

### format-DZD-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "DZD"), "-101");

### format-DZD-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "DZD"), "5000");

### format-DZD-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "DZD"), "10");

### format-DZD-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "DZD"), "10001");

### format-EGP-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EGP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "EGP"), "100000");

### format-EGP-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EGP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "EGP"), "-1");

### format-EGP-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EGP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "EGP"), "100");

### format-EGP-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EGP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "EGP"), "-101");

### format-EGP-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EGP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "EGP"), "5000");

### format-EGP-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EGP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "EGP"), "10");

### format-EGP-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EGP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "EGP"), "10001");

### format-ERN-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ERN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "ERN"), "100000");

### format-ERN-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ERN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "ERN"), "-1");

### format-ERN-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ERN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "ERN"), "100");

### format-ERN-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ERN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "ERN"), "-101");

### format-ERN-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ERN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "ERN"), "5000");

### format-ERN-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ERN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "ERN"), "10");

### format-ERN-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ERN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "ERN"), "10001");

### format-ETB-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ETB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "ETB"), "100000");

### format-ETB-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ETB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "ETB"), "-1");

### format-ETB-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ETB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "ETB"), "100");

### format-ETB-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ETB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "ETB"), "-101");

### format-ETB-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ETB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "ETB"), "5000");

### format-ETB-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ETB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "ETB"), "10");

### format-ETB-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ETB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "ETB"), "10001");

### format-EUR-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EUR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "EUR"), "100000");

### format-EUR-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EUR, retaining trailing zeros without grouping separators.

No exit codes recorded

Worker error

### format-EUR-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EUR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "EUR"), "100");

### format-EUR-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EUR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "EUR"), "-101");

### format-EUR-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EUR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "EUR"), "5000");

### format-EUR-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EUR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "EUR"), "10");

### format-EUR-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EUR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "EUR"), "10001");

### format-FJD-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FJD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "FJD"), "100000");

### format-FJD-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FJD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "FJD"), "-1");

### format-FJD-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FJD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "FJD"), "100");

### format-FJD-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FJD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "FJD"), "-101");

### format-FJD-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FJD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "FJD"), "5000");

### format-FJD-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FJD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "FJD"), "10");

### format-FJD-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FJD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "FJD"), "10001");

### format-FKP-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FKP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "FKP"), "100000");

### format-FKP-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FKP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "FKP"), "-1");

### format-FKP-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FKP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "FKP"), "100");

### format-FKP-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FKP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "FKP"), "-101");

### format-FKP-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FKP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "FKP"), "5000");

### format-FKP-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FKP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "FKP"), "10");

### format-FKP-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FKP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "FKP"), "10001");

### format-GBP-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GBP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "GBP"), "100000");

### format-GBP-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GBP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "GBP"), "-1");

### format-GBP-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GBP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "GBP"), "100");

### format-GBP-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GBP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-101, "GBP"), "-1.01");
    Reviewer: The assertion claims displayUnits(-101, "GBP") returns "-1.01", which matches the contract's requirement to format signed integer minor units as text with 2 decimal places for GBP, retaining trailing zeros.

### format-GBP-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GBP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "GBP"), "5000");

### format-GBP-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GBP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "GBP"), "10");

### format-GBP-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GBP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "GBP"), "10001");

### format-GEL-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GEL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "GEL"), "100000");

### format-GEL-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GEL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "GEL"), "-1.00");

### format-GEL-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GEL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100, "GEL"), "100");

### format-GEL-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GEL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-101, "GEL"), "-101");

### format-GEL-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GEL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(5000, "GEL"), "5000");

### format-GEL-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GEL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10, "GEL"), "10");

### format-GEL-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GEL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(10001, "GEL"), "10001");

### format-GHS-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GHS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(100000, "GHS"), "100000");

### format-GHS-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GHS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

    Proposal: assert.equal(displayUnits(-1, "GHS"), "-1");
