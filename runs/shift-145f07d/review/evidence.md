## Evidence

Exit codes in order — original, mutant, original with test, mutant with test. Reviewer text is model output, shown as plain text.

### delivery

shipping(subtotal) costs 599 cents below 5000 cents and 0 at or above 5000.

0 / 1

Already caught by existing tests

### promotion

discount(subtotal) returns 10 percent rounded down at or above 10000 cents and zero below.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### returns

refund(days) returns true through day 30 inclusive and false after.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(refund(30), true);
    Reviewer: The contract states that refund(days) returns true through day 30 inclusive and false after. The assertion claims that refund(30) should return true. This is consistent with the contract because day 30 is included in the range where the refund returns true.

### refund-zero

refund(days) returns true through day 30 inclusive and false after.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### rounding

discount(subtotal) returns 10 percent rounded down at or above 10000 cents and zero below.

0 / 1

Already caught by existing tests

### early-discount

discount(subtotal) returns 10 percent rounded down at or above 10000 cents and zero below.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-AD-accept

postal(country,code) validates local postal format for AD. Compare ["AD100","AD100!"] preserving spaces.

0 / 1

Already caught by existing tests

### currency-AED

minor(code) reads the precision group for AED.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AED-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-AD-reject

postal(country,code) validates local postal format for AD. Compare ["AD100","AD100!"] preserving spaces.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(postal("AD", "AD100!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for AD. The assertion claims that postal("AD", "AD100!") should return false. Since the postal code for AD (Andorra) is typically alphanumeric and numeric with a specific format (e.g., AD100 is a valid postal code for Andora

### currency-AFN

minor(code) reads the precision group for AFN.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AED-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-AU-accept

postal(country,code) validates local postal format for AU. Compare ["4000","4000!"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("AU", "4000"), true);
    Reviewer: The contract states that postal(country, code) validates local postal format for AU. The assertion claims that postal("AU", "40"), which is a valid Australian postal code (4000 is a valid postcode in Australia, e.g., for the city of Adelaide). However, the assertion uses "40" instead of "4000". The

### currency-ALL

minor(code) reads the precision group for ALL.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AED-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-AU-reject

postal(country,code) validates local postal format for AU. Compare ["4000","4000!"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("AU", "4000!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for AU. The assertion claims that postal("AU", "4000!") should return false. Since the code "4000!" contains a non-numeric character (!), it does not conform to the expected local postal format for Australia (which typically

### currency-AMD

minor(code) reads the precision group for AMD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AFN-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for AFN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-AZ-accept

postal(country,code) validates local postal format for AZ. Compare [" AZ0100","AZ0100"] preserving spaces.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-ANG

minor(code) reads the precision group for ANG.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AFN-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for AFN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-AZ-reject

postal(country,code) validates local postal format for AZ. Compare [" AZ0100","AZ0100"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-AOA

minor(code) reads the precision group for AOA.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AFN-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for AFN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### postal-BA-accept

postal(country,code) validates local postal format for BA. Compare ["1234","76300"] preserving spaces.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-ARS

minor(code) reads the precision group for ARS.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ALL-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ALL, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-100, "ALL"), "-100");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for ALL, without grouping separators. The assertion claims that displayUnits(-100, "ALL") returns "-100". This matches the contract's requirement for a signed integer with

### postal-BA-reject

postal(country,code) validates local postal format for BA. Compare ["1234","76300"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("BA", "1234"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for BA. The assertion claims that postal("BA", "1234") should return false. However, the contract does not specify the expected format for BA postal codes, so it's unclear whether "1234" is a valid format or not. Therefore,

### currency-AUD

minor(code) reads the precision group for AUD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ALL-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ALL, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### postal-BD-accept

postal(country,code) validates local postal format for BD. Compare ["0999","1000"] preserving spaces.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-AWG

minor(code) reads the precision group for AWG.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ALL-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ALL, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1, "ALL"), "1");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for ALL, without grouping separators. The assertion claims that displayUnits(1, "ALL") returns "1". This matches the contract's requirement for a signed integer minor unit

### postal-BD-reject

postal(country,code) validates local postal format for BD. Compare ["0999","1000"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-AZN

minor(code) reads the precision group for AZN.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AMD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-BG-accept

postal(country,code) validates local postal format for BG. Compare ["1000","1000!"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("BG", "1000"), true);
    Reviewer: The contract states that postal(country,code) validates local postal format for BG. The assertion claims that postal("BG", "1000") should return true. However, the specific postal code format for Bulgaria (BG) is not provided in the contract, so we cannot confirm if "1000" is a valid postal code. It

### currency-BAM

minor(code) reads the precision group for BAM.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AMD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### postal-BG-reject

postal(country,code) validates local postal format for BG. Compare ["1000","1000!"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("BG", "1000!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for BG. The assertion claims that postal("BG", "1000!") should return false. Since the postal code format for Bulgaria (BG) typically does not include special characters like '!' and the string "1000!" is invalid, the test's

### currency-BBD

minor(code) reads the precision group for BBD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AMD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-BR-accept

postal(country,code) validates local postal format for BR. Compare ["39100-000","79800A12"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-BDT

minor(code) reads the precision group for BDT.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ANG-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-BR-reject

postal(country,code) validates local postal format for BR. Compare ["39100-000","79800A12"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("BR", "79800A12"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for BR. The assertion claims that postal("BR", "79800A12") should return false. However, the specific format for BR (Brazil) postal codes is not provided in the contract, so it's unclear whether "7980" is a valid format for

### currency-BGN

minor(code) reads the precision group for BGN.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ANG-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### postal-BY-accept

postal(country,code) validates local postal format for BY. Compare ["225320","test 225320"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("BY", "225320"), true);
    Reviewer: The contract states that postal(country,code) validates local postal format for BY. The assertion claims that postal("BY", "225320") should return true. However, the specific postal code format for Belarus (BY) is not provided in the contract, so it's unclear whether "225320" is a valid postal code.

### currency-BHD

minor(code) reads the precision group for BHD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ANG-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-BY-reject

postal(country,code) validates local postal format for BY. Compare ["225320","test 225320"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-BIF

minor(code) reads the precision group for BIF.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AOA-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-CA-accept

postal(country,code) validates local postal format for CA. Compare ["        ","L4T 0A5"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("CA", "L4T 0A5"), true);
    Reviewer: The contract states that postal(country,code) validates local postal format for CA. The assertion claims that postal("CA", "L4T 0A5") should return true. However, the Canadian postal code format is typically in the form of A1A 1A1 (with a space), not L4T 0A5. The code 'L4T 0A5' does not match the 6-

### currency-BMD

minor(code) reads the precision group for BMD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AOA-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-CA-reject

postal(country,code) validates local postal format for CA. Compare ["        ","L4T 0A5"] preserving spaces.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(postal("CA", "        "), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for CA. The assertion claims that postal("CA", "        ") should return false. The input code is a string of spaces, which is not a valid postal code format for CA. Therefore, the assertion is consistent with the contract.

### currency-BND

minor(code) reads the precision group for BND.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AOA-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-CN-accept

postal(country,code) validates local postal format for CN. Compare ["141234","150237"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-BOB

minor(code) reads the precision group for BOB.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ARS-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-CN-reject

postal(country,code) validates local postal format for CN. Compare ["141234","150237"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-BRL

minor(code) reads the precision group for BRL.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ARS-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-CO-accept

postal(country,code) validates local postal format for CO. Compare ["050034","11001"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("CO", "050034"), true);
    Reviewer: The contract states that postal(country,code) validates local postal format for CO. The assertion claims that postal("CO", "050034") should return true. However, the specific postal code format for CO (Colorado) in the US is typically 5 digits, and "050034" is 6 digits. Therefore, the assertion is a

### currency-BSD

minor(code) reads the precision group for BSD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ARS-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-CO-reject

postal(country,code) validates local postal format for CO. Compare ["050034","11001"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-BTN

minor(code) reads the precision group for BTN.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AUD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-CZ-accept

postal(country,code) validates local postal format for CZ. Compare ["20134","20134!"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("CZ", "20134"), true);
    Reviewer: The contract states that postal(country,code) validates local postal format for CZ. The assertion claims that postal("CZ", "20134") should return true. However, the specific postal code format for the Czech Republic (CZ) is not provided in the contract, so we cannot confirm if "20134" is a valid CZ邮

### currency-BWP

minor(code) reads the precision group for BWP.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AUD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### postal-CZ-reject

postal(country,code) validates local postal format for CZ. Compare ["20134","20134!"] preserving spaces.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(postal("CZ", "20134!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for CZ. The assertion claims that postal("CZ", "20134!") should return false. The code '20134!' contains a non-numeric character '!' which is invalid for a postal code in CZ. Therefore, the assertion is consistent with the合同

### currency-BYN

minor(code) reads the precision group for BYN.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AUD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-DO-accept

postal(country,code) validates local postal format for DO. Compare ["12345","A1234"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-BZD

minor(code) reads the precision group for BZD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AWG-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-DO-reject

postal(country,code) validates local postal format for DO. Compare ["12345","A1234"] preserving spaces.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-CAD

minor(code) reads the precision group for CAD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AWG-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-ES-accept

postal(country,code) validates local postal format for ES. Compare ["01001","123"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("ES", "01001"), true);
    Reviewer: The contract states that postal(country, code) validates local postal format for ES. The assertion claims that postal("ES", "01001") should return true. However, the specific postal code format for Spain (ES) is not provided in the contract, so we cannot confirm if "01001" is a valid postal code for

### currency-CDF

minor(code) reads the precision group for CDF.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AWG-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-ES-reject

postal(country,code) validates local postal format for ES. Compare ["01001","123"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("ES", "123"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for ES. The assertion claims that postal("ES", "123") should return false. However, the specific postal format for ES (Spain) typically requires a 5-digit code with a specific structure (e.g., 01234), so "123" is too short.

### currency-CHF

minor(code) reads the precision group for CHF.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AZN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AZN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-FR-accept

postal(country,code) validates local postal format for FR. Compare ["44 522","75008"] preserving spaces.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(postal("FR", "75008"), true);
    Reviewer: The contract states that postal(country, code) validates local postal format for FR. The assertion claims that postal("FR", "75008") should return true. The code '75008' is a valid postal code for Paris, France (the 75008 postal code in France corresponds to the 18th arrondissement of Paris). Thus,

### currency-CLP

minor(code) reads the precision group for CLP.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AZN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AZN, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### postal-FR-reject

postal(country,code) validates local postal format for FR. Compare ["44 522","75008"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-CNY

minor(code) reads the precision group for CNY.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AZN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AZN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-GB-accept

postal(country,code) validates local postal format for GB. Compare ["TW8 9GS","TW8 9GS!"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-COP

minor(code) reads the precision group for COP.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BAM-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BAM, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-GB-reject

postal(country,code) validates local postal format for GB. Compare ["TW8 9GS","TW8 9GS!"] preserving spaces.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-CRC

minor(code) reads the precision group for CRC.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BAM-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BAM, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### postal-GR-accept

postal(country,code) validates local postal format for GR. Compare ["022 93","022 93!"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-CUC

minor(code) reads the precision group for CUC.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BAM-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BAM, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-GR-reject

postal(country,code) validates local postal format for GR. Compare ["022 93","022 93!"] preserving spaces.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-CUP

minor(code) reads the precision group for CUP.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BBD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BBD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-HT-accept

postal(country,code) validates local postal format for HT. Compare ["HT123","HT1234"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("HT", "HT1234"), true);
    Reviewer: The contract states that postal(country,code) validates local postal format for HT. The assertion claims that postal("HT", "HT1234") should return true. However, the contract does not specify the exact format for HT, so it is unclear whether "HT1234" is a valid postal code for HT.

### currency-CVE

minor(code) reads the precision group for CVE.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BBD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BBD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-HT-reject

postal(country,code) validates local postal format for HT. Compare ["HT123","HT1234"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-CZK

minor(code) reads the precision group for CZK.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BBD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BBD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-ID-accept

postal(country,code) validates local postal format for ID. Compare ["10210","10210!"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-DJF

minor(code) reads the precision group for DJF.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BDT-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BDT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-ID-reject

postal(country,code) validates local postal format for ID. Compare ["10210","10210!"] preserving spaces.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-DKK

minor(code) reads the precision group for DKK.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BDT-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BDT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-IE-accept

postal(country,code) validates local postal format for IE. Compare ["123","A65 TF12"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-DOP

minor(code) reads the precision group for DOP.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BDT-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BDT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-IE-reject

postal(country,code) validates local postal format for IE. Compare ["123","A65 TF12"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("IE", "123"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for IE. The assertion claims that postal("IE", "123") should return false. However, the contract does not specify the exact format for IE postal codes, so it's unclear whether "123" is a valid format or not. Therefore, the '

### currency-DZD

minor(code) reads the precision group for DZD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BGN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-IL-accept

postal(country,code) validates local postal format for IL. Compare ["10200","123"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("IL", "10200"), true);
    Reviewer: The contract states that postal(country,code) validates local postal format for IL. The assertion claims that postal("IL", "10200") returns true. However, the zip code format for Illinois (IL) is typically 5 digits, and "10200" is a valid zip code for Illinois. But the contract specifies 'local' zip

### currency-EGP

minor(code) reads the precision group for EGP.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BGN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-IL-reject

postal(country,code) validates local postal format for IL. Compare ["10200","123"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("IL", "123"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for IL. The assertion claims that postal("IL", "123") should return false. However, the contract does not specify what the valid postal codes for IL are, so we cannot determine if "123" is a valid format. Therefore, the test

### currency-ERN

minor(code) reads the precision group for ERN.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BGN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-IN-accept

postal(country,code) validates local postal format for IN. Compare ["123","364240"] preserving spaces.

0 / 1

Already caught by existing tests

### currency-ETB

minor(code) reads the precision group for ETB.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BHD-negative

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for BHD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-IN-reject

postal(country,code) validates local postal format for IN. Compare ["123","364240"] preserving spaces.

0 / 1

Already caught by existing tests

### currency-EUR

minor(code) reads the precision group for EUR.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BHD-zero

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for BHD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-IR-accept

postal(country,code) validates local postal format for IR. Compare ["43516 6456","4351666456"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-FJD

minor(code) reads the precision group for FJD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BHD-single

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for BHD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-IR-reject

postal(country,code) validates local postal format for IR. Compare ["43516 6456","4351666456"] preserving spaces.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-FKP

minor(code) reads the precision group for FKP.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BIF-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for BIF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-100, "BIF"), "-100");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for BIF, without grouping separators. The assertion claims that displayUnits(-100, "BIF") should return "-100". This matches the contract's requirement for BIF as a signed,

### postal-JP-accept

postal(country,code) validates local postal format for JP. Compare ["135-0000","135-0000!"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-GBP

minor(code) reads the precision group for GBP.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BIF-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for BIF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-JP-reject

postal(country,code) validates local postal format for JP. Compare ["135-0000","135-0000!"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("JP", "135-0000!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for JP. The assertion claims that postal("JP", "135-0000!") should return false. The input code '135-0000!' contains a trailing exclamation mark, which is not a valid character in a Japanese postal code. Japanese postal code

### currency-GEL

minor(code) reads the precision group for GEL.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BIF-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for BIF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1, "BIF"), "1");
    Reviewer: The contract states that displayUnits(amount,code) formats signed integer minor units as text with no decimal point or fractional part for BIF, without grouping separators. The assertion claims that displayUnits(1, "BIF") should equal "1". This is consistent because 1 is a signed integer minor unit,

### postal-KR-accept

postal(country,code) validates local postal format for KR. Compare ["1412347","17008"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-GHS

minor(code) reads the precision group for GHS.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BMD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-KR-reject

postal(country,code) validates local postal format for KR. Compare ["1412347","17008"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-GIP

minor(code) reads the precision group for GIP.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BMD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-LI-accept

postal(country,code) validates local postal format for LI. Compare ["9485","9485!"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-GMD

minor(code) reads the precision group for GMD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BMD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-LI-reject

postal(country,code) validates local postal format for LI. Compare ["9485","9485!"] preserving spaces.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(postal("LI", "9485!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for LI. The assertion claims that postal("LI", "9485!") should return false. Since the code '9485!' contains a non-digit character (!), it does not conform to the expected local postal format for LI, which likely requires a

### currency-GNF

minor(code) reads the precision group for GNF.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BND-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-LK-accept

postal(country,code) validates local postal format for LK. Compare ["11500","1234"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("LK", "11500"), true);
    Reviewer: The contract states that postal(country, code) validates local postal format for LK. The assertion claims that postal("LK", "11500") should return true. However, without specific knowledge of the valid postal codes for LK (Sri Lanka), it is unclear whether "11500" is a valid postal code. Therefore,

### currency-GTQ

minor(code) reads the precision group for GTQ.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BND-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-LK-reject

postal(country,code) validates local postal format for LK. Compare ["11500","1234"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("LK", "1234"), false);
    Reviewer: The contract states that postal(country, code) validates local postal format for LK. The assertion claims that postal("LK", "1234") should return false. However, the contract does not specify the exact format or valid codes for LK, so we cannot determine if "1234" is a valid postal code for L. The '

### currency-GYD

minor(code) reads the precision group for GYD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BND-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-MC-accept

postal(country,code) validates local postal format for MC. Compare ["123412","98000"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-HKD

minor(code) reads the precision group for HKD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BOB-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BOB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-MC-reject

postal(country,code) validates local postal format for MC. Compare ["123412","98000"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("MC", "123412"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for MC. The assertion claims that postal("MC", "123412") should return false. Without knowing the specific format rules for MC, it's unclear if "123412" is invalid. Thus, the comparison is unclear.

### currency-HNL

minor(code) reads the precision group for HNL.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BOB-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BOB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-MG-accept

postal(country,code) validates local postal format for MG. Compare ["101","101!"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-HRK

minor(code) reads the precision group for HRK.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BOB-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BOB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-MG-reject

postal(country,code) validates local postal format for MG. Compare ["101","101!"] preserving spaces.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(postal("MG", "101!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for MG. The assertion claims that postal("MG", "101!") should return false. Since the code '101!' contains a non-digit character ('!'), it does not conform to the expected local postal format for MG (which typically requires

### currency-HTG

minor(code) reads the precision group for HTG.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BRL-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BRL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-MT-accept

postal(country,code) validates local postal format for MT. Compare ["VLT2345","VLT2345!"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("MT", "VLT2345"), true);
    Reviewer: The contract states that postal(country,code) validates local postal format for MT. The assertion claims that postal("MT", "VLT2345") should return true. However, the specific format for MT (Montana) postal codes in the US typically follow a 5-digit format (e.g., 50001), and "VLT2345" does not match

### currency-HUF

minor(code) reads the precision group for HUF.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BRL-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BRL, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### postal-MT-reject

postal(country,code) validates local postal format for MT. Compare ["VLT2345","VLT2345!"] preserving spaces.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(postal("MT", "VLT2345!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for MT. The assertion claims that postal("MT", "VLT2345!") should return false. The input code 'VLT2345!' contains a non-alphanumeric character '!' which is likely invalid for a postal code format in MT. Therefore, the test,

### currency-IDR

minor(code) reads the precision group for IDR.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BRL-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BRL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-MY-accept

postal(country,code) validates local postal format for MY. Compare ["56000","56000!"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-ILS

minor(code) reads the precision group for ILS.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BSD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-MY-reject

postal(country,code) validates local postal format for MY. Compare ["56000","56000!"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("MY", "56000!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for MY. The assertion claims that postal("MY", "560:00!") should return false. However, the code in the assertion uses a colon and exclamation mark, which may not be part of the expected format. The contract does not specify

### currency-INR

minor(code) reads the precision group for INR.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BSD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-NL-accept

postal(country,code) validates local postal format for NL. Compare ["1012 SZ","1234"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("NL", "1012 SZ"), true);
    Reviewer: The contract states that postal(country,code) validates local postal format for NL. The assertion claims that postal("NL", "1012 SZ") should equal true. However, the specific postal code format for the Netherlands (NL) is typically 4 digits followed by a space and 2 letters (e.g., 1012 SZ). The code

### currency-IQD

minor(code) reads the precision group for IQD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BSD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-NL-reject

postal(country,code) validates local postal format for NL. Compare ["1012 SZ","1234"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("NL", "1234"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for NL. The assertion claims that postal("NL", "1234") should return false. However, the contract does not specify the exact format for NL postal codes, so it's unclear whether "1234" is a valid format or not. Therefore, the

### currency-IRR

minor(code) reads the precision group for IRR.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BTN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BTN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-NP-accept

postal(country,code) validates local postal format for NP. Compare ["10811","11977"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("NP", "10811"), true);
    Reviewer: The contract states that postal(country,code) validates local postal format for NP. The assertion claims that postal("NP", "10811") should return true. However, without specific knowledge of the valid postal codes for Nepal (NP), it is unclear whether "10811" is a valid local postal code format for

### currency-ISK

minor(code) reads the precision group for ISK.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BTN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BTN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-NP-reject

postal(country,code) validates local postal format for NP. Compare ["10811","11977"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-JMD

minor(code) reads the precision group for JMD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BTN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BTN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-NZ-accept

postal(country,code) validates local postal format for NZ. Compare ["7843","7843!"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-JOD

minor(code) reads the precision group for JOD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BWP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BWP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-NZ-reject

postal(country,code) validates local postal format for NZ. Compare ["7843","7843!"] preserving spaces.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(postal("NZ", "7843!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for NZ. The assertion claims that postal("NZ", "7843!") should return false. Since the NZ postal code format does not allow special characters like '!', the assertion is consistent with the contract.

### currency-JPY

minor(code) reads the precision group for JPY.

0 / 1

Already caught by existing tests

### format-BWP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BWP, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### postal-PK-accept

postal(country,code) validates local postal format for PK. Compare ["25000","5400"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("PK", "25000"), true);
    Reviewer: The contract states that postal(country, code) validates local postal format for PK. The assertion claims that postal("PK", "250"), but the code in the assertion is "25000". The code "25000" is not a valid postal code for PK according to the contract. Therefore, the assertion is inconsistent with a

### currency-KES

minor(code) reads the precision group for KES.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BWP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BWP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-PK-reject

postal(country,code) validates local postal format for PK. Compare ["25000","5400"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("PK", "5400"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for PK. The assertion claims that postal("PK", "5400") should return false. However, without specific knowledge of the valid postal codes for Pakistan (PK), it is unclear whether "540" is a valid postal code. The assertion's

### currency-KGS

minor(code) reads the precision group for KGS.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BYN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BYN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-PL-accept

postal(country,code) validates local postal format for PL. Compare ["47-260","47-260!"] preserving spaces.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(postal("PL", "47-260"), true);
    Reviewer: The contract states that postal(country,code) validates local postal format for PL. The assertion claims that postal("PL", "47-260") should return true. The code "47-260" is a valid Polish postal code format (with a hyphen and 5 digits). Therefore, the assertion is consistent with the contract.

### currency-KHR

minor(code) reads the precision group for KHR.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BYN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BYN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-PL-reject

postal(country,code) validates local postal format for PL. Compare ["47-260","47-260!"] preserving spaces.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(postal("PL", "47-260!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for PL. The assertion claims that postal("PL", "47-260!") should return false. The input code "47-260!" contains a non-numeric character '!' which is invalid for a Polish postal code (PL). Polish postal codes are in the form

### currency-KMF

minor(code) reads the precision group for KMF.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BYN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BYN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-PR-accept

postal(country,code) validates local postal format for PR. Compare ["00979","00979!"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("PR", "00979"), true);
    Reviewer: The contract states that postal(country, code) validates local postal format for PR. The assertion claims that postal("PR", "00979") should return true. However, without specific knowledge of the valid postal codes for PR (which is a province in Canada), it is unclear whether "00979" is a valid code

### currency-KPW

minor(code) reads the precision group for KPW.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BZD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-PR-reject

postal(country,code) validates local postal format for PR. Compare ["00979","00979!"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("PR", "00979!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for PR. The assertion claims that postal("PR", "00979!") should return false. The input code "00979!" contains a non-numeric character (!), which is likely invalid for a postal code format. Since the contract specifies that

### currency-KRW

minor(code) reads the precision group for KRW.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-BZD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-PT-accept

postal(country,code) validates local postal format for PT. Compare ["4829-489","4829-489!"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-KWD

minor(code) reads the precision group for KWD.

0 / 1

Already caught by existing tests

### format-BZD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-PT-reject

postal(country,code) validates local postal format for PT. Compare ["4829-489","4829-489!"] preserving spaces.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(postal("PT", "4829-489!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for PT. The assertion claims that postal("PT", "4829-489!") should return false. The input code "4829-489!" contains a non-numeric character '!' which is invalid for a postal code in Portugal (PT). Therefore, the assertion's

### currency-KYD

minor(code) reads the precision group for KYD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CAD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-SE-accept

postal(country,code) validates local postal format for SE. Compare ["12994","12994!"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("SE", "12994"), true);
    Reviewer: The contract states that postal(country,code) validates local postal format for SE. The assertion claims that postal("SE", "12994") should return true. However, the specific postal code format for Sweden (SE) is not provided in the contract, so we cannot confirm if "12994" is a valid postal code for

### currency-KZT

minor(code) reads the precision group for KZT.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CAD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-SE-reject

postal(country,code) validates local postal format for SE. Compare ["12994","12994!"] preserving spaces.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(postal("SE", "12994!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for SE. The assertion claims that postal("SE", "12994!") should return false. The code '12994!' contains a non-numeric character '!' which is invalid for a postal code in Sweden (SE). Therefore, the assertion is consistent.

### currency-LAK

minor(code) reads the precision group for LAK.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CAD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-SG-accept

postal(country,code) validates local postal format for SG. Compare ["308215","308215!"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-LBP

minor(code) reads the precision group for LBP.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CDF-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CDF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-SG-reject

postal(country,code) validates local postal format for SG. Compare ["308215","308215!"] preserving spaces.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(postal("SG", "308215!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for SG. The assertion claims that postal("SG", "308215!") should return false. The code '308215!' contains a non-numeric character '!', which is invalid for a postal code in Singapore (SG). Therefore, the assertion is likely

### currency-LKR

minor(code) reads the precision group for LKR.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CDF-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CDF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-TH-accept

postal(country,code) validates local postal format for TH. Compare ["10250","T1025"] preserving spaces.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-LRD

minor(code) reads the precision group for LRD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CDF-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CDF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-TH-reject

postal(country,code) validates local postal format for TH. Compare ["10250","T1025"] preserving spaces.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-LSL

minor(code) reads the precision group for LSL.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CHF-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CHF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-TW-accept

postal(country,code) validates local postal format for TW. Compare ["360","360!"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("TW", "360"), true);
    Reviewer: The contract states that postal(country, code) validates local postal format for TW. The assertion claims that postal("TW", "360") should return true. However, without specific knowledge of the valid postal codes for Taiwan (TW), it is unclear whether "360" is a valid local postal code format. The '

### currency-LYD

minor(code) reads the precision group for LYD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CHF-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CHF, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### postal-TW-reject

postal(country,code) validates local postal format for TW. Compare ["360","360!"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("TW", "360!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for TW. The assertion claims that postal("TW", "360!") should return false. Since the postal code format for TW (Taiwan) typically follows a numeric pattern (e.g., 360 is a valid postal code in Taiwan), the presence of a non

### currency-MAD

minor(code) reads the precision group for MAD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CHF-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CHF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-UA-accept

postal(country,code) validates local postal format for UA. Compare ["65000","65000!"] preserving spaces.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(postal("UA", "65000"), true);
    Reviewer: The contract states that postal(country, code) validates local postal format for UA. The assertion claims that postal("UA", "65000") should return true. However, without specific knowledge of the postal code format for Ukraine (UA), it is unclear whether "65000" is a valid postal code in Ukraine. In

### currency-MDL

minor(code) reads the precision group for MDL.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CLP-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for CLP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### postal-UA-reject

postal(country,code) validates local postal format for UA. Compare ["65000","65000!"] preserving spaces.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(postal("UA", "65000!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for UA. The assertion claims that postal("UA", "65000!") should return false. The code "65000!" contains a non-numeric character (!), which is invalid for a postal code format in Ukraine. Therefore, the assertion is correct.

### currency-MGA

minor(code) reads the precision group for MGA.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CLP-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for CLP, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### currency-MKD

minor(code) reads the precision group for MKD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CLP-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for CLP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1, "CLP"), "1");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for CLP, without grouping separators. The assertion claims that displayUnits(1, "CLP") should return "1". This matches the contract because 1 is a signed integer minor unit

### currency-MMK

minor(code) reads the precision group for MMK.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CNY-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CNY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-MNT

minor(code) reads the precision group for MNT.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CNY-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CNY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-MOP

minor(code) reads the precision group for MOP.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CNY-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CNY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-MRU

minor(code) reads the precision group for MRU.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-COP-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for COP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-1, "COP"), "-1");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for COP, without grouping separators. The assertion claims that displayUnits(-1, "COP") should return "-1". This matches the contract's requirement for a signed integer (in

### currency-MUR

minor(code) reads the precision group for MUR.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-COP-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for COP, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### currency-MVR

minor(code) reads the precision group for MVR.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-COP-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for COP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### currency-MWK

minor(code) reads the precision group for MWK.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CRC-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CRC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-MXN

minor(code) reads the precision group for MXN.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CRC-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CRC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-MYR

minor(code) reads the precision group for MYR.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CRC-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CRC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-MZN

minor(code) reads the precision group for MZN.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CUC-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-NAD

minor(code) reads the precision group for NAD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CUC-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUC, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### currency-NGN

minor(code) reads the precision group for NGN.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CUC-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-NIO

minor(code) reads the precision group for NIO.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CUP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-NOK

minor(code) reads the precision group for NOK.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CUP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-NPR

minor(code) reads the precision group for NPR.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CUP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CUP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-NZD

minor(code) reads the precision group for NZD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CVE-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CVE, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-OMR

minor(code) reads the precision group for OMR.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CVE-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CVE, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-PAB

minor(code) reads the precision group for PAB.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CVE-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CVE, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-PEN

minor(code) reads the precision group for PEN.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CZK-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CZK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-PGK

minor(code) reads the precision group for PGK.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CZK-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CZK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-PHP

minor(code) reads the precision group for PHP.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-CZK-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for CZK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-PKR

minor(code) reads the precision group for PKR.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-DJF-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for DJF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-100, "DJF"), "-100");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for DJF, without grouping separators. The assertion claims that displayUnits(-100, "DJF") should return "-100". This matches the contract's requirement for a signed integer

### currency-PLN

minor(code) reads the precision group for PLN.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-DJF-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for DJF, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### currency-PYG

minor(code) reads the precision group for PYG.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-DJF-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for DJF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1, "DJF"), "1");
    Reviewer: The contract states that displayUnits(amount,code) formats signed integer minor units as text with no decimal point or fractional part for DJF, without grouping separators. The assertion claims that displayUnits(1, "DJF") should equal "1". This is consistent because 1 is a signed integer minor unit,

### currency-QAR

minor(code) reads the precision group for QAR.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-DKK-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DKK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-RON

minor(code) reads the precision group for RON.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-DKK-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DKK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-RSD

minor(code) reads the precision group for RSD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-DKK-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DKK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-RUB

minor(code) reads the precision group for RUB.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-DOP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-RWF

minor(code) reads the precision group for RWF.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-DOP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-SAR

minor(code) reads the precision group for SAR.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-DOP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-SBD

minor(code) reads the precision group for SBD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-DZD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-SCR

minor(code) reads the precision group for SCR.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-DZD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-SDG

minor(code) reads the precision group for SDG.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-DZD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for DZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-SEK

minor(code) reads the precision group for SEK.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-EGP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EGP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-SGD

minor(code) reads the precision group for SGD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-EGP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EGP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-SHP

minor(code) reads the precision group for SHP.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-EGP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EGP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-SLE

minor(code) reads the precision group for SLE.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ERN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ERN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-SLL

minor(code) reads the precision group for SLL.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ERN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ERN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-SOS

minor(code) reads the precision group for SOS.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ERN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ERN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-SRD

minor(code) reads the precision group for SRD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ETB-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ETB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-SSP

minor(code) reads the precision group for SSP.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ETB-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ETB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-STN

minor(code) reads the precision group for STN.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ETB-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ETB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-SVC

minor(code) reads the precision group for SVC.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-EUR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EUR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-SYP

minor(code) reads the precision group for SYP.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-EUR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EUR, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### currency-SZL

minor(code) reads the precision group for SZL.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-EUR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for EUR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-THB

minor(code) reads the precision group for THB.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-FJD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FJD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-TJS

minor(code) reads the precision group for TJS.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-FJD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FJD, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### currency-TMT

minor(code) reads the precision group for TMT.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-FJD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FJD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-TND

minor(code) reads the precision group for TND.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-FKP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FKP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-TOP

minor(code) reads the precision group for TOP.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-FKP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FKP, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### currency-TRY

minor(code) reads the precision group for TRY.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-FKP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for FKP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-TTD

minor(code) reads the precision group for TTD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GBP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GBP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-TWD

minor(code) reads the precision group for TWD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GBP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GBP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-TZS

minor(code) reads the precision group for TZS.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GBP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GBP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-UAH

minor(code) reads the precision group for UAH.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GEL-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GEL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-UGX

minor(code) reads the precision group for UGX.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GEL-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GEL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-USD

minor(code) reads the precision group for USD.

0 / 1

Already caught by existing tests

### format-GEL-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GEL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-UYU

minor(code) reads the precision group for UYU.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GHS-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GHS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-UZS

minor(code) reads the precision group for UZS.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GHS-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GHS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-VES

minor(code) reads the precision group for VES.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GHS-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GHS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-VND

minor(code) reads the precision group for VND.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GIP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GIP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-VUV

minor(code) reads the precision group for VUV.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GIP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GIP, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### currency-WST

minor(code) reads the precision group for WST.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GIP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GIP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-XAF

minor(code) reads the precision group for XAF.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GMD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-XCD

minor(code) reads the precision group for XCD.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GMD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GMD, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### currency-XCG

minor(code) reads the precision group for XCG.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### format-GMD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-XDR

minor(code) reads the precision group for XDR.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GNF-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for GNF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-1, "GNF"), "-1");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for GNF, without grouping separators. The assertion claims that displayUnits(-1, "GNF") should return "-1". This matches the contract's requirement for a signed integer (in

### currency-XOF

minor(code) reads the precision group for XOF.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GNF-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for GNF, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### currency-XPF

minor(code) reads the precision group for XPF.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GNF-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for GNF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1, "GNF"), "1");
    Reviewer: The contract states that displayUnits(amount,code) formats signed integer minor units as text with no decimal point or fractional part for GNF, without grouping separators. The assertion claims that displayUnits(1, "GNF") should return "1". This is consistent with the contract because 1 is a signed,

### currency-XSU

minor(code) reads the precision group for XSU.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GTQ-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GTQ, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-YER

minor(code) reads the precision group for YER.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GTQ-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GTQ, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-ZAR

minor(code) reads the precision group for ZAR.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GTQ-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GTQ, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-ZMW

minor(code) reads the precision group for ZMW.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GYD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GYD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-ZWG

minor(code) reads the precision group for ZWG.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GYD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GYD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### currency-ZWL

minor(code) reads the precision group for ZWL.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-GYD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for GYD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-HKD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HKD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-HKD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HKD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-HKD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HKD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-HNL-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HNL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-HNL-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HNL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-HNL-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HNL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-HRK-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HRK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-HRK-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HRK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-HRK-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HRK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-HTG-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HTG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-HTG-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HTG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-HTG-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for HTG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-HUF-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for HUF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-100, "HUF"), "-100");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for HUF, without grouping separators. The assertion claims that displayUnits(-100, "HUF") should return "-100". This matches the contract's requirement for a signed integer

### format-HUF-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for HUF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-HUF-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for HUF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1, "HUF"), "1");
    Reviewer: The contract states that displayUnits(amount,code) formats signed integer minor units as text with no decimal point or fractional part for HUF, without grouping separators. The assertion claims that displayUnits(1, "HUF") should equal "1". This is consistent because 1 is a signed integer minor unit,

### format-IDR-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for IDR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-IDR-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for IDR, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-IDR-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for IDR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### format-ILS-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ILS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ILS-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ILS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ILS-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ILS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-INR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for INR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-INR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for INR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-INR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for INR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-IQD-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for IQD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-IQD-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for IQD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-IQD-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for IQD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### format-IRR-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for IRR, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-100, "IRR"), "-100");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for IRR, without grouping separators. The assertion claims that displayUnits(-100, "IRR") should return "-100". This matches the contract's requirement for IRR to be shown,

### format-IRR-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for IRR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-IRR-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for IRR, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1, "IRR"), "1");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for IRR, without grouping separators. The assertion claims that displayUnits(1, "IRR") should return "1". This matches the contract's requirement for IRR to be displayed as

### format-ISK-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ISK, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-100, "ISK"), "-100");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for ISK, without grouping separators. The assertion claims that displayUnits(-100, "ISK") should return "-100". This matches the contract's requirement for ISK, which is a

### format-ISK-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ISK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ISK-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ISK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-JMD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for JMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-JMD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for JMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-JMD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for JMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-JOD-negative

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for JOD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-JOD-zero

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for JOD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-JOD-single

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for JOD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-JPY-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for JPY, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-100, "JPY"), "-100");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for JPY, without grouping separators. The assertion claims that displayUnits(-100, "JPY") should equal "-100". This matches the contract's requirement for JPY, which is to

### format-JPY-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for JPY, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-JPY-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for JPY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### format-KES-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KES, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-KES-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KES, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-KES-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KES, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-KGS-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KGS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-KGS-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KGS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-KGS-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KGS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-KHR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KHR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-KHR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KHR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-KHR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KHR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-KMF-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for KMF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-100, "KMF"), "-100");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for KMF, without grouping separators. The assertion claims that displayUnits(-100, "KMF") should return "-100". This matches the contract's requirement for KMF, as it shows

### format-KMF-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for KMF, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-KMF-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for KMF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1, "KMF"), "1");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for KMF, without grouping separators. The assertion claims that displayUnits(1, "KMF") should return "1". This is consistent with the contract because 1 is a signed integer

### format-KPW-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for KPW, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-100, "KPW"), "-100");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for KPW, without grouping separators. The assertion claims that displayUnits(-100, "KPW") should return "-100". This matches the contract's requirement for KPW, as it shows

### format-KPW-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for KPW, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-KPW-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for KPW, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1, "KPW"), "1");
    Reviewer: The contract states that displayUnits(amount,code) formats signed integer minor units as text with no decimal point or fractional part for KPW, without grouping separators. The assertion claims that displayUnits(1, "KPW") should return "1". This is consistent with the contract because 1 is a signed,

### format-KRW-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for KRW, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-100, "KRW"), "-100");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for KRW, without grouping separators. The assertion claims that displayUnits(-100, "KRW") should return "-100". This matches the contract's requirement for KRW, as it shows

### format-KRW-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for KRW, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(0, "KRW"), "0");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for KRW, without grouping separators. The assertion claims that displayUnits(0, "KRW") should return "0". This is consistent because 0 is a signed integer minor unit value,

### format-KRW-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for KRW, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1, "KRW"), "1");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for KRW, without grouping separators. The assertion claims that displayUnits(1, "KRW") should return "1". This is consistent because 1 is a signed integer minor unit for K汶

### format-KWD-negative

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for KWD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-KWD-zero

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for KWD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-KWD-single

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for KWD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-KYD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KYD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-KYD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KYD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-KYD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KYD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-KZT-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KZT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-KZT-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KZT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-KZT-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for KZT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-LAK-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for LAK, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-100, "LAK"), "-100");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for LAK, without grouping separators. The assertion claims that displayUnits(-100, "LAK") should return "-100". This matches the contract's requirement for LAK, as it is a

### format-LAK-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for LAK, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-LAK-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for LAK, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1, "LAK"), "1");
    Reviewer: The contract states that displayUnits(amount,code) formats signed integer minor units as text with no decimal point or fractional part for LAK, without grouping separators. The assertion claims that displayUnits(1, "LAK") should return "1". This is consistent because 1 is a signed integer minor unit

### format-LBP-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for LBP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-LBP-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for LBP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 0

Rejected before review — The proposed test also passed on the altered code

### format-LBP-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for LBP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1, "LBP"), "1");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for LBP, without grouping separators. The assertion claims that displayUnits(1, "LBP") should return "1". This matches the contract because 1 is a signed integer minor unit

### format-LKR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for LKR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-LKR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for LKR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-LKR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for LKR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-LRD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for LRD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-LRD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for LRD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-LRD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for LRD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-LSL-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for LSL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-LSL-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for LSL, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-LSL-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for LSL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-LYD-negative

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for LYD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-LYD-zero

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for LYD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-LYD-single

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for LYD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MAD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MAD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MAD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MDL-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MDL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MDL-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MDL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MDL-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MDL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MGA-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for MGA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### format-MGA-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for MGA, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-MGA-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for MGA, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1, "MGA"), "1");
    Reviewer: The contract states that displayUnits(amount,code) formats signed integer minor units as text with no decimal point or fractional part for MGA, without grouping separators. The assertion claims that displayUnits(1, "MGA") should return "1". This is consistent with the contract because 1 is a signed,

### format-MKD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MKD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MKD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MKD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MKD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MKD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MMK-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for MMK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MMK-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for MMK, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-MMK-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for MMK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### format-MNT-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MNT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MNT-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MNT, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-MNT-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MNT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MOP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MOP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MOP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MRU-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MRU, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MRU-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MRU, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-MRU-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MRU, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MUR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MUR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MUR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MUR, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-MUR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MUR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MVR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MVR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MVR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MVR, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-MVR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MVR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MWK-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MWK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MWK-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MWK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MWK-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MWK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MXN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MXN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MXN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MXN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MXN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MXN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MYR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MYR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MYR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MYR, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-MYR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MYR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MZN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MZN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-MZN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MZN, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-MZN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for MZN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-NAD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-NAD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-NAD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NAD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-NGN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-NGN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-NGN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NGN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-NIO-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NIO, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-NIO-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NIO, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-NIO-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NIO, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-NOK-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NOK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-NOK-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NOK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-NOK-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NOK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-NPR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NPR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-NPR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NPR, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-NPR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NPR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-NZD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-NZD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NZD, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-NZD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for NZD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-OMR-negative

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for OMR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-OMR-zero

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for OMR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-OMR-single

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for OMR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-PAB-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PAB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-PAB-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PAB, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-PAB-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PAB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-PEN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PEN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-PEN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PEN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-PEN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PEN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-PGK-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PGK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-PGK-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PGK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-PGK-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PGK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-PHP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PHP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-PHP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PHP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-PHP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PHP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-PKR-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for PKR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-PKR-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for PKR, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-PKR-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for PKR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### format-PLN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PLN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-PLN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PLN, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(0, "PLN"), "0.00");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with 2 decimal places for PLN, retaining trailing zeros without grouping separators. The assertion claims that displayUnits(0, "PLN") should return "0.00". This matches the contract's requirement for PLN with 2-de

### format-PLN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for PLN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-PYG-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for PYG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-PYG-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for PYG, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-PYG-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for PYG, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1, "PYG"), "1");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for PYG, without grouping separators. The assertion claims that displayUnits(1, "PYG") should return "1". This is consistent because 1 is a signed integer minor unit for PY

### format-QAR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for QAR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-QAR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for QAR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-QAR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for QAR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-RON-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for RON, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-RON-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for RON, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-RON-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for RON, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-RSD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for RSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-RSD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for RSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-RSD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for RSD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-RUB-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for RUB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-RUB-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for RUB, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-RUB-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for RUB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-RWF-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for RWF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-RWF-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for RWF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-RWF-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for RWF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SAR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SAR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SAR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SAR, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-SAR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SAR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SBD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SBD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SBD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SBD, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-SBD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SBD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SCR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SCR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SCR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SCR, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-SCR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SCR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SDG-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SDG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SDG-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SDG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SDG-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SDG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SEK-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SEK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SEK-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SEK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SEK-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SEK, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SGD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SGD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SGD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SGD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SGD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SGD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SHP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SHP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SHP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SHP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SHP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SHP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SLE-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SLE, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SLE-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SLE, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-SLE-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SLE, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SLL-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for SLL, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-100, "SLL"), "-100");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for SLL, without grouping separators. The assertion claims that displayUnits(-100, "SLL") should return "-100". This matches the contract's requirement for a signed integer

### format-SLL-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for SLL, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 0

Rejected before review — The proposed test also passed on the altered code

### format-SLL-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for SLL, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1, "SLL"), "1");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for SLL, without grouping separators. The assertion claims that displayUnits(1, "SLL") should return "1". This matches the contract because 1 is a signed integer minor unit

### format-SOS-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for SOS, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-1, "SOS"), "-1");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for SOS, without grouping separators. The assertion claims that displayUnits(-1, "SOS") should return "-1". This matches the contract's requirement for a signed integer (in

### format-SOS-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for SOS, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-SOS-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for SOS, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1, "SOS"), "1");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for SOS, without grouping separators. The assertion claims that displayUnits(1, "SOS") returns "1". This matches the contract's requirement for a signed integer minor unit,

### format-SRD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SRD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SRD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SRD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SRD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SRD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SSP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SSP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SSP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SSP, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-SSP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SSP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-STN-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for STN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-STN-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for STN, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-STN-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for STN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SVC-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SVC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SVC-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SVC, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-SVC-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SVC, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SYP-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for SYP, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-1, "SYP"), "-1");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for SYP, without grouping separators. The assertion claims that displayUnits(-1, "SYP") should return "-1". This matches the contract's requirement for SYP to display a raw

### format-SYP-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for SYP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SYP-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for SYP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SZL-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SZL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SZL-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SZL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-SZL-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for SZL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-THB-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for THB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-THB-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for THB, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-THB-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for THB, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TJS-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TJS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TJS-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TJS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TJS-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TJS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TMT-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TMT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TMT-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TMT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TMT-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TMT, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TND-negative

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for TND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TND-zero

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for TND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TND-single

displayUnits(amount,code) formats signed integer minor units as text with 3 decimal places for TND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TOP-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TOP-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TOP-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TOP, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TRY-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TRY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TRY-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TRY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TRY-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TRY, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TTD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TTD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TTD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TTD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TTD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TTD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TWD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TWD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TWD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TWD, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-TWD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TWD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TZS-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TZS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TZS-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TZS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-TZS-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for TZS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-UAH-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for UAH, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-UAH-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for UAH, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-UAH-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for UAH, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-UGX-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for UGX, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-UGX-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for UGX, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-UGX-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for UGX, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1, "UGX"), "1");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for UGX, without grouping separators. The assertion claims that displayUnits(1, "UGX") should return "1". This matches the contract because 1 is a signed integer minor unit

### format-USD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for USD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-USD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for USD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-USD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for USD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-UYU-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for UYU, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-UYU-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for UYU, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-UYU-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for UYU, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-UZS-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for UZS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-UZS-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for UZS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-UZS-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for UZS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-VES-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for VES, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-VES-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for VES, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-VES-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for VES, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-VND-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for VND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-VND-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for VND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-VND-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for VND, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### format-VUV-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for VUV, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-1, "VUV"), "-1");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for VUV, without grouping separators. The assertion claims that displayUnits(-1, "VUV") should return "-1". This matches the contract's requirement for a signed integer (in

### format-VUV-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for VUV, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-VUV-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for VUV, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1, "VUV"), "1");
    Reviewer: The contract states that displayUnits(amount,code) formats signed integer minor units as text with no decimal point or fractional part for VUV, without grouping separators. The assertion claims that displayUnits(1, "VUV") should return "1". This is consistent because 1 is a signed integer minor unit

### format-WST-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for WST, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-WST-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for WST, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-WST-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for WST, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-XAF-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for XAF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-100, "XAF"), "-100");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for XAF, without grouping separators. The assertion claims that displayUnits(-100, "XAF") should equal "-100". This matches the contract's requirement for XAF, which is a 3

### format-XAF-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for XAF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-XAF-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for XAF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### format-XCD-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XCD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-XCD-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XCD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-XCD-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XCD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-XCG-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XCG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-XCG-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XCG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-XCG-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XCG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-XDR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XDR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-XDR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XDR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-XDR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XDR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-XOF-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for XOF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-100, "XOF"), "-100");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for XOF, without grouping separators. The assertion claims that displayUnits(-100, "XOF") should return "-100". This matches the contract's requirement for XOF, which is a

### format-XOF-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for XOF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-XOF-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for XOF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### format-XPF-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for XPF, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-100, "XPF"), "-100");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for XPF, without grouping separators. The assertion claims that displayUnits(-100, "XPF") returns "-100". This matches the contract's requirement for XPF since -100 is a 3-

### format-XPF-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for XPF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-XPF-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for XPF, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### format-XSU-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XSU, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-XSU-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XSU, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-XSU-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for XSU, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-YER-negative

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for YER, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-100, "YER"), "-100");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for YER, without grouping separators. The assertion claims that displayUnits(-100, "YER") should return "-100". This matches the contract's requirement for YER, which is a

### format-YER-zero

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for YER, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-YER-single

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for YER, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 0

Rejected before review — The expected value failed on the original code

### format-ZAR-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZAR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ZAR-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZAR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ZAR-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZAR, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ZMW-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZMW, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ZMW-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZMW, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ZMW-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZMW, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ZWG-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ZWG-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ZWG-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ZWL-negative

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZWL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ZWL-zero

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZWL, retaining trailing zeros without grouping separators.

0 / 0

Rejected before review — The proposal had missing or invalid arguments or an invalid result type

### format-ZWL-single

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ZWL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AED-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AED-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AED-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AED-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AED-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AED-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AED-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AED, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AFN-grouping

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for AFN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AFN-refund

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for AFN, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-1, "AFN"), "-1");
    Reviewer: The contract specifies that displayUnits should format signed integer minor units as text with no decimal point or fractional part for AFN, without grouping separators. The assertion claims that displayUnits(-1, "AFN") should return "-1". This matches the contract's requirement for a signed integer,

### format-AFN-carry

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for AFN, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(99, "AFN"), "99");
    Reviewer: The contract states that displayUnits(amount,code) formats signed integer minor units as text with no decimal point or fractional part for AFN, without grouping separators. The assertion claims that displayUnits(99, "AFN") should return "99". Since 99 is a signed integer minor unit for AFN with no 1

### format-AFN-divisor

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for AFN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AFN-scale

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for AFN, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ALL-grouping

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ALL, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(1000, "ALL"), "1000");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for ALL, without grouping separators. The assertion claims that displayUnits(1000, "ALL") returns "1000". This matches the contract's requirement since 1000 is a signed (im

### format-ALL-refund

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ALL, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(-1, "ALL"), "-1");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for ALL, without grouping separators. The assertion claims that displayUnits(-1, "ALL") should return "-1". This matches the contract's requirement for a signed integer (in

### format-ALL-carry

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ALL, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(99, "ALL"), "99");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for ALL, without grouping separators. The assertion claims that displayUnits(99, "ALL") should return "99". This matches the contract because 99 is a signed integer minor,

### format-ALL-divisor

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ALL, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ALL-scale

displayUnits(amount,code) formats signed integer minor units as text with 0 decimal places for ALL, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · nominated by the Reviewer

    assert.equal(displayUnits(5000, "ALL"), "5000");
    Reviewer: The contract states that displayUnits should format signed integer minor units as text with no decimal point or fractional part for ALL, without grouping separators. The assertion claims that displayUnits(5000, "ALL") should return "5000". This matches the contract's requirement since 5000 is a sign

### format-AMD-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AMD-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AMD-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AMD-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AMD-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AMD-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AMD-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AMD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ANG-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ANG-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ANG-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ANG-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ANG-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ANG-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ANG-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ANG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AOA-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AOA-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AOA-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AOA-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AOA-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AOA-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AOA-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AOA, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ARS-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ARS-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ARS-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ARS-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ARS-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ARS-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-ARS-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for ARS, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AUD-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AUD-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AUD-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AUD-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0 / 0 / 1

Verified · held by the Reviewer

    assert.equal(displayUnits(-101, "AUD"), "-1.01");
    Reviewer: The contract specifies that displayUnits should format signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators. The assertion claims that displayUnits(-101, "AUD") should return "-1.01". However, the contract states that the input is a '

### format-AUD-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AUD-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AUD-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AUD, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AWG-grouping

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AWG-refund

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AWG-carry

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AWG-divisor

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AWG-scale

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AWG-zeros

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code

### format-AWG-truncate

displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for AWG, retaining trailing zeros without grouping separators.

0 / 0 / 1 / 1

Rejected before review — The expected value failed on the original code
