export async function discover({step, repair, verify, log, id}) {
  let feedback = '';
  for (let n = 1; n <= 3; n++) {
    const proposal = await step(`draft-${n}`, () => repair(feedback));
    const proof = await step(`proof-${n}`, () => verify(proposal));
    const {reason,verified}=proof;
    log('proof', { id, attempt: n, reason, verified });
    if (verified || !['invalid','survivor'].includes(reason) || n===3) {
      return { ...proof, proposal, attempts: n };
    }
    feedback += reason==='invalid'?'Invalid JSON or literal types. Correct the shape.\n':
      'Mutant survived '+proposal+'. Choose a different input that distinguishes it.\n';
  }
}
