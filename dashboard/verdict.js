export function explain(r) {
  const {pending,failed,detected,verified,codes=[]}=r;
  if(r.interrupted)return {tone:'hold',heading:'Experiment interrupted',body:'Resume the saved shift to continue.'};
  if(pending)return {tone:'working',heading:'Checking the test',body:'The agents are working on a disposable copy. Your code is unchanged.'};
  if(failed)return {tone:'hold',heading:'Worker stopped after two attempts',body:'Check the step log before trying again. No result was accepted.'};
  if(detected)return {tone:'good',heading:'Already covered',body:'The existing tests caught this deliberate bug. No new test was needed.'};
  if(verified && codes.join(',')==='0,0,0,1'){
    const body=r.id==='delivery'
      ?'At 5,000 cents, shipping should be free. We changed a copy to charge 599 cents. The old tests missed it. The new test caught it and passed on the original.'
      :'The existing tests missed our deliberate change. The new test caught it and still passed on the original code.';
    return {tone:'good',heading:'Success — the new test caught the bug',body};
  }
  if(codes.length===2)return {tone:'hold',heading:'Suggestion rejected before execution',
    body:'Tirion’s suggestion had an invalid format or argument type. We skipped it to avoid running an incorrect test.'};
  return {tone:'hold',heading:'Needs investigation',body:'The checks did not confirm that the test catches only the deliberate bug.'};
}
