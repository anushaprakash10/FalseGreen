# FalseGreen · overnight

2026-12-20T20:17:13.256Z → 2026-12-21T02:32:23.436Z

Commit 145f07db418b76cb1e9cd28b055d55cee3b5031f

## Morning handoff

**62 unique tests ready for human review in proposals.patch** · from 96 verified cases

Main quality gate OK at start → OK at end, same commit.

Outcome of 799 finished cases of 1808 queued · 1009 not reached

- 96 verified by the four-run proof
  - 62 nominated by the Reviewer (62 unique)
  - 34 held by the Reviewer
- 695 rejected automatically before review
  - 638 — The expected value failed on the original code
  - 55 — The proposal had missing or invalid arguments or an invalid result type
  - 2 — The proposed test also passed on the altered code
- 8 already caught by existing tests
- 0 worker errors

No stage errors, retries, recoveries, pauses or resumes logged.

No production code changed. A verified test passed on the original code and failed only on its deliberate change.

### Verified but not nominated — check by hand

**postal-AU-accept** · held by the Reviewer

    assert.equal(postal("AU", "4000"), true);
    Reviewer: The contract states that postal(country, code) validates local postal format for AU. The assertion claims that postal("AU", "40"), which is a valid Australian postal code (4000 is a valid postcode in Australia, e.g., for the city of Adelaide). However, the assertion uses "40" instead of "4000". The

**postal-AU-reject** · held by the Reviewer

    assert.equal(postal("AU", "4000!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for AU. The assertion claims that postal("AU", "4000!") should return false. Since the code "4000!" contains a non-numeric character (!), it does not conform to the expected local postal format for Australia (which typically

**postal-BA-reject** · held by the Reviewer

    assert.equal(postal("BA", "1234"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for BA. The assertion claims that postal("BA", "1234") should return false. However, the contract does not specify the expected format for BA postal codes, so it's unclear whether "1234" is a valid format or not. Therefore,

**postal-BG-accept** · held by the Reviewer

    assert.equal(postal("BG", "1000"), true);
    Reviewer: The contract states that postal(country,code) validates local postal format for BG. The assertion claims that postal("BG", "1000") should return true. However, the specific postal code format for Bulgaria (BG) is not provided in the contract, so we cannot confirm if "1000" is a valid postal code. It

**postal-BG-reject** · held by the Reviewer

    assert.equal(postal("BG", "1000!"), false);
    Reviewer: The contract states that postal(country,code) validates local postal format for BG. The assertion claims that postal("BG", "1000!") should return false. Since the postal code format for Bulgaria (BG) typically does not include special characters like '!' and the string "1000!" is invalid, the test's

+29 more in evidence.md.

## Run

First catch — returns

    assert.equal(refund(30), true);

7 mutation sites · 545 cases at sample/money.mjs · return (amount/10**minor(code)).toFixed(minor(code));

232 revised Tirion attempts after feedback

First experiment to last completion 06:15:10 · longest gap between logged events 00:00:31 · retries 0 · restarts 0

Six-hour duration check met. Inspect the UTC log for interruptions.

## Limitations

Each test pins the current behaviour of the sample code. Check it against the intended business policy. Reviewer nominations are advisory model output, and a person decides every line. Patch lines get no SonarQube scan until a pull request runs one. The worker never merges changes.

Next step — review proposals.patch, then open a pull request so SonarQube checks those lines.

See [case evidence](evidence.md) in the run folder.
