export async function discover({step, repair, verify, log, id}) {
  const used=new Set();
  let feedback = '';
  for (let n = 1; n <= 3; n++) {
    const proposal = await step(`draft-${n}`, () => repair(feedback,used));
    const proof = await step(`proof-${n}`, () => verify(proposal));
    const {reason,verified}=proof;
    log('proof', { id, attempt: n, reason, verified });
    if (verified || !['invalid','survivor'].includes(reason) || n===3) {
      return { ...proof, proposal, attempts: n };
    }
    if(reason==='survivor'){
      const {args}=JSON.parse(proposal);
      for(const arg of args)used.add(arg);
    }
    feedback += reason==='invalid'?'Invalid JSON or literal types. Correct the shape.\n':
      'Mutant survived '+proposal+'. Choose a different input that distinguishes it.\n';
  }
}
