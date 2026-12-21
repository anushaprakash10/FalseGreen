import {correction} from './schedule.mjs';
export async function discover({step, repair, verify, log, id}) {
  let corrected=false;
  const used=new Set();
  let feedback = '';
  for (let n = 1; n <= 3; n++) {
    const proposal = await step(`draft-${n}`, () => repair(feedback,used));
    // Log inside the step so a proof reused from its checkpoint after a resume is not reported twice.
    const proof = await step(`proof-${n}`, async () => {
      const fresh = await verify(proposal);
      log('proof', { id, attempt: n, reason: fresh.reason, verified: fresh.verified });
      return fresh;
    });
    const {reason,verified}=proof;
    if(!verified && !corrected && n<3 && reason==='Rejected by original — human review required'){
      corrected=true;
      feedback+=correction(proposal)+'\n';
      continue;
    }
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
