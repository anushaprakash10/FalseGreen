export function evidence(container,result) {
  const {id,rule,from,to,codes=[],assertion,verified}=result;
  container.replaceChildren();
  const heading=document.createElement('h2');
  heading.textContent='Evidence · '+id;
  const rulePara=document.createElement('p');
  rulePara.textContent=rule;
  const diffPre=document.createElement('pre');
  diffPre.textContent='− '+from+'\n+ '+to;
  container.append(heading,rulePara);
  if(from)container.append(diffPre);
  const matrix=document.createElement('div');
  matrix.className='matrix';
  const labels=['Original · existing tests','Mutant · existing tests','Original · proposed test','Mutant · proposed test'];
  labels.forEach((label,index)=>{
    const row=document.createElement('div');
    row.className='row';
    const status=document.createElement('strong');
    status.textContent=({0:'Passed',1:'Failed'})[codes[index]]??'Not run';
    status.className=({0:'mint',1:'amber'})[codes[index]]??'';
    row.append(label,status);
    matrix.appendChild(row);
  });
  const detail=document.createElement('p');
  detail.textContent=verified?'Only the changed implementation failed the proposed test.':result.reason??'Verification did not pass.';
  container.append(matrix,detail);
  if (assertion) {
    const pre=document.createElement('pre');
    pre.textContent=assertion;
    container.append(pre);
  }
  if(verified) {
    const copyBtn=document.createElement('button');
    copyBtn.className='primary';
    copyBtn.textContent='Copy assertion';
    copyBtn.onclick=async()=>{
      try {await navigator.clipboard.writeText(assertion);copyBtn.textContent='Copied';}
      catch {copyBtn.textContent='Select and copy the text above';}
    };
    container.append(copyBtn);
  }
}
