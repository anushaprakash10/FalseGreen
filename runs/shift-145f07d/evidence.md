## Evidence

Exit codes in order — original, mutant, original with test, mutant with test.

### delivery

shipping(subtotal) costs 599 cents below 5000 cents and 0 at or above 5000.

0 / 1

Already caught by existing tests

### promotion

discount(subtotal) returns 10 percent rounded down at or above 10000 cents and zero below.

0 / 0 / 1 / 1

Rejected by original — human review required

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

### postal-AD-accept

postal(country,code) validates local postal format for AD. Compare ["AD100","AD100!"] preserving spaces.

0 / 1

Already caught by existing tests

### currency-AED

minor(code) reads the precision group for AED.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AED-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-AD-reject

postal(country,code) validates local postal format for AD. Compare ["AD100","AD100!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("AD", "AD100!"), false);

### currency-AFN

minor(code) reads the precision group for AFN.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AED-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-AU-accept

postal(country,code) validates local postal format for AU. Compare ["4000","4000!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("AU", "4000"), true);

### currency-ALL

minor(code) reads the precision group for ALL.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AED-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-AU-reject

postal(country,code) validates local postal format for AU. Compare ["4000","4000!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("AU", "4000!"), false);

### currency-AMD

minor(code) reads the precision group for AMD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AFN-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for AFN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-AZ-accept

postal(country,code) validates local postal format for AZ. Compare [" AZ0100","AZ0100"] preserving spaces.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-ANG

minor(code) reads the precision group for ANG.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AFN-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for AFN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-AZ-reject

postal(country,code) validates local postal format for AZ. Compare [" AZ0100","AZ0100"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-AOA

minor(code) reads the precision group for AOA.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AFN-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for AFN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected by original — human review required

### postal-BA-accept

postal(country,code) validates local postal format for BA. Compare ["1234","76300"] preserving spaces.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-ARS

minor(code) reads the precision group for ARS.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ALL-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ALL, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-100, "ALL"), "-100");

### postal-BA-reject

postal(country,code) validates local postal format for BA. Compare ["1234","76300"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("BA", "1234"), false);

### currency-AUD

minor(code) reads the precision group for AUD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ALL-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ALL, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### postal-BD-accept

postal(country,code) validates local postal format for BD. Compare ["0999","1000"] preserving spaces.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-AWG

minor(code) reads the precision group for AWG.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ALL-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ALL, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "ALL"), "1");

### postal-BD-reject

postal(country,code) validates local postal format for BD. Compare ["0999","1000"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-AZN

minor(code) reads the precision group for AZN.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AMD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-BG-accept

postal(country,code) validates local postal format for BG. Compare ["1000","1000!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("BG", "1000"), true);

### currency-BAM

minor(code) reads the precision group for BAM.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AMD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### postal-BG-reject

postal(country,code) validates local postal format for BG. Compare ["1000","1000!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("BG", "1000!"), false);

### currency-BBD

minor(code) reads the precision group for BBD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AMD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-BR-accept

postal(country,code) validates local postal format for BR. Compare ["39100-000","79800A12"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-BDT

minor(code) reads the precision group for BDT.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ANG-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-BR-reject

postal(country,code) validates local postal format for BR. Compare ["39100-000","79800A12"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("BR", "79800A12"), false);

### currency-BGN

minor(code) reads the precision group for BGN.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ANG-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### postal-BY-accept

postal(country,code) validates local postal format for BY. Compare ["225320","test 225320"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("BY", "225320"), true);

### currency-BHD

minor(code) reads the precision group for BHD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ANG-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-BY-reject

postal(country,code) validates local postal format for BY. Compare ["225320","test 225320"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-BIF

minor(code) reads the precision group for BIF.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AOA-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-CA-accept

postal(country,code) validates local postal format for CA. Compare ["        ","L4T 0A5"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("CA", "L4T 0A5"), true);

### currency-BMD

minor(code) reads the precision group for BMD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AOA-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-CA-reject

postal(country,code) validates local postal format for CA. Compare ["        ","L4T 0A5"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("CA", "        "), false);

### currency-BND

minor(code) reads the precision group for BND.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AOA-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-CN-accept

postal(country,code) validates local postal format for CN. Compare ["141234","150237"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-BOB

minor(code) reads the precision group for BOB.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ARS-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-CN-reject

postal(country,code) validates local postal format for CN. Compare ["141234","150237"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-BRL

minor(code) reads the precision group for BRL.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ARS-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-CO-accept

postal(country,code) validates local postal format for CO. Compare ["050034","11001"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("CO", "050034"), true);

### currency-BSD

minor(code) reads the precision group for BSD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ARS-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-CO-reject

postal(country,code) validates local postal format for CO. Compare ["050034","11001"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-BTN

minor(code) reads the precision group for BTN.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AUD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-CZ-accept

postal(country,code) validates local postal format for CZ. Compare ["20134","20134!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("CZ", "20134"), true);

### currency-BWP

minor(code) reads the precision group for BWP.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AUD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### postal-CZ-reject

postal(country,code) validates local postal format for CZ. Compare ["20134","20134!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("CZ", "20134!"), false);

### currency-BYN

minor(code) reads the precision group for BYN.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AUD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-DO-accept

postal(country,code) validates local postal format for DO. Compare ["12345","A1234"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-BZD

minor(code) reads the precision group for BZD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AWG-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-DO-reject

postal(country,code) validates local postal format for DO. Compare ["12345","A1234"] preserving spaces.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-CAD

minor(code) reads the precision group for CAD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AWG-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-ES-accept

postal(country,code) validates local postal format for ES. Compare ["01001","123"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("ES", "01001"), true);

### currency-CDF

minor(code) reads the precision group for CDF.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AWG-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-ES-reject

postal(country,code) validates local postal format for ES. Compare ["01001","123"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("ES", "123"), false);

### currency-CHF

minor(code) reads the precision group for CHF.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AZN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AZN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-FR-accept

postal(country,code) validates local postal format for FR. Compare ["44 522","75008"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("FR", "75008"), true);

### currency-CLP

minor(code) reads the precision group for CLP.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AZN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AZN, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### postal-FR-reject

postal(country,code) validates local postal format for FR. Compare ["44 522","75008"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-CNY

minor(code) reads the precision group for CNY.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AZN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AZN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-GB-accept

postal(country,code) validates local postal format for GB. Compare ["TW8 9GS","TW8 9GS!"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-COP

minor(code) reads the precision group for COP.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BAM-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BAM, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-GB-reject

postal(country,code) validates local postal format for GB. Compare ["TW8 9GS","TW8 9GS!"] preserving spaces.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-CRC

minor(code) reads the precision group for CRC.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BAM-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BAM, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### postal-GR-accept

postal(country,code) validates local postal format for GR. Compare ["022 93","022 93!"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-CUC

minor(code) reads the precision group for CUC.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BAM-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BAM, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-GR-reject

postal(country,code) validates local postal format for GR. Compare ["022 93","022 93!"] preserving spaces.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-CUP

minor(code) reads the precision group for CUP.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BBD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BBD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-HT-accept

postal(country,code) validates local postal format for HT. Compare ["HT123","HT1234"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("HT", "HT1234"), true);

### currency-CVE

minor(code) reads the precision group for CVE.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BBD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BBD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-HT-reject

postal(country,code) validates local postal format for HT. Compare ["HT123","HT1234"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-CZK

minor(code) reads the precision group for CZK.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BBD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BBD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-ID-accept

postal(country,code) validates local postal format for ID. Compare ["10210","10210!"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-DJF

minor(code) reads the precision group for DJF.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BDT-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BDT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-ID-reject

postal(country,code) validates local postal format for ID. Compare ["10210","10210!"] preserving spaces.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-DKK

minor(code) reads the precision group for DKK.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BDT-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BDT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-IE-accept

postal(country,code) validates local postal format for IE. Compare ["123","A65 TF12"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-DOP

minor(code) reads the precision group for DOP.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BDT-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BDT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-IE-reject

postal(country,code) validates local postal format for IE. Compare ["123","A65 TF12"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("IE", "123"), false);

### currency-DZD

minor(code) reads the precision group for DZD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BGN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-IL-accept

postal(country,code) validates local postal format for IL. Compare ["10200","123"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("IL", "10200"), true);

### currency-EGP

minor(code) reads the precision group for EGP.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BGN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-IL-reject

postal(country,code) validates local postal format for IL. Compare ["10200","123"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("IL", "123"), false);

### currency-ERN

minor(code) reads the precision group for ERN.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BGN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-IN-accept

postal(country,code) validates local postal format for IN. Compare ["123","364240"] preserving spaces.

0 / 1

Already caught by existing tests

### currency-ETB

minor(code) reads the precision group for ETB.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BHD-negative

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for BHD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-IN-reject

postal(country,code) validates local postal format for IN. Compare ["123","364240"] preserving spaces.

0 / 1

Already caught by existing tests

### currency-EUR

minor(code) reads the precision group for EUR.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BHD-zero

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for BHD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-IR-accept

postal(country,code) validates local postal format for IR. Compare ["43516 6456","4351666456"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-FJD

minor(code) reads the precision group for FJD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BHD-single

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for BHD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-IR-reject

postal(country,code) validates local postal format for IR. Compare ["43516 6456","4351666456"] preserving spaces.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-FKP

minor(code) reads the precision group for FKP.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BIF-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for BIF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-100, "BIF"), "-100");

### postal-JP-accept

postal(country,code) validates local postal format for JP. Compare ["135-0000","135-0000!"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-GBP

minor(code) reads the precision group for GBP.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BIF-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for BIF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-JP-reject

postal(country,code) validates local postal format for JP. Compare ["135-0000","135-0000!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("JP", "135-0000!"), false);

### currency-GEL

minor(code) reads the precision group for GEL.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BIF-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for BIF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "BIF"), "1");

### postal-KR-accept

postal(country,code) validates local postal format for KR. Compare ["1412347","17008"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-GHS

minor(code) reads the precision group for GHS.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BMD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-KR-reject

postal(country,code) validates local postal format for KR. Compare ["1412347","17008"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-GIP

minor(code) reads the precision group for GIP.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BMD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-LI-accept

postal(country,code) validates local postal format for LI. Compare ["9485","9485!"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-GMD

minor(code) reads the precision group for GMD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BMD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-LI-reject

postal(country,code) validates local postal format for LI. Compare ["9485","9485!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("LI", "9485!"), false);

### currency-GNF

minor(code) reads the precision group for GNF.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BND-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-LK-accept

postal(country,code) validates local postal format for LK. Compare ["11500","1234"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("LK", "11500"), true);

### currency-GTQ

minor(code) reads the precision group for GTQ.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BND-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-LK-reject

postal(country,code) validates local postal format for LK. Compare ["11500","1234"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("LK", "1234"), false);

### currency-GYD

minor(code) reads the precision group for GYD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BND-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-MC-accept

postal(country,code) validates local postal format for MC. Compare ["123412","98000"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-HKD

minor(code) reads the precision group for HKD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BOB-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BOB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-MC-reject

postal(country,code) validates local postal format for MC. Compare ["123412","98000"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("MC", "123412"), false);

### currency-HNL

minor(code) reads the precision group for HNL.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BOB-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BOB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-MG-accept

postal(country,code) validates local postal format for MG. Compare ["101","101!"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-HRK

minor(code) reads the precision group for HRK.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BOB-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BOB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-MG-reject

postal(country,code) validates local postal format for MG. Compare ["101","101!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("MG", "101!"), false);

### currency-HTG

minor(code) reads the precision group for HTG.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BRL-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BRL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-MT-accept

postal(country,code) validates local postal format for MT. Compare ["VLT2345","VLT2345!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("MT", "VLT2345"), true);

### currency-HUF

minor(code) reads the precision group for HUF.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BRL-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BRL, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### postal-MT-reject

postal(country,code) validates local postal format for MT. Compare ["VLT2345","VLT2345!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("MT", "VLT2345!"), false);

### currency-IDR

minor(code) reads the precision group for IDR.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BRL-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BRL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-MY-accept

postal(country,code) validates local postal format for MY. Compare ["56000","56000!"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-ILS

minor(code) reads the precision group for ILS.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BSD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-MY-reject

postal(country,code) validates local postal format for MY. Compare ["56000","56000!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("MY", "56000!"), false);

### currency-INR

minor(code) reads the precision group for INR.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BSD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-NL-accept

postal(country,code) validates local postal format for NL. Compare ["1012 SZ","1234"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("NL", "1012 SZ"), true);

### currency-IQD

minor(code) reads the precision group for IQD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BSD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-NL-reject

postal(country,code) validates local postal format for NL. Compare ["1012 SZ","1234"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("NL", "1234"), false);

### currency-IRR

minor(code) reads the precision group for IRR.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BTN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BTN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-NP-accept

postal(country,code) validates local postal format for NP. Compare ["10811","11977"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("NP", "10811"), true);

### currency-ISK

minor(code) reads the precision group for ISK.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BTN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BTN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-NP-reject

postal(country,code) validates local postal format for NP. Compare ["10811","11977"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-JMD

minor(code) reads the precision group for JMD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BTN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BTN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-NZ-accept

postal(country,code) validates local postal format for NZ. Compare ["7843","7843!"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-JOD

minor(code) reads the precision group for JOD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BWP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BWP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-NZ-reject

postal(country,code) validates local postal format for NZ. Compare ["7843","7843!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("NZ", "7843!"), false);

### currency-JPY

minor(code) reads the precision group for JPY.

0 / 1

Already caught by existing tests

### format-BWP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BWP, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### postal-PK-accept

postal(country,code) validates local postal format for PK. Compare ["25000","5400"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("PK", "25000"), true);

### currency-KES

minor(code) reads the precision group for KES.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BWP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BWP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-PK-reject

postal(country,code) validates local postal format for PK. Compare ["25000","5400"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("PK", "5400"), false);

### currency-KGS

minor(code) reads the precision group for KGS.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BYN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BYN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-PL-accept

postal(country,code) validates local postal format for PL. Compare ["47-260","47-260!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("PL", "47-260"), true);

### currency-KHR

minor(code) reads the precision group for KHR.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BYN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BYN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-PL-reject

postal(country,code) validates local postal format for PL. Compare ["47-260","47-260!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("PL", "47-260!"), false);

### currency-KMF

minor(code) reads the precision group for KMF.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BYN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BYN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-PR-accept

postal(country,code) validates local postal format for PR. Compare ["00979","00979!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("PR", "00979"), true);

### currency-KPW

minor(code) reads the precision group for KPW.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BZD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-PR-reject

postal(country,code) validates local postal format for PR. Compare ["00979","00979!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("PR", "00979!"), false);

### currency-KRW

minor(code) reads the precision group for KRW.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-BZD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-PT-accept

postal(country,code) validates local postal format for PT. Compare ["4829-489","4829-489!"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-KWD

minor(code) reads the precision group for KWD.

0 / 1

Already caught by existing tests

### format-BZD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-PT-reject

postal(country,code) validates local postal format for PT. Compare ["4829-489","4829-489!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("PT", "4829-489!"), false);

### currency-KYD

minor(code) reads the precision group for KYD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CAD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-SE-accept

postal(country,code) validates local postal format for SE. Compare ["12994","12994!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("SE", "12994"), true);

### currency-KZT

minor(code) reads the precision group for KZT.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CAD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-SE-reject

postal(country,code) validates local postal format for SE. Compare ["12994","12994!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("SE", "12994!"), false);

### currency-LAK

minor(code) reads the precision group for LAK.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CAD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-SG-accept

postal(country,code) validates local postal format for SG. Compare ["308215","308215!"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-LBP

minor(code) reads the precision group for LBP.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CDF-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CDF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-SG-reject

postal(country,code) validates local postal format for SG. Compare ["308215","308215!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("SG", "308215!"), false);

### currency-LKR

minor(code) reads the precision group for LKR.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CDF-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CDF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-TH-accept

postal(country,code) validates local postal format for TH. Compare ["10250","T1025"] preserving spaces.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-LRD

minor(code) reads the precision group for LRD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CDF-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CDF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-TH-reject

postal(country,code) validates local postal format for TH. Compare ["10250","T1025"] preserving spaces.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-LSL

minor(code) reads the precision group for LSL.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CHF-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CHF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-TW-accept

postal(country,code) validates local postal format for TW. Compare ["360","360!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("TW", "360"), true);

### currency-LYD

minor(code) reads the precision group for LYD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CHF-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CHF, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### postal-TW-reject

postal(country,code) validates local postal format for TW. Compare ["360","360!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("TW", "360!"), false);

### currency-MAD

minor(code) reads the precision group for MAD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CHF-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CHF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-UA-accept

postal(country,code) validates local postal format for UA. Compare ["65000","65000!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("UA", "65000"), true);

### currency-MDL

minor(code) reads the precision group for MDL.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CLP-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for CLP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### postal-UA-reject

postal(country,code) validates local postal format for UA. Compare ["65000","65000!"] preserving spaces.

0 / 0 / 0 / 1

    assert.equal(postal("UA", "65000!"), false);

### currency-MGA

minor(code) reads the precision group for MGA.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CLP-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for CLP, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### currency-MKD

minor(code) reads the precision group for MKD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CLP-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for CLP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "CLP"), "1");

### currency-MMK

minor(code) reads the precision group for MMK.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CNY-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CNY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-MNT

minor(code) reads the precision group for MNT.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CNY-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CNY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-MOP

minor(code) reads the precision group for MOP.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CNY-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CNY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-MRU

minor(code) reads the precision group for MRU.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-COP-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for COP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-1, "COP"), "-1");

### currency-MUR

minor(code) reads the precision group for MUR.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-COP-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for COP, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### currency-MVR

minor(code) reads the precision group for MVR.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-COP-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for COP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected by original — human review required

### currency-MWK

minor(code) reads the precision group for MWK.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CRC-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CRC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-MXN

minor(code) reads the precision group for MXN.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CRC-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CRC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-MYR

minor(code) reads the precision group for MYR.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CRC-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CRC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-MZN

minor(code) reads the precision group for MZN.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CUC-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-NAD

minor(code) reads the precision group for NAD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CUC-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUC, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### currency-NGN

minor(code) reads the precision group for NGN.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CUC-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-NIO

minor(code) reads the precision group for NIO.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CUP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-NOK

minor(code) reads the precision group for NOK.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CUP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-NPR

minor(code) reads the precision group for NPR.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CUP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-NZD

minor(code) reads the precision group for NZD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CVE-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CVE, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-OMR

minor(code) reads the precision group for OMR.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CVE-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CVE, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-PAB

minor(code) reads the precision group for PAB.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CVE-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CVE, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-PEN

minor(code) reads the precision group for PEN.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CZK-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CZK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-PGK

minor(code) reads the precision group for PGK.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CZK-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CZK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-PHP

minor(code) reads the precision group for PHP.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-CZK-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CZK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-PKR

minor(code) reads the precision group for PKR.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-DJF-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for DJF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-100, "DJF"), "-100");

### currency-PLN

minor(code) reads the precision group for PLN.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-DJF-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for DJF, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### currency-PYG

minor(code) reads the precision group for PYG.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-DJF-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for DJF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "DJF"), "1");

### currency-QAR

minor(code) reads the precision group for QAR.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-DKK-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DKK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-RON

minor(code) reads the precision group for RON.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-DKK-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DKK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-RSD

minor(code) reads the precision group for RSD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-DKK-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DKK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-RUB

minor(code) reads the precision group for RUB.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-DOP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-RWF

minor(code) reads the precision group for RWF.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-DOP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-SAR

minor(code) reads the precision group for SAR.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-DOP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-SBD

minor(code) reads the precision group for SBD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-DZD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-SCR

minor(code) reads the precision group for SCR.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-DZD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-SDG

minor(code) reads the precision group for SDG.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-DZD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-SEK

minor(code) reads the precision group for SEK.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-EGP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EGP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-SGD

minor(code) reads the precision group for SGD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-EGP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EGP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-SHP

minor(code) reads the precision group for SHP.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-EGP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EGP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-SLE

minor(code) reads the precision group for SLE.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ERN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ERN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-SLL

minor(code) reads the precision group for SLL.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ERN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ERN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-SOS

minor(code) reads the precision group for SOS.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ERN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ERN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-SRD

minor(code) reads the precision group for SRD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ETB-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ETB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-SSP

minor(code) reads the precision group for SSP.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ETB-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ETB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-STN

minor(code) reads the precision group for STN.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ETB-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ETB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-SVC

minor(code) reads the precision group for SVC.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-EUR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EUR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-SYP

minor(code) reads the precision group for SYP.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-EUR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EUR, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### currency-SZL

minor(code) reads the precision group for SZL.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-EUR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EUR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-THB

minor(code) reads the precision group for THB.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-FJD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FJD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-TJS

minor(code) reads the precision group for TJS.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-FJD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FJD, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### currency-TMT

minor(code) reads the precision group for TMT.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-FJD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FJD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-TND

minor(code) reads the precision group for TND.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-FKP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FKP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-TOP

minor(code) reads the precision group for TOP.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-FKP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FKP, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### currency-TRY

minor(code) reads the precision group for TRY.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-FKP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FKP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-TTD

minor(code) reads the precision group for TTD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GBP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GBP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-TWD

minor(code) reads the precision group for TWD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GBP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GBP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-TZS

minor(code) reads the precision group for TZS.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GBP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GBP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-UAH

minor(code) reads the precision group for UAH.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GEL-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GEL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-UGX

minor(code) reads the precision group for UGX.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GEL-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GEL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-USD

minor(code) reads the precision group for USD.

0 / 1

Already caught by existing tests

### format-GEL-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GEL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-UYU

minor(code) reads the precision group for UYU.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GHS-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GHS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-UZS

minor(code) reads the precision group for UZS.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GHS-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GHS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-VES

minor(code) reads the precision group for VES.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GHS-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GHS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-VND

minor(code) reads the precision group for VND.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GIP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GIP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-VUV

minor(code) reads the precision group for VUV.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GIP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GIP, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### currency-WST

minor(code) reads the precision group for WST.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GIP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GIP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-XAF

minor(code) reads the precision group for XAF.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GMD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-XCD

minor(code) reads the precision group for XCD.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GMD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GMD, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### currency-XCG

minor(code) reads the precision group for XCG.

0 / 0 / 1 / 0

Rejected by original — human review required

### format-GMD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-XDR

minor(code) reads the precision group for XDR.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GNF-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for GNF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-1, "GNF"), "-1");

### currency-XOF

minor(code) reads the precision group for XOF.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GNF-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for GNF, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### currency-XPF

minor(code) reads the precision group for XPF.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GNF-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for GNF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "GNF"), "1");

### currency-XSU

minor(code) reads the precision group for XSU.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GTQ-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GTQ, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-YER

minor(code) reads the precision group for YER.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GTQ-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GTQ, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-ZAR

minor(code) reads the precision group for ZAR.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GTQ-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GTQ, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-ZMW

minor(code) reads the precision group for ZMW.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GYD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GYD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-ZWG

minor(code) reads the precision group for ZWG.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GYD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GYD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### currency-ZWL

minor(code) reads the precision group for ZWL.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-GYD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GYD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-HKD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HKD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-HKD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HKD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-HKD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HKD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-HNL-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HNL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-HNL-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HNL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-HNL-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HNL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-HRK-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HRK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-HRK-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HRK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-HRK-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HRK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-HTG-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HTG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-HTG-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HTG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-HTG-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HTG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-HUF-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for HUF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-100, "HUF"), "-100");

### format-HUF-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for HUF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-HUF-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for HUF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "HUF"), "1");

### format-IDR-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for IDR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-IDR-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for IDR, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-IDR-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for IDR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected by original — human review required

### format-ILS-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ILS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ILS-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ILS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ILS-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ILS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-INR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for INR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-INR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for INR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-INR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for INR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-IQD-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for IQD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-IQD-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for IQD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-IQD-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for IQD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected by original — human review required

### format-IRR-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for IRR, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-100, "IRR"), "-100");

### format-IRR-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for IRR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-IRR-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for IRR, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "IRR"), "1");

### format-ISK-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ISK, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-100, "ISK"), "-100");

### format-ISK-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ISK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ISK-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ISK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-JMD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for JMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-JMD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for JMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-JMD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for JMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-JOD-negative

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for JOD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-JOD-zero

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for JOD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-JOD-single

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for JOD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-JPY-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for JPY, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-100, "JPY"), "-100");

### format-JPY-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for JPY, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-JPY-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for JPY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected by original — human review required

### format-KES-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KES, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-KES-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KES, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-KES-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KES, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-KGS-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KGS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-KGS-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KGS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-KGS-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KGS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-KHR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KHR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-KHR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KHR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-KHR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KHR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-KMF-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for KMF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-100, "KMF"), "-100");

### format-KMF-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for KMF, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-KMF-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for KMF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "KMF"), "1");

### format-KPW-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for KPW, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-100, "KPW"), "-100");

### format-KPW-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for KPW, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-KPW-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for KPW, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "KPW"), "1");

### format-KRW-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for KRW, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-100, "KRW"), "-100");

### format-KRW-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for KRW, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(0, "KRW"), "0");

### format-KRW-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for KRW, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "KRW"), "1");

### format-KWD-negative

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for KWD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-KWD-zero

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for KWD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-KWD-single

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for KWD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-KYD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KYD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-KYD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KYD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-KYD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KYD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-KZT-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KZT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-KZT-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KZT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-KZT-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KZT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-LAK-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for LAK, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-100, "LAK"), "-100");

### format-LAK-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for LAK, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-LAK-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for LAK, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "LAK"), "1");

### format-LBP-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for LBP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-LBP-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for LBP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 0

The proposed test also passed on the altered code

### format-LBP-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for LBP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "LBP"), "1");

### format-LKR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for LKR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-LKR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for LKR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-LKR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for LKR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-LRD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for LRD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-LRD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for LRD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-LRD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for LRD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-LSL-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for LSL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-LSL-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for LSL, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-LSL-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for LSL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-LYD-negative

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for LYD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-LYD-zero

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for LYD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-LYD-single

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for LYD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MAD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MAD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MAD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MDL-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MDL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MDL-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MDL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MDL-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MDL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MGA-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for MGA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected by original — human review required

### format-MGA-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for MGA, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-MGA-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for MGA, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "MGA"), "1");

### format-MKD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MKD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MKD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MKD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MKD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MKD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MMK-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for MMK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MMK-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for MMK, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-MMK-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for MMK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected by original — human review required

### format-MNT-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MNT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MNT-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MNT, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-MNT-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MNT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MOP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MOP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MOP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MRU-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MRU, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MRU-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MRU, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-MRU-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MRU, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MUR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MUR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MUR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MUR, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-MUR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MUR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MVR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MVR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MVR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MVR, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-MVR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MVR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MWK-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MWK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MWK-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MWK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MWK-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MWK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MXN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MXN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MXN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MXN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MXN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MXN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MYR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MYR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MYR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MYR, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-MYR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MYR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MZN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MZN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-MZN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MZN, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-MZN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MZN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-NAD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-NAD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-NAD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-NGN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-NGN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-NGN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-NIO-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NIO, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-NIO-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NIO, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-NIO-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NIO, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-NOK-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NOK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-NOK-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NOK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-NOK-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NOK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-NPR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NPR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-NPR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NPR, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-NPR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NPR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-NZD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-NZD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NZD, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-NZD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-OMR-negative

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for OMR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-OMR-zero

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for OMR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-OMR-single

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for OMR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-PAB-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PAB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-PAB-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PAB, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-PAB-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PAB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-PEN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PEN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-PEN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PEN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-PEN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PEN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-PGK-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PGK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-PGK-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PGK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-PGK-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PGK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-PHP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PHP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-PHP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PHP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-PHP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PHP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-PKR-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for PKR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-PKR-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for PKR, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-PKR-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for PKR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected by original — human review required

### format-PLN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PLN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-PLN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PLN, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(0, "PLN"), "0.00");

### format-PLN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PLN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-PYG-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for PYG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-PYG-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for PYG, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-PYG-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for PYG, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "PYG"), "1");

### format-QAR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for QAR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-QAR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for QAR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-QAR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for QAR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-RON-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for RON, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-RON-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for RON, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-RON-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for RON, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-RSD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for RSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-RSD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for RSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-RSD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for RSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-RUB-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for RUB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-RUB-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for RUB, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-RUB-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for RUB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-RWF-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for RWF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-RWF-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for RWF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-RWF-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for RWF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SAR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SAR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SAR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SAR, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-SAR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SAR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SBD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SBD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SBD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SBD, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-SBD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SBD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SCR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SCR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SCR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SCR, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-SCR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SCR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SDG-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SDG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SDG-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SDG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SDG-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SDG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SEK-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SEK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SEK-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SEK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SEK-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SEK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SGD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SGD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SGD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SGD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SGD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SGD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SHP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SHP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SHP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SHP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SHP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SHP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SLE-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SLE, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SLE-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SLE, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-SLE-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SLE, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SLL-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for SLL, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-100, "SLL"), "-100");

### format-SLL-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for SLL, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 0

The proposed test also passed on the altered code

### format-SLL-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for SLL, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "SLL"), "1");

### format-SOS-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for SOS, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-1, "SOS"), "-1");

### format-SOS-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for SOS, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-SOS-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for SOS, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "SOS"), "1");

### format-SRD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SRD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SRD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SRD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SRD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SRD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SSP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SSP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SSP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SSP, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-SSP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SSP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-STN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for STN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-STN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for STN, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-STN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for STN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SVC-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SVC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SVC-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SVC, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-SVC-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SVC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SYP-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for SYP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-1, "SYP"), "-1");

### format-SYP-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for SYP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SYP-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for SYP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SZL-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SZL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SZL-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SZL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-SZL-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SZL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-THB-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for THB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-THB-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for THB, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-THB-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for THB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TJS-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TJS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TJS-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TJS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TJS-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TJS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TMT-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TMT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TMT-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TMT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TMT-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TMT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TND-negative

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for TND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TND-zero

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for TND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TND-single

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for TND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TOP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TOP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TOP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TRY-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TRY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TRY-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TRY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TRY-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TRY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TTD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TTD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TTD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TTD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TTD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TTD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TWD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TWD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TWD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TWD, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-TWD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TWD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TZS-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TZS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TZS-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TZS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-TZS-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TZS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-UAH-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for UAH, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-UAH-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for UAH, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-UAH-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for UAH, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-UGX-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for UGX, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-UGX-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for UGX, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-UGX-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for UGX, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "UGX"), "1");

### format-USD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for USD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-USD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for USD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-USD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for USD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-UYU-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for UYU, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-UYU-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for UYU, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-UYU-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for UYU, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-UZS-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for UZS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-UZS-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for UZS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-UZS-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for UZS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-VES-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for VES, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-VES-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for VES, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-VES-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for VES, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-VND-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for VND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-VND-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for VND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-VND-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for VND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected by original — human review required

### format-VUV-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for VUV, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-1, "VUV"), "-1");

### format-VUV-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for VUV, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-VUV-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for VUV, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1, "VUV"), "1");

### format-WST-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for WST, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-WST-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for WST, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-WST-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for WST, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-XAF-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for XAF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-100, "XAF"), "-100");

### format-XAF-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for XAF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-XAF-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for XAF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected by original — human review required

### format-XCD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XCD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-XCD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XCD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-XCD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XCD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-XCG-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XCG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-XCG-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XCG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-XCG-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XCG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-XDR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XDR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-XDR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XDR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-XDR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XDR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-XOF-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for XOF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-100, "XOF"), "-100");

### format-XOF-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for XOF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-XOF-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for XOF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected by original — human review required

### format-XPF-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for XPF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-100, "XPF"), "-100");

### format-XPF-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for XPF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-XPF-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for XPF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected by original — human review required

### format-XSU-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XSU, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-XSU-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XSU, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-XSU-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XSU, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-YER-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for YER, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-100, "YER"), "-100");

### format-YER-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for YER, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-YER-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for YER, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected by original — human review required

### format-ZAR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZAR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ZAR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZAR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ZAR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZAR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ZMW-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZMW, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ZMW-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZMW, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ZMW-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZMW, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ZWG-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ZWG-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ZWG-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ZWL-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZWL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ZWL-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZWL, retaining trailing zeros without grouping separators.

0 / 0

The proposal had missing or invalid arguments or an invalid result type

### format-ZWL-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZWL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AED-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AED-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AED-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AED-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AED-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AED-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AED-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AFN-grouping

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for AFN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AFN-refund

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for AFN, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-1, "AFN"), "-1");

### format-AFN-carry

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for AFN, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(99, "AFN"), "99");

### format-AFN-divisor

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for AFN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AFN-scale

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for AFN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ALL-grouping

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ALL, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(1000, "ALL"), "1000");

### format-ALL-refund

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ALL, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-1, "ALL"), "-1");

### format-ALL-carry

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ALL, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(99, "ALL"), "99");

### format-ALL-divisor

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ALL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ALL-scale

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ALL, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(5000, "ALL"), "5000");

### format-AMD-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AMD-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AMD-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AMD-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AMD-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AMD-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AMD-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ANG-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ANG-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ANG-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ANG-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ANG-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ANG-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ANG-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AOA-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AOA-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AOA-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AOA-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AOA-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AOA-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AOA-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ARS-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ARS-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ARS-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ARS-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ARS-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ARS-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-ARS-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AUD-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AUD-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AUD-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AUD-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

    assert.equal(displayUnits(-101, "AUD"), "-1.01");

### format-AUD-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AUD-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AUD-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AWG-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AWG-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AWG-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AWG-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AWG-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AWG-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required

### format-AWG-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected by original — human review required
