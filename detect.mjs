export function detected(result) {
  if(result.status===0)return false;
  if(result.status===1&&result.stderr.includes('AssertionError [ERR_ASSERTION]'))return true;
  throw Error('Unexpected test process failure');
}
