export async function resilientInspect(ask, log, id) {
  try {
    return await ask(false);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    log('inspect-retry', { id, reason: 'Malformed model response' });
  }
  try {
    return await ask(true);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    log('inspect-fallback', { id, reason: 'Malformed model response' });
    return 'Use a boundary case from the supplied contract. Do not guess the expected output.';
  }
}

export function reviewerDecision(result, grounded) {
  const {answer,action}=result;
  if(!grounded) return {escalated:true,review:'The amount, currency or output does not match the written precision rule.'};
  if(typeof answer!=='string'||!answer.trim())return {escalated:true,review:'Missing explanation'};
  const contradiction=/\b(incorrect|conflicts?|inconsistent|insufficient|unclear|wrong|mismatch|not consistent|does not match)\b/i;
  if(action!=='consistent'||contradiction.test(answer)){
    return {escalated:true,review:'Manual check required. '+answer};
  }
  return {escalated:false,review:answer};
}
